"use client";

import { AlertCircle } from "lucide-react";

import { ResendVerificationButton } from "@/components/auth/shared/resend-verification-button";
import { Alert, AlertDescription } from "@/components/ui/alert";

type UnverifiedEmailNoticeProps = {
   email: string;
};

/**
 * Notice shown on the login form when sign-in is blocked due to an unverified email.
 */
export function UnverifiedEmailNotice({ email }: UnverifiedEmailNoticeProps) {
   return (
      <div className="space-y-2">
         <Alert variant="destructive">
            <AlertCircle />
            <AlertDescription>
               Your email is not verified yet. Please verify your email before
               signing in.
            </AlertDescription>
         </Alert>

         <ResendVerificationButton
            email={email}
            size="sm"
            className="w-full"
         />
      </div>
   );
}
