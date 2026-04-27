"use client";

// Password generator tab — random character strings with configurable pools.
// Entropy = length × log2(poolSize). All randomness from crypto.getRandomValues.

import { useState, useEffect, useCallback } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { generatePassword, type CharOptions } from "@/lib/generate-password";
import { strengthOf } from "@/lib/password-strength";

const DEFAULT_OPTIONS: CharOptions = {
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: false,
};

const CHAR_OPTIONS = [
  { key: "lowercase" as const, label: "a–z", desc: "Lowercase" },
  { key: "uppercase" as const, label: "A–Z", desc: "Uppercase" },
  { key: "numbers" as const, label: "0–9", desc: "Numbers" },
  { key: "symbols" as const, label: "!@#", desc: "Symbols" },
];

const STRENGTH_TEXT_COLOR = {
  0: "text-muted-foreground",
  1: "text-red-400",
  2: "text-yellow-400",
  3: "text-primary",
} as const;

const STRENGTH_BAR_COLOR = {
  0: "bg-border",
  1: "bg-red-400",
  2: "bg-yellow-400",
  3: "bg-primary",
} as const;

export function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState<CharOptions>(DEFAULT_OPTIONS);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    setPassword(generatePassword(length, options));
  }, [length, options]);

  useEffect(() => {
    generate();
  }, [generate]);

  const handleCopy = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const toggleOption = (key: keyof CharOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasPool = Object.values(options).some(Boolean);
  const strength = strengthOf(password, options);

  return (
    <div className="space-y-6">
      {/* Password display */}
      <div className="flex items-center gap-2 rounded border border-border bg-muted/40 px-4 py-3">
        <span className="flex-1 text-sm tracking-wider text-primary truncate font-mono min-h-[1.25rem]">
          {hasPool ? (
            password || <span className="opacity-30">generating...</span>
          ) : (
            <span className="text-[11px] tracking-widest text-muted-foreground">
              — SELECT A CHARACTER SET —
            </span>
          )}
        </span>
        <div className="flex items-center gap-0.5 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={generate}
            disabled={!hasPool}
            aria-label="Regenerate password"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={handleCopy}
            disabled={!hasPool}
            aria-label="Copy password to clipboard"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-primary" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      </div>

      {/* Length slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
            LENGTH
          </span>
          <span className="text-lg font-bold text-primary tabular-nums leading-none">
            {String(length).padStart(2, "0")}
          </span>
        </div>
        <Slider
          value={[length]}
          onValueChange={(val) =>
            setLength(Array.isArray(val) ? val[0] : (val as number))
          }
          min={4}
          max={64}
          step={1}
        />
        <div className="flex justify-between text-[10px] text-muted-foreground/50 tracking-widest">
          <span>04</span>
          <span>64</span>
        </div>
      </div>

      {/* Character set */}
      <div className="space-y-3">
        <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
          CHARACTER SET
        </span>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
          {CHAR_OPTIONS.map(({ key, label, desc }) => (
            <div key={key} className="flex items-center gap-3">
              <Checkbox
                id={key}
                checked={options[key]}
                onCheckedChange={() => toggleOption(key)}
              />
              <Label
                htmlFor={key}
                className="flex items-baseline gap-2 cursor-pointer"
              >
                <span className="text-sm font-bold text-primary/90">
                  {label}
                </span>
                <span className="text-[11px] tracking-wider text-muted-foreground">
                  {desc}
                </span>
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Strength indicator */}
      <div className="space-y-2 pt-2 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
            STRENGTH
          </span>
          <span
            className={`text-[11px] font-bold tracking-[0.2em] ${STRENGTH_TEXT_COLOR[strength.score]}`}
          >
            {strength.label}
          </span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((bar) => (
            <div
              key={bar}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                strength.score >= bar
                  ? STRENGTH_BAR_COLOR[strength.score]
                  : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
