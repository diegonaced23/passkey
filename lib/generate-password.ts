export type CharOptions = {
  lowercase: boolean;
  uppercase: boolean;
  numbers: boolean;
  symbols: boolean;
};

const POOLS = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?/",
} as const;

export function generatePassword(length: number, opts: CharOptions): string {
  const activeKeys = (Object.keys(POOLS) as (keyof typeof POOLS)[]).filter(
    (k) => opts[k]
  );

  if (activeKeys.length === 0) return "";

  const pool = activeKeys.map((k) => POOLS[k]).join("");
  const poolLen = pool.length;

  // Guarantee at least one character from each selected pool
  const mandatory = activeKeys.map((k) => {
    const p = POOLS[k];
    const r = crypto.getRandomValues(new Uint32Array(1))[0];
    return p[r % p.length];
  });

  const remaining = Math.max(0, length - mandatory.length);
  const randoms = crypto.getRandomValues(new Uint32Array(remaining));
  const extra = Array.from(randoms, (r) => pool[r % poolLen]);
  const chars = [...mandatory, ...extra].slice(0, length);

  // Fisher-Yates shuffle with cryptographic randomness
  const shuffleRands = crypto.getRandomValues(new Uint32Array(chars.length));
  for (let i = chars.length - 1; i > 0; i--) {
    const j = shuffleRands[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}
