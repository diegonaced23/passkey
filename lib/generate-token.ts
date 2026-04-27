// Secure random token generator.
// Useful for API keys, session tokens, CSRF nonces, and other secrets.
// All bytes come from crypto.getRandomValues — CSPRNG, not Math.random.
//
// Entropy = byteLength × 8 bits, regardless of output format.
// Format only affects the string representation, not the underlying randomness.

export type TokenFormat = "hex" | "base64" | "base64url" | "binary";

// Generates a random token of `byteLength` bytes in the requested format.
export function generateToken(byteLength: number, format: TokenFormat): string {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));

  switch (format) {
    case "hex":
      // Two lowercase hex chars per byte, e.g. 32 bytes → 64-char string
      return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

    case "base64":
      // Standard Base64 with padding (RFC 4648 §4). May contain +, /, =.
      return btoa(String.fromCharCode(...bytes));

    case "base64url":
      // URL-safe Base64 (RFC 4648 §5): replaces + with -, / with _, strips padding.
      // Safe to embed in URLs and HTTP headers without percent-encoding.
      return btoa(String.fromCharCode(...bytes))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=/g, "");

    case "binary":
      // Raw bit string — 8 chars per byte. Educational / debugging use.
      return Array.from(bytes, (b) => b.toString(2).padStart(8, "0")).join("");
  }
}

// Entropy of a token in bits — independent of output format.
export function tokenEntropyBits(byteLength: number): number {
  return byteLength * 8;
}
