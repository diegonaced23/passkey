import type { CharOptions } from "./generate-password";

export type StrengthScore = 0 | 1 | 2 | 3;
export type StrengthLabel = "EMPTY" | "WEAK" | "MEDIUM" | "STRONG";

export type Strength = {
  score: StrengthScore;
  label: StrengthLabel;
  bits: number;
};

// Character pool sizes matching generate-password.ts pools
const POOL_SIZES: Record<keyof CharOptions, number> = {
  lowercase: 26, // a-z
  uppercase: 26, // A-Z
  numbers: 10,   // 0-9
  symbols: 26,   // !@#$%^&*()-_=+[]{};:,.<>?/
};

// Entropy thresholds (bits = length × log2(poolSize))
// < 40  → WEAK   (e.g., 8 chars, 1 pool  = ~37 bits)
// 40-69 → MEDIUM (e.g., 8 chars, 3 pools = ~47 bits)
// ≥ 70  → STRONG (e.g., 12 chars, 3 pools = ~71 bits)
const THRESHOLD_MEDIUM = 30;
const THRESHOLD_STRONG = 80;

export function strengthOf(password: string, opts: CharOptions): Strength {
  if (!password) return { score: 0, label: "EMPTY", bits: 0 };

  const poolSize = (Object.keys(opts) as (keyof CharOptions)[])
    .filter((k) => opts[k])
    .reduce((acc, k) => acc + POOL_SIZES[k], 0);

  if (poolSize === 0) return { score: 0, label: "EMPTY", bits: 0 };

  const bits = password.length * Math.log2(poolSize);

  if (bits < THRESHOLD_MEDIUM) return { score: 1, label: "WEAK", bits };
  if (bits < THRESHOLD_STRONG) return { score: 2, label: "MEDIUM", bits };
  return { score: 3, label: "STRONG", bits };
}
