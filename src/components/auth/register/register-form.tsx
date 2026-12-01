"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
   AlertCircle,
   CheckCircle2,
   Loader2,
   Mail,
   User,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { RegisterInput, registerSchema } from "@/lib/validations/auth";
import { CheckEmailCard } from "@/components/auth/register/check-email-card";
import { PasswordInput } from "@/components/auth/shared/password-input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
   Card,
   CardContent,
   CardDescription,
   CardHeader,
   CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
   const [serverError, setServerError] = useState<string | null>(null);
   const [verificationEmail, setVerificationEmail] = useState<string | null>(null);

   const form = useForm<RegisterInput>({
      resolver: zodResolver(registerSchema),
      defaultValues: {
         name: "",
         email: "",
         password: "",
      },
   });

   // eslint-disable-next-line react-hooks/incompatible-library
   const passwordValue = form.watch("password");
   const hasMinPasswordLength = passwordValue.length >= 8;

   const onSubmit = async (values: RegisterInput) => {
      setServerError(null);

      try {
         const { error } = await authClient.signUp.email({
            name: values.name,
            email: values.email,
            password: values.password,
            callbackURL: "/",
         });

         if (error) {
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
      <Card>
         <CardHeader>
            <CardTitle>Create your account</CardTitle>
            <CardDescription>
               Start buying and selling across Japan with a single account.
            </CardDescription>
         </CardHeader>

         <CardContent className="flex flex-col gap-4">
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
                  <FieldLabel htmlFor="register-name">Full Name</FieldLabel>
                  <div className="relative">
                     <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                     <Input
                        id="register-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Taro Tanaka"
                        aria-invalid={!!form.formState.errors.name}
                        className="h-10 pl-9"
                        {...form.register("name")}
                     />
                  </div>
                  {form.formState.errors.name && (
                     <FieldError errors={[form.formState.errors.name]} />
                  )}
               </Field>

               <Field data-invalid={!!form.formState.errors.email}>
                  <FieldLabel htmlFor="register-email">Email Address</FieldLabel>
                  <div className="relative">
                     <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                     <Input
                        id="register-email"
                        type="email"
                        autoComplete="email"
                        placeholder="taro@example.com"
                        aria-invalid={!!form.formState.errors.email}
                        className="h-10 pl-9"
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
                     placeholder="Create a strong password"
                     aria-invalid={!!form.formState.errors.password}
                     {...form.register("password")}
                  />
                  <div className="flex items-center gap-1.5 pt-0.5 text-xs">
                     <CheckCircle2
                        className={`h-3.5 w-3.5 transition-colors ${
                           hasMinPasswordLength
                              ? "text-emerald-600"
                              : "text-muted-foreground/50"
                        }`}
                     />
                     <span
                        className={
                           hasMinPasswordLength
                              ? "font-medium text-emerald-600"
                              : "text-muted-foreground"
                        }
                     >
                        At least 8 characters
                     </span>
                  </div>
                  {form.formState.errors.password && (
                     <FieldError errors={[form.formState.errors.password]} />
                  )}
               </Field>
            </form>

            <Button
               type="submit"
               form="register-form"
               size="lg"
               disabled={form.formState.isSubmitting}
               className="h-10 w-full font-semibold"
            >
               {form.formState.isSubmitting && (
                  <Loader2 className="animate-spin" />
               )}
               {form.formState.isSubmitting
                  ? "Creating account..."
                  : "Create Account"}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
               Already have an account?{" "}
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