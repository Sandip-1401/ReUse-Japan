import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft, AtSign, Mail, ShieldCheck } from "lucide-react";

import { auth } from "@/lib/auth";
import { createWorkspaceNavigation } from "@/lib/navigation/workspace-nav";
import { normalizeUsername } from "@/lib/validations/auth";
import { AsanohaBackdrop } from "@/components/asanoha-backdrop";
import { SignOutButton } from "@/components/auth/shared/sign-out-button";
import { BrandLogo } from "@/components/brand-logo";
import { AppShell, SidebarUserCard } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
   title: "Personal Home | ReUse Japan",
   description: "Your authenticated ReUse Japan personal account home.",
};

type UserHomePageProps = {
   params: Promise<{
      username: string;
   }>;
};

/**
 * Authenticated personal home route (/[username]) enforcing session and handle ownership.
 */
export default async function UserHomePage({ params }: UserHomePageProps) {
   const session = await auth.api.getSession({
      headers: await headers(),
   });

   if (!session) {
      redirect("/login");
   }

   const ownUsername = session.user.username;

   if (!ownUsername) {
      redirect("/");
   }

   const { username } = await params;
   const requestedUsername = normalizeUsername(username);

   if (requestedUsername !== ownUsername || username !== ownUsername) {
      redirect(`/${ownUsername}`);
   }

   const activeRole = session.user.role || "user";
   const sections = createWorkspaceNavigation({ username: ownUsername });

   return (
      <AppShell
         sections={sections}
         activeRole={activeRole}
         sidebarHeader={<BrandLogo />}
         collapsedSidebarHeader={<BrandLogo showWordmark={false} />}
         sidebarFooter={
            <SidebarUserCard
               name={session.user.name}
               subtitle={`@${ownUsername}`}
               badge={activeRole}
               actions={
                  <SignOutButton
                     redirectTo="/login"
                     size="xs"
                     variant="outline"
                     className="w-full justify-center"
                  />
               }
            />
         }
         topBarLeft={
            <div className="flex items-center gap-2">
               <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                  個人ホーム
               </span>
               <span className="text-border">/</span>
               <span className="truncate text-sm font-medium text-foreground">
                  Personal Home
               </span>
            </div>
         }
         topBarRight={
            <>
               <span className="hidden items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
                  <AtSign className="h-3 w-3 text-vermilion" />
                  {ownUsername}
               </span>
               <ThemeToggle />
               <SignOutButton redirectTo="/login" />
            </>
         }
         backdrop={
            <>
               <AsanohaBackdrop
                  patternId="asanoha-user-home"
                  className="mask-[radial-gradient(ellipse_85%_75%_at_50%_25%,black_25%,transparent_95%)]"
               />
               <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-vermilion/10 blur-3xl"
               />
            </>
         }
         mainClassName="mx-auto w-full max-w-5xl justify-center px-4 py-10 sm:px-6 lg:px-8"
      >
         <div className="mx-auto w-full max-w-2xl space-y-6">
            <div className="flex items-center justify-between">
               <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
               >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Landing Page
               </Link>
               <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-600/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  Verified Account
               </span>
            </div>

            <Card className="border-border bg-card shadow-xs dark:bg-card/90 dark:shadow-none">
               <CardContent className="space-y-6 p-6 sm:p-8">
                  <div className="space-y-2">
                     <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                        個人ホーム • Personal Home
                     </p>
                     <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                        Welcome, {session.user.name}
                     </h1>
                     <p className="text-sm text-muted-foreground">
                        Your private ReUse Japan workspace is active under{" "}
                        <span className="font-mono font-medium text-foreground">
                           /{ownUsername}
                        </span>
                        .
                     </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                     <div className="rounded-xl border border-border bg-background/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                           <AtSign className="h-3.5 w-3.5 text-vermilion" />
                           Username Handle
                        </div>
                        <p className="mt-1.5 font-mono text-sm font-semibold text-foreground">
                           @{ownUsername}
                        </p>
                     </div>

                     <div className="rounded-xl border border-border bg-background/60 p-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                           <Mail className="h-3.5 w-3.5 text-vermilion" />
                           Email Address
                        </div>
                        <p className="mt-1.5 truncate text-sm font-medium text-foreground">
                           {session.user.email}
                        </p>
                     </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-border/80 bg-muted/40 p-4 text-xs text-muted-foreground">
                     <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
                     <div className="space-y-1">
                        <p className="font-medium text-foreground">
                           Protected Personal Route
                        </p>
                        <p className="leading-relaxed">
                           Only your authenticated session can view{" "}
                           <span className="font-mono text-foreground">
                              /{ownUsername}
                           </span>
                           . Next up in V3: product listings, image uploads, and
                           seller tools.
                        </p>
                     </div>
                  </div>
               </CardContent>
            </Card>
         </div>
      </AppShell>
   );
}
