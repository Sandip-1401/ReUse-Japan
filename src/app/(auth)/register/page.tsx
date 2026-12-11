import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { RegisterForm } from "@/components/auth/register/register-form";
import { AuthSplitShell } from "@/components/auth/shared/auth-split-shell";

export const metadata: Metadata = {
   title: "Create Account | ReUse Japan",
   description:
      "Create your ReUse Japan account to buy and sell pre-owned goods across Japan.",
};

const REGISTER_SPECS = [
   {
      kanji: "一",
      index: "01",
      label: "Unified account to buy and sell",
      jpLabel: "統一アカウント",
   },
   {
      kanji: "二",
      index: "02",
      label: "Courier tracking & station pickup",
      jpLabel: "配送・手渡し",
   },
   {
      kanji: "三",
      index: "03",
      label: "Transparent pricing in ¥ JPY",
      jpLabel: "日本円決済",
   },
];

export default async function RegisterPage() {
   const session = await auth.api.getSession({
      headers: await headers(),
   });

   if (session) {
      redirect(session.user.username ? `/${session.user.username}` : "/");
   }

   return (
      <AuthSplitShell
         eyebrow="東京発 • Japan C2C Marketplace"
         headline="Thoughtful secondhand trading, built for Japan."
         subtitle="Buy and sell quality pre-owned items with email-verified members across all 47 prefectures."
         verticalQuote="一期一会・ものを大切にする暮らし"
         watermarkKanji="縁"
         hankoText="良縁"
         specs={REGISTER_SPECS}
      >
         <RegisterForm />
      </AuthSplitShell>
   );
}
