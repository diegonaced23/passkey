"use client";

// Main toolkit container — Card with header plus four tabbed tools:
//   PASS   → character-based password generator
//   PHRASE → diceware-style passphrase generator
//   TOKEN  → cryptographic random byte tokens (hex, b64, b64url, binary)
//   PWNED  → Have I Been Pwned k-anonymity breach checker

import { Lock, BookOpen, KeyRound, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PasswordGenerator }   from "@/components/password-generator";
import { PassphraseGenerator } from "@/components/passphrase-generator";
import { TokenGenerator }      from "@/components/token-generator";
import { PwnedChecker }        from "@/components/pwned-checker";

export function ToolsTabs() {
  return (
    <Card className="w-full max-w-[640px] border-border bg-card shadow-[0_0_80px_-30px_rgba(0,255,156,0.3)]">
      <CardHeader className="pb-5 border-b border-border">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-[0.35em] text-primary">
            PASSKEY
          </h1>
          <p className="text-[11px] tracking-[0.25em] text-muted-foreground">
            // SECURE TOOLKIT
          </p>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <Tabs defaultValue="password">
          {/* Tab navigation — 4 equal columns, compact on mobile */}
          <TabsList className="grid grid-cols-4 w-full h-auto bg-muted/50 border border-border rounded-md p-1">
            <TabsTrigger
              value="password"
              className="flex items-center gap-1.5 text-[10px] sm:text-xs tracking-[0.15em] font-mono py-2"
            >
              <Lock className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              PASS
            </TabsTrigger>
            <TabsTrigger
              value="passphrase"
              className="flex items-center gap-1.5 text-[10px] sm:text-xs tracking-[0.15em] font-mono py-2"
            >
              <BookOpen className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              PHRASE
            </TabsTrigger>
            <TabsTrigger
              value="token"
              className="flex items-center gap-1.5 text-[10px] sm:text-xs tracking-[0.15em] font-mono py-2"
            >
              <KeyRound className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              TOKEN
            </TabsTrigger>
            <TabsTrigger
              value="pwned"
              className="flex items-center gap-1.5 text-[10px] sm:text-xs tracking-[0.15em] font-mono py-2"
            >
              <ShieldAlert className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
              PWNED
            </TabsTrigger>
          </TabsList>

          <TabsContent value="password" className="pt-6">
            <PasswordGenerator />
          </TabsContent>

          <TabsContent value="passphrase" className="pt-6">
            <PassphraseGenerator />
          </TabsContent>

          <TabsContent value="token" className="pt-6">
            <TokenGenerator />
          </TabsContent>

          <TabsContent value="pwned" className="pt-6">
            <PwnedChecker />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
