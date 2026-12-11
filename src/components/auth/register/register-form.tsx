"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, AtSign, CheckCircle2, Loader2, Mail, User } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import {
   isAllowedUsername,
   normalizeUsername,
   RegisterInput,
   registerSchema,
} from "@/lib/validations/auth";
import { CheckEmailCard } from "@/components/auth/register/check-email-card";
import { AuthCardShell } from "@/components/auth/shared/auth-card-shell";
import { PasswordInput } from "@/components/auth/shared/password-input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type UsernameAvailability = {
   username: string;
   status: "checking" | "available" | "taken" | "error";
};

export function RegisterForm() {
   const [serverError, setServerError] = useState<string | null>(null);
   const [verificationEmail, setVerificationEmail] = useState<string | null>(null);
   const [availability, setAvailability] = useState<UsernameAvailability | null>(null);

   const form = useForm<RegisterInput>({
      resolver: zodResolver(registerSchema),
      defaultValues: {
         name: "",
         username: "",
         email: "",
         password: "",
      },
   });

   // eslint-disable-next-line react-hooks/incompatible-library
   const passwordValue = form.watch("password");
   const usernameValue = form.watch("username");
   const normalizedUsername = normalizeUsername(usernameValue);
   const canCheckUsername = isAllowedUsername(normalizedUsername);

   useEffect(() => {
      if (!canCheckUsername) {
         return;
      }

      let cancelled = false;
      const timer = setTimeout(async () => {
         setAvailability({ username: normalizedUsername, status: "checking" });

         try {
            const { data, error } = await authClient.isUsernameAvailable({
               username: normalizedUsername,
            });

            if (cancelled) return;

            if (error || !data) {
               setAvailability({ username: normalizedUsername, status: "error" });
               return;
            }

            setAvailability({
               username: normalizedUsername,
               status: data.available ? "available" : "taken",
            });
         } catch {
            if (!cancelled) {
               setAvailability({ username: normalizedUsername, status: "error" });
            }
         }
      }, 400);

      return () => {
         cancelled = true;
         clearTimeout(timer);
      };
   }, [canCheckUsername, normalizedUsername]);

   const activeAvailability =
      canCheckUsername && availability?.username === normalizedUsername
         ? availability.status
         : null;

   const hasMinPasswordLength = passwordValue.length >= 8;
   const hasMixedChars = /[A-Z]/.test(passwordValue) && /[0-9]/.test(passwordValue);
   const passwordStrength = !passwordValue
      ? 0
      : !hasMinPasswordLength
        ? 1
        : hasMixedChars && passwordValue.length >= 10
          ? 3
          : 2;

   const onSubmit = async (values: RegisterInput) => {
      setServerError(null);

      if (activeAvailability === "taken") {
         form.setError("username", {
            message: "This username is already taken",
         });
         return;
      }

      try {
         const { error } = await authClient.signUp.email({
            name: values.name,
            username: values.username,
            email: values.email,
            password: values.password,
            callbackURL: "/auth/redirect",
         });

         if (error) {
            if (error.code === "USERNAME_IS_ALREADY_TAKEN") {
               form.setError("username", {
                  message: error.message || "This username is already taken",
               });
               return;
            }

            setServerError(error.message || "Registration failed. Please try again.");
            return;
         }

         setVerificationEmail(values.email);
      } catch {
         setServerError("Network error. Please try again.");
      }
   };

   if (verificationEmail) {
      return <CheckEmailCard email={verificationEmail} />;
   }

   return (
      <AuthCardShell
         eyebrow="新規登録 • Step 1 of 2"
         title="Create an account"
         description="One verified profile to buy and sell across Japan."
      >
         <div className="space-y-5">
            <form
               id="register-form"
               className="space-y-4"
               onSubmit={form.handleSubmit(onSubmit)}
            >
               {serverError && (
                  <Alert variant="destructive">
                     <AlertCircle />
                     <AlertDescription>{serverError}</AlertDescription>
                  </Alert>
               )}

               <Field data-invalid={!!form.formState.errors.name}>
                  <FieldLabel htmlFor="register-name">Full name</FieldLabel>
                  <div className="group relative">
                     <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground" />
                     <Input
                        id="register-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Taro Tanaka"
                        aria-invalid={!!form.formState.errors.name}
                        className="h-11 rounded-lg border-input bg-background/80 pl-10 text-sm transition-colors focus-visible:border-foreground/55 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-foreground/10 dark:bg-background/55"
                        {...form.register("name")}
                     />
                  </div>
                  {form.formState.errors.name && (
                     <FieldError errors={[form.formState.errors.name]} />
                  )}
               </Field>

               <Field
                  data-invalid={
                     !!form.formState.errors.username ||
                     activeAvailability === "taken"
                  }
               >
                  <FieldLabel htmlFor="register-username">Username</FieldLabel>
                  <div className="group relative">
                     <AtSign className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground" />
                     <Input
                        id="register-username"
                        type="text"
                        autoComplete="username"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        placeholder="taro_tanaka"
                        aria-invalid={
                           !!form.formState.errors.username ||
                           activeAvailability === "taken"
                        }
                        className="h-11 rounded-lg border-input bg-background/80 pr-10 pl-10 text-sm transition-colors focus-visible:border-foreground/55 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-foreground/10 dark:bg-background/55"
                        {...form.register("username")}
                     />
                     {activeAvailability === "checking" && (
                        <Loader2
                           aria-hidden="true"
                           className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground"
                        />
                     )}
                     {activeAvailability === "available" && (
                        <CheckCircle2
                           aria-hidden="true"
                           className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-emerald-600 dark:text-emerald-400"
                        />
                     )}
                     {activeAvailability === "taken" && (
                        <AlertCircle
                           aria-hidden="true"
                           className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-destructive"
                        />
                     )}
                  </div>
                  {form.formState.errors.username ? (
                     <FieldError errors={[form.formState.errors.username]} />
                  ) : activeAvailability === "checking" ? (
                     <FieldDescription className="text-xs">
                        Checking availability...
                     </FieldDescription>
                  ) : activeAvailability === "available" ? (
                     <p className="text-xs text-emerald-700 dark:text-emerald-400">
                        Available — your home will be /{normalizedUsername}
                     </p>
                  ) : activeAvailability === "taken" ? (
                     <p role="alert" className="text-xs text-destructive">
                        This username is already taken
                     </p>
                  ) : activeAvailability === "error" ? (
                     <FieldDescription className="text-xs">
                        Could not check availability right now — we&apos;ll verify on submit.
                     </FieldDescription>
                  ) : (
                     <FieldDescription className="text-xs">
                        3–30 chars: lowercase letters, numbers, &apos;-&apos; or &apos;_&apos;.
                     </FieldDescription>
                  )}
               </Field>

               <Field data-invalid={!!form.formState.errors.email}>
                  <FieldLabel htmlFor="register-email">Email</FieldLabel>
                  <div className="group relative">
                     <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground" />
                     <Input
                        id="register-email"
                        type="email"
                        autoComplete="email"
                        placeholder="taro@example.com"
                        aria-invalid={!!form.formState.errors.email}
                        className="h-11 rounded-lg border-input bg-background/80 pl-10 text-sm transition-colors focus-visible:border-foreground/55 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-foreground/10 dark:bg-background/55"
                        {...form.register("email")}
                     />
                  </div>
                  {form.formState.errors.email && (
                     <FieldError errors={[form.formState.errors.email]} />
                  )}
               </Field>

               <Field data-invalid={!!form.formState.errors.password}>
                  <FieldLabel htmlFor="register-password">Password</FieldLabel>
                  <PasswordInput
                     id="register-password"
                     autoComplete="new-password"
                     placeholder="Create a password"
                     aria-invalid={!!form.formState.errors.password}
                     {...form.register("password")}
                  />

                  <div className="space-y-2 pt-1">
                     <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
                        {[1, 2, 3].map((level) => {
                           const isActive = passwordStrength >= level;
                           const barColor =
                              passwordStrength === 3
                                 ? "bg-emerald-600 dark:bg-emerald-400"
                                 : passwordStrength === 2
                                   ? "bg-foreground"
                                   : "bg-vermilion";
                           return (
                              <span
                                 key={level}
                                 className={`h-0.5 rounded-full transition-colors duration-200 ${
                                    isActive ? barColor : "bg-border"
                                 }`}
                              />
                           );
                        })}
                     </div>

                     <div className="flex items-center gap-1.5 text-xs">
                        <CheckCircle2
                           className={`h-3.5 w-3.5 transition-colors ${
                              hasMinPasswordLength
                                 ? "text-emerald-600 dark:text-emerald-400"
                                 : "text-muted-foreground/45"
                           }`}
                        />
                        <span
                           className={
                              hasMinPasswordLength
                                 ? "text-foreground"
                                 : "text-muted-foreground"
                           }
                        >
                           At least 8 characters
                        </span>
                     </div>
                  </div>

                  {form.formState.errors.password && (
                     <FieldError errors={[form.formState.errors.password]} />
                  )}
               </Field>
            </form>

            <Button
               type="submit"
               form="register-form"
               variant="vermilion"
               size="lg"
               disabled={form.formState.isSubmitting}
               className="h-11 w-full rounded-lg text-sm font-semibold"
            >
               {form.formState.isSubmitting && (
                  <Loader2 className="h-4 w-4 animate-spin" />
               )}
               {form.formState.isSubmitting
                  ? "Creating account..."
                  : "Create account"}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
               Already have an account?{" "}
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
