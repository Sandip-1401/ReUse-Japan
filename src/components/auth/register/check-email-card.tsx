"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";

import { ResendVerificationButton } from "@/components/auth/shared/resend-verification-button";
import {
   Card,
   CardContent,
   CardDescription,
   CardHeader,
   CardTitle,
} from "@/components/ui/card";

type CheckEmailCardProps = {
   email: string;
};

/**
 * Confirmation view displayed after sign-up when email verification is pending.
 */
export function CheckEmailCard({ email }: CheckEmailCardProps) {
   return (
      <Card>
         <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-primary/10 text-primary">
               <MailCheck className="h-6 w-6" />
            </div>
            <CardTitle>Check your email</CardTitle>
            <CardDescription>
               We sent a verification link to{" "}
               <span className="font-medium text-foreground">{email}</span>. Open
               the link to verify your account and sign in.
            </CardDescription>
         </CardHeader>

         <CardContent className="flex flex-col gap-4">
            <ResendVerificationButton
               email={email}
               size="lg"
               className="h-10 w-full font-semibold"
            />

            <p className="text-center text-xs text-muted-foreground">
               Already verified?{" "}
               <Link
                  href="/login"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
               >
                  Sign in
               </Link>
            </p>
         </CardContent>
      </Card>
   );
}
