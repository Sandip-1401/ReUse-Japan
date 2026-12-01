import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { LoginForm } from "@/components/auth/login/login-form";

export const metadata: Metadata = {
   title: "Sign In | ReUse Japan",
   description: "Sign in to your ReUse Japan account.",
};

export default async function LoginPage() {
   const session = await auth.api.getSession({
      headers: await headers(),
   });

   if (session) {
      redirect("/");
   }

   return <LoginForm />;
}
