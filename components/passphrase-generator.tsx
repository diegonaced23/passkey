"use client";

// Passphrase generator tab — sequences of random words joined by a separator.
// Easier to remember than random characters while still providing strong entropy.
// Default: 6 words × 8 bits = 48 bits. With digit: ≈51 bits. Max (10 words + digit): ≈83 bits.

import { useState, useEffect, useCallback } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  generatePassphrase,
  passphraseEntropy,
  type PassphraseOptions,
} from "@/lib/generate-passphrase";

const SEPARATORS = [
  { value: "-", label: "−" },
  { value: ".", label: "·" },
  { value: "_", label: "_" },
  { value: " ", label: "␣" },
] as const;

const DEFAULT_OPTS: PassphraseOptions = {
  count: 6,
  separator: "-",
  capitalize: false,
  appendNumber: false,
};

export function PassphraseGenerator() {
  const [opts, setOpts]       = useState<PassphraseOptions>(DEFAULT_OPTS);
  const [phrase, setPhrase]   = useState("");
  const [copied, setCopied]   = useState(false);

  const generate = useCallback(() => {
    setPhrase(generatePassphrase(opts));
  }, [opts]);

  useEffect(() => {
    generate();
  }, [generate]);

  const handleCopy = async () => {
    if (!phrase) return;
    await navigator.clipboard.writeText(phrase);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const entropy = Math.round(passphraseEntropy(opts));

  return (
    <div className="space-y-6">
      {/* Passphrase display */}
      <div className="flex items-start gap-2 rounded border border-border bg-muted/40 px-4 py-3">
        <span className="flex-1 text-sm tracking-wider text-primary font-mono break-all min-h-[1.25rem]">
          {phrase || <span className="opacity-30">generating...</span>}
        </span>
        <div className="flex items-center gap-0.5 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={generate}
            aria-label="Regenerate passphrase"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={handleCopy}
            aria-label="Copy passphrase to clipboard"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-primary" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      </div>

      {/* Word count slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
            WORDS
          </span>
          <span className="text-lg font-bold text-primary tabular-nums leading-none">
            {String(opts.count).padStart(2, "0")}
          </span>
        </div>
        <Slider
          value={[opts.count]}
          onValueChange={(val) =>
            setOpts((prev) => ({
              ...prev,
              count: Array.isArray(val) ? val[0] : (val as number),
            }))
          }
          min={3}
          max={10}
          step={1}
        />
        <div className="flex justify-between text-[10px] text-muted-foreground/50 tracking-widest">
          <span>03</span>
          <span>10</span>
        </div>
      </div>

      {/* Separator picker */}
      <div className="space-y-3">
        <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
          SEPARATOR
        </span>
        <div className="flex gap-2">
          {SEPARATORS.map(({ value, label }) => (
            <Button
              key={value}
              variant="ghost"
              size="sm"
              onClick={() => setOpts((prev) => ({ ...prev, separator: value }))}
              className={`h-8 w-10 font-mono text-sm border transition-colors ${
                opts.separator === value
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:text-primary hover:border-primary/50"
              }`}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Options */}
      <div className="space-y-3">
        <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
          OPTIONS
        </span>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
          <div className="flex items-center gap-3">
            <Checkbox
              id="capitalize"
              checked={opts.capitalize}
              onCheckedChange={(v) =>
                setOpts((prev) => ({ ...prev, capitalize: !!v }))
              }
            />
            <Label htmlFor="capitalize" className="flex items-baseline gap-2 cursor-pointer">
              <span className="text-sm font-bold text-primary/90">Aa</span>
              <span className="text-[11px] tracking-wider text-muted-foreground">
                Capitalize
              </span>
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox
              id="appendNumber"
              checked={opts.appendNumber}
              onCheckedChange={(v) =>
                setOpts((prev) => ({ ...prev, appendNumber: !!v }))
              }
            />
            <Label htmlFor="appendNumber" className="flex items-baseline gap-2 cursor-pointer">
              <span className="text-sm font-bold text-primary/90">+1</span>
              <span className="text-[11px] tracking-wider text-muted-foreground">
                Append digit
              </span>
            </Label>
          </div>
        </div>
      </div>

      {/* Footer: entropy info */}
      <div className="pt-2 border-t border-border flex justify-between text-[11px] text-muted-foreground tracking-[0.15em]">
        <span>WORDS: {opts.count}</span>
        <span>ENTROPY: ~{entropy} bits</span>
      </div>
    </div>
  );
}
