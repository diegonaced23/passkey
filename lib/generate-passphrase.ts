// Passphrase generator using a 256-word list (8 bits/word).
// Passphrases are easier to remember than random character strings while
// still providing strong entropy when enough words are used.
//
// Entropy model:
//   base = count × 8 bits  (log2(256) per word)
//   +log2(10) ≈ 3.32 bits if appendNumber is true
//   capitalize and separator choice are deterministic → add 0 bits

import { WORDLIST } from "./wordlist";

export type PassphraseOptions = {
  count: number;        // number of words to include (UI range: 3–10)
  separator: string;    // delimiter between words: "-" | "." | "_" | " "
  capitalize: boolean;  // capitalise the first letter of each word
  appendNumber: boolean;// append a random digit 0–9 at the end
};

// Returns a passphrase built from cryptographically random word selections.
// 2^32 is an exact multiple of 256, so (Uint32 % 256) has zero modular bias.
export function generatePassphrase(opts: PassphraseOptions): string {
  const { count, separator, capitalize, appendNumber } = opts;

  const rands = crypto.getRandomValues(new Uint32Array(count));
  let words = Array.from(rands, (r) => {
    const word = WORDLIST[r % 256];
    return capitalize ? word[0].toUpperCase() + word.slice(1) : word;
  });

  let phrase = words.join(separator);

  if (appendNumber) {
    const digit = crypto.getRandomValues(new Uint32Array(1))[0] % 10;
    phrase += String(digit);
  }

  return phrase;
}

// Theoretical entropy of a passphrase with the given options.
// Capitalize and separator are not counted — they are deterministic transforms.
export function passphraseEntropy(opts: PassphraseOptions): number {
  return opts.count * 8 + (opts.appendNumber ? Math.log2(10) : 0);
}
