"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";

import { AuthCardShell } from "@/components/auth/shared/auth-card-shell";
import { ResendVerificationButton } from "@/components/auth/shared/resend-verification-button";

type CheckEmailCardProps = {
   email: string;
};

/**
 * Confirmation view displayed after sign-up when email verification is pending.
 */
export function CheckEmailCard({ email }: CheckEmailCardProps) {
   return (
      <AuthCardShell
         eyebrow="メール認証 • Step 2 of 2"
         title="Check your email"
         description="We sent a verification link to confirm your address."
      >
         <div className="space-y-5">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3.5">
               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-foreground">
                  <MailCheck className="h-4 w-4" />
               </div>
               <div className="min-w-0 text-xs">
                  <p className="text-muted-foreground">Verification sent to</p>
                  <p className="truncate font-mono font-medium text-foreground">
                     {email}
                  </p>
               </div>
            </div>

            <ResendVerificationButton
               email={email}
               size="lg"
               className="h-11 w-full rounded-lg font-medium"
            />

            <p className="text-center text-xs text-muted-foreground">
               Already verified?{" "}
               <Link
                  href="/login"
                  className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-vermilion"
               >
                  Sign in
               </Link>
            </p>
         </div>
      </AuthCardShell>
   );
}
