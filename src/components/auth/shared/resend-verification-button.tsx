"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type ResendVerificationButtonProps = {
   email: string;
   size?: "default" | "sm" | "lg";
   className?: string;
};

/**
 * Shared button that triggers a verification email resend and renders inline feedback.
 */
export function ResendVerificationButton({
   email,
   size = "default",
   className,
}: ResendVerificationButtonProps) {
   const [isSending, setIsSending] = useState(false);
   const [successMessage, setSuccessMessage] = useState<string | null>(null);
   const [errorMessage, setErrorMessage] = useState<string | null>(null);

   const handleResend = async () => {
      setIsSending(true);
      setSuccessMessage(null);
      setErrorMessage(null);

      try {
         const { error } = await authClient.sendVerificationEmail({
            email,
            callbackURL: "/auth/redirect",
         });

         if (error) {
            setErrorMessage(
               error.message || "Could not resend verification email. Please try again."
            );
            return;
         }

         setSuccessMessage("Verification email sent! Please check your inbox.");
      } catch {
         setErrorMessage("Network error while resending email. Please try again.");
      } finally {
         setIsSending(false);
      }
   };

   return (
      <div className="space-y-2">
         <Button
            type="button"
            variant="outline"
            size={size}
            onClick={handleResend}
            disabled={isSending}
            className={className}
         >
            {isSending ? <Loader2 className="animate-spin" /> : <Mail />}
            {isSending ? "Sending..." : "Resend verification email"}
         </Button>

         {successMessage && (
            <Alert>
               <CheckCircle2 className="text-emerald-600 dark:text-emerald-400" />
               <AlertDescription className="text-emerald-700 dark:text-emerald-400">
                  {successMessage}
               </AlertDescription>
            </Alert>
         )}

         {errorMessage && (
            <Alert variant="destructive">
               <AlertCircle />
               <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
         )}
      </div>
   );
}
