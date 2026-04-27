"use client";

// HIBP breach checker tab — tests whether a password has appeared in known data breaches.
// Uses k-anonymity: only the first 5 SHA-1 hex characters leave the browser.
// The password itself is never transmitted. See lib/pwned.ts for the full model.

import { useState } from "react";
import { Eye, EyeOff, ShieldAlert, ShieldCheck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { checkPwned, type PwnedResult } from "@/lib/pwned";

type CheckState =
  | { phase: "idle" }
  | { phase: "loading" }
  | { phase: "done"; result: PwnedResult };

export function PwnedChecker() {
  const [password, setPassword] = useState("");
  const [show, setShow]         = useState(false);
  const [check, setCheck]       = useState<CheckState>({ phase: "idle" });

  const handleCheck = async () => {
    if (!password) return;
    setCheck({ phase: "loading" });
    const result = await checkPwned(password);
    setCheck({ phase: "done", result });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleCheck();
  };

  return (
    <div className="space-y-6">
      {/* Password input with show/hide toggle */}
      <div className="relative">
        <Input
          type={show ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            // Reset result when user edits the input
            setCheck({ phase: "idle" });
          }}
          onKeyDown={handleKeyDown}
          placeholder="enter password to check..."
          className="pr-10 font-mono text-sm tracking-wider bg-muted/40 border-border text-primary placeholder:text-muted-foreground/40 focus-visible:ring-primary"
          aria-label="Password to check"
        />
        <Button
          variant="ghost"
          size="icon"
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground hover:text-primary hover:bg-transparent"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        </Button>
      </div>

      {/* Check button */}
      <Button
        onClick={handleCheck}
        disabled={!password || check.phase === "loading"}
        className="w-full font-mono tracking-[0.2em] text-xs h-10 border border-primary bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
        variant="ghost"
      >
        {check.phase === "loading" ? (
          <RefreshCw className="h-3.5 w-3.5 animate-spin mr-2" />
        ) : null}
        {check.phase === "loading" ? "CHECKING..." : "CHECK BREACH DATABASE"}
      </Button>

      {/* Result display */}
      <div className="min-h-[60px] flex flex-col items-center justify-center text-center gap-2">
        {check.phase === "idle" && (
          <p className="text-[11px] tracking-[0.2em] text-muted-foreground">
            // CHECK A PASSWORD AGAINST 800M+ BREACHED ACCOUNTS
          </p>
        )}

        {check.phase === "loading" && (
          <p className="text-[11px] tracking-[0.2em] text-muted-foreground animate-pulse">
            // HASHING LOCALLY · QUERYING HIBP RANGE API...
          </p>
        )}

        {check.phase === "done" && check.result.status === "safe" && (
          <>
            <ShieldCheck className="h-8 w-8 text-primary" />
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary">
              NOT FOUND IN KNOWN BREACHES
            </p>
          </>
        )}

        {check.phase === "done" && check.result.status === "pwned" && (
          <>
            <ShieldAlert className="h-8 w-8 text-destructive" />
            <p className="text-[11px] font-bold tracking-[0.2em] text-destructive">
              FOUND {check.result.count.toLocaleString()} TIMES — DO NOT USE
            </p>
          </>
        )}

        {check.phase === "done" && check.result.status === "error" && (
          <p className="text-[11px] font-bold tracking-[0.2em] text-yellow-400">
            ERROR: {check.result.message}
          </p>
        )}
      </div>

      {/* k-anonymity notice */}
      <div className="pt-2 border-t border-border">
        <p className="text-[10px] tracking-[0.15em] text-muted-foreground/50 text-center">
          // k-ANONYMITY: ONLY THE FIRST 5 SHA-1 CHARS LEAVE YOUR DEVICE
        </p>
      </div>
    </div>
  );
}
