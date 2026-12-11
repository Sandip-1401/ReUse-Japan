"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2, User } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import {
   loginSchema,
   normalizeUsername,
   type LoginInput,
} from "@/lib/validations/auth";
import { AuthCardShell } from "@/components/auth/shared/auth-card-shell";
import { PasswordInput } from "@/components/auth/shared/password-input";
import { UnverifiedEmailNotice } from "@/components/auth/login/unverified-email-notice";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function LoginForm() {
   const router = useRouter();
   const [serverError, setServerError] = useState<string | null>(null);
   const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);

   const form = useForm<LoginInput>({
      resolver: zodResolver(loginSchema),
      defaultValues: {
         identifier: "",
         password: "",
      },
   });

   const onSubmit = async (values: LoginInput) => {
      setServerError(null);
      setUnverifiedEmail(null);

      const identifier = values.identifier.trim();
      const isEmail = identifier.includes("@");

      try {
         const { data, error } = isEmail
            ? await authClient.signIn.email({
                 email: identifier,
                 password: values.password,
              })
            : await authClient.signIn.username({
                 username: normalizeUsername(identifier),
                 password: values.password,
              });

         if (error) {
            const isUnverified =
               error.status === 403 || error.code === "EMAIL_NOT_VERIFIED";

            if (isUnverified) {
               if (isEmail) {
                  setUnverifiedEmail(identifier);
               } else {
                  setServerError(
                     "Your email is not verified yet. Please check your inbox or sign in with your email address to resend the verification link."
                  );
               }
               return;
            }

            setServerError(
               error.message || "Invalid email/username or password."
            );
            return;
         }

         const targetPath = data?.user?.username
            ? `/${data.user.username}`
            : "/auth/redirect";

         router.push(targetPath);
         router.refresh();
      } catch {
         setServerError("Network error. Please try again.");
      }
   };

   return (
      <AuthCardShell
         eyebrow="ログイン • Member sign in"
         title="Welcome back"
         description="Sign in with your verified email or username."
      >
         <div className="space-y-5">
            <form
               id="login-form"
               className="space-y-4"
               onSubmit={form.handleSubmit(onSubmit)}
            >
               {serverError && (
                  <Alert variant="destructive">
                     <AlertCircle />
                     <AlertDescription>{serverError}</AlertDescription>
                  </Alert>
               )}

               {unverifiedEmail && (
                  <UnverifiedEmailNotice email={unverifiedEmail} />
               )}

               <Field data-invalid={!!form.formState.errors.identifier}>
                  <FieldLabel htmlFor="login-identifier">
                     Email or username
                  </FieldLabel>
                  <div className="group relative">
                     <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground" />
                     <Input
                        id="login-identifier"
                        type="text"
                        autoComplete="username"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        placeholder="taro@example.com or taro_tanaka"
                        aria-invalid={!!form.formState.errors.identifier}
                        className="h-11 rounded-lg border-input bg-background/80 pl-10 text-sm transition-colors focus-visible:border-foreground/55 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-foreground/10 dark:bg-background/55"
                        {...form.register("identifier")}
                     />
                  </div>
                  {form.formState.errors.identifier && (
                     <FieldError errors={[form.formState.errors.identifier]} />
                  )}
               </Field>

               <Field data-invalid={!!form.formState.errors.password}>
                  <FieldLabel htmlFor="login-password">Password</FieldLabel>
                  <PasswordInput
                     id="login-password"
                     autoComplete="current-password"
                     placeholder="Enter your password"
                     aria-invalid={!!form.formState.errors.password}
                     {...form.register("password")}
                  />
                  {form.formState.errors.password && (
                     <FieldError errors={[form.formState.errors.password]} />
                  )}
               </Field>
            </form>

            <Button
               type="submit"
               form="login-form"
               variant="vermilion"
               size="lg"
               disabled={form.formState.isSubmitting}
               className="h-11 w-full rounded-lg text-sm font-semibold"
            >
               {form.formState.isSubmitting && (
                  <Loader2 className="h-4 w-4 animate-spin" />
               )}
               {form.formState.isSubmitting ? "Signing in..." : "Sign in"}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
               New to ReUse Japan?{" "}
               <Link
                  href="/register"
                  className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-vermilion"
               >
                  Create an account
               </Link>
            </p>
         </div>
      </AuthCardShell>
   );
}
