// Have I Been Pwned (HIBP) breach check using k-anonymity.
//
// Security model:
//   1. SHA-1 of the password is computed locally in the browser.
//   2. Only the first 5 hex characters (the "prefix") are sent to HIBP.
//      There are 16^5 = 1,048,576 possible prefixes, so the server learns
//      almost nothing about the actual password.
//   3. HIBP returns ~800 hash suffixes that share that prefix.
//   4. We check locally whether our full hash suffix is in that list.
//   The password itself NEVER leaves the browser.
//
// Reference: https://haveibeenpwned.com/API/v3#SearchingPwnedPasswordsByRange

export type PwnedResult =
  | { status: "safe";  count: 0 }
  | { status: "pwned"; count: number }
  | { status: "error"; message: string };

// Hashes `password` with SHA-1 and checks the HIBP range API.
// Returns whether the password appears in known breach data.
export async function checkPwned(password: string): Promise<PwnedResult> {
  try {
    // Compute SHA-1 locally
    const encoded = new TextEncoder().encode(password);
    const buffer  = await crypto.subtle.digest("SHA-1", encoded);
    const hash    = Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();

    const prefix = hash.slice(0, 5);
    const suffix = hash.slice(5);

    // Add-Padding: true makes response bodies uniform in size, preventing
    // traffic-analysis attacks that infer the prefix from response length.
    const res = await fetch(
      `https://api.pwnedpasswords.com/range/${prefix}`,
      { headers: { "Add-Padding": "true" } }
    );

    if (!res.ok) {
      return { status: "error", message: `HIBP API error: ${res.status}` };
    }

    const text  = await res.text();
    const lines = text.split("\r\n");

    for (const line of lines) {
      const [lineSuffix, countStr] = line.split(":");
      if (lineSuffix === suffix) {
        const count = parseInt(countStr, 10);
        return { status: "pwned", count };
      }
    }

    return { status: "safe", count: 0 };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network error";
    return { status: "error", message };
  }
}
