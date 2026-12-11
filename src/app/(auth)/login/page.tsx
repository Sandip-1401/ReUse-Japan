import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { LoginForm } from "@/components/auth/login/login-form";
import { AuthSplitShell } from "@/components/auth/shared/auth-split-shell";

export const metadata: Metadata = {
   title: "Sign In | ReUse Japan",
   description: "Sign in to your ReUse Japan account.",
};

const LOGIN_SPECS = [
   {
      kanji: "一",
      index: "01",
      label: "Manage listings and ¥ JPY pricing",
      jpLabel: "出品管理",
   },
   {
      kanji: "二",
      index: "02",
      label: "Track parcels and station meetups",
      jpLabel: "取引状況",
   },
   {
      kanji: "三",
      index: "03",
      label: "Email-verified signed sessions",
      jpLabel: "安全認証",
   },
];

export default async function LoginPage() {
   const session = await auth.api.getSession({
      headers: await headers(),
   });

   if (session) {
      redirect(session.user.username ? `/${session.user.username}` : "/");
   }

   return (
      <AuthSplitShell
         eyebrow="おかえりなさい • Member Access"
         headline="Pick up right where you left off."
         subtitle="Sign in to check incoming orders, update listings, and coordinate deliveries."
         verticalQuote="おかえりなさい・安心安全のお取引"
         watermarkKanji="信"
         hankoText="信用"
         specs={LOGIN_SPECS}
      >
         <LoginForm />
      </AuthSplitShell>
   );
}
