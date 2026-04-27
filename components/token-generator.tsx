"use client";

// Token generator tab — cryptographically random bytes in various encodings.
// Use cases: API keys, session tokens, CSRF nonces, encryption salts.
// Entropy = byteLength × 8 bits, regardless of the chosen output format.

import { useState, useEffect, useCallback } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  generateToken,
  tokenEntropyBits,
  type TokenFormat,
} from "@/lib/generate-token";

const FORMATS: { value: TokenFormat; label: string }[] = [
  { value: "hex",       label: "HEX"    },
  { value: "base64",    label: "B64"    },
  { value: "base64url", label: "B64URL" },
  { value: "binary",    label: "BIN"    },
];

const BYTE_SIZES = [16, 24, 32, 48, 64] as const;

export function TokenGenerator() {
  const [format, setFormat]     = useState<TokenFormat>("hex");
  const [bytes, setBytes]       = useState<16 | 24 | 32 | 48 | 64>(32);
  const [token, setToken]       = useState("");
  const [copied, setCopied]     = useState(false);

  const generate = useCallback(() => {
    setToken(generateToken(bytes, format));
  }, [bytes, format]);

  useEffect(() => {
    generate();
  }, [generate]);

  const handleCopy = async () => {
    if (!token) return;
    await navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const entropy = tokenEntropyBits(bytes);

  return (
    <div className="space-y-6">
      {/* Token display — textarea for long binary strings */}
      <div className="relative rounded border border-border bg-muted/40 px-4 py-3">
        <textarea
          readOnly
          value={token}
          rows={format === "binary" ? 4 : 2}
          className="w-full resize-none bg-transparent text-sm tracking-wider text-primary font-mono break-all focus:outline-none"
          aria-label="Generated token"
        />
        <div className="absolute top-2 right-2 flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={generate}
            aria-label="Regenerate token"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={handleCopy}
            aria-label="Copy token to clipboard"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-primary" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      </div>

      {/* Format selector */}
      <div className="space-y-3">
        <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
          FORMAT
        </span>
        <div className="flex gap-2 flex-wrap">
          {FORMATS.map(({ value, label }) => (
            <Button
              key={value}
              variant="ghost"
              size="sm"
              onClick={() => setFormat(value)}
              className={`h-8 px-3 font-mono text-xs border transition-colors ${
                format === value
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:text-primary hover:border-primary/50"
              }`}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Byte size selector */}
      <div className="space-y-3">
        <span className="text-[11px] tracking-[0.25em] text-muted-foreground">
          SIZE
        </span>
        <div className="flex gap-2 flex-wrap">
          {BYTE_SIZES.map((size) => (
            <Button
              key={size}
              variant="ghost"
              size="sm"
              onClick={() => setBytes(size)}
              className={`h-8 w-12 font-mono text-xs border transition-colors ${
                bytes === size
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:text-primary hover:border-primary/50"
              }`}
            >
              {size}
            </Button>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground/50 tracking-widest">
          bytes
        </p>
      </div>

      {/* Footer: length and entropy */}
      <div className="pt-2 border-t border-border flex justify-between text-[11px] text-muted-foreground tracking-[0.15em]">
        <span>LEN: {bytes} bytes</span>
        <span>ENTROPY: {entropy} bits</span>
      </div>
    </div>
  );
}
