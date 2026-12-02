import Link from "next/link";

import { AsanohaBackdrop } from "@/components/asanoha-backdrop";
import { AuthStatus } from "@/components/auth/auth-status";
import { ThemeToggle } from "@/components/theme-toggle";

const HOME_PILLARS = [
   {
      kanji: "一",
      jpLabel: "日本円",
      title: "Currency & Market",
      description:
         "Japanese Yen (¥ JPY) base currency with clear English-accessible UI.",
   },
   {
      kanji: "二",
      jpLabel: "配送・手渡し",
      title: "Hybrid Fulfillment",
      description:
         "Simulated courier parcel tracking + local station pickup coordination.",
   },
   {
      kanji: "三",
      jpLabel: "統一アカウント",
      title: "Unified Account",
      description:
         "Single account model — every verified user can both buy and sell.",
   },
];

export default function Home() {
   return (
      <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
         <AsanohaBackdrop
            patternId="asanoha-home"
            className="mask-[radial-gradient(ellipse_85%_75%_at_50%_30%,black_25%,transparent_95%)]"
         />

         <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-vermilion/10 blur-3xl"
         />

         {/* Top Header */}
         <header className="relative border-b border-border/80 bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
               <Link
                  href="/"
                  className="group inline-flex items-center gap-3 transition-opacity hover:opacity-85"
               >
                  <span
                     aria-hidden="true"
                     className="flex h-8 w-8 items-center justify-center rounded-sm border-2 border-vermilion/80 bg-vermilion/10 font-serif text-xs font-bold text-vermilion transition-transform duration-200 group-hover:-rotate-3"
                  >
                     再
                  </span>
                  <span className="flex flex-col leading-none">
                     <span className="text-sm font-semibold tracking-tight text-foreground">
                        ReUse Japan
                     </span>
                     <span className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-muted-foreground">
                        リユース・ジャパン
                     </span>
                  </span>
               </Link>

               <div className="flex items-center gap-2.5">
                  <span className="hidden items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
                     <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                     V2 Auth Active
                  </span>
                  <ThemeToggle />
               </div>
            </div>
         </header>

         {/* Main Landing Canvas */}
         <main className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-3xl space-y-9 text-center">
               {/* Noren 3-panel accent */}
               <div
                  aria-hidden="true"
                  className="mx-auto grid max-w-50 grid-cols-3 gap-1.5"
               >
                  <span className="h-0.5 rounded-full bg-border" />
                  <span className="h-0.5 rounded-full bg-vermilion/75" />
                  <span className="h-0.5 rounded-full bg-border" />
               </div>

               <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                     <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                     <span>東京発 • Japan C2C Marketplace</span>
                  </div>

                  <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                     ReUse Japan
                  </h1>

                  <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                     A clean, transaction-safe second-hand marketplace connecting
                     residents across Japan.
                  </p>

                  <p className="font-serif text-xs text-muted-foreground/90">
                     「もったいない」— Mottainai • Giving pre-owned gear a second life
                  </p>
               </div>

               <AuthStatus />

               <div className="grid grid-cols-1 gap-3.5 pt-2 text-left sm:grid-cols-3">
                  {HOME_PILLARS.map(({ kanji, jpLabel, title, description }) => (
                     <div
                        key={title}
                        className="rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-foreground/30 dark:bg-card/85 dark:shadow-none"
                     >
                        <div className="mb-3 flex items-center justify-between">
                           <span className="flex h-6 w-6 items-center justify-center rounded-sm border border-vermilion/45 bg-vermilion/10 font-serif text-[11px] font-bold text-vermilion">
                              {kanji}
                           </span>
                           <span className="font-mono text-[10px] text-muted-foreground">
                              {jpLabel}
                           </span>
                        </div>
                        <h2 className="text-sm font-semibold text-foreground">
                           {title}
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                           {description}
                        </p>
                     </div>
                  ))}
               </div>
            </div>
         </main>

         {/* Quiet Footer */}
         <footer className="relative border-t border-border/70 py-5 text-center font-mono text-[11px] text-muted-foreground">
            <span>東京・Tokyo • Next Phase: </span>
            <strong className="font-semibold text-foreground">
               V3 — Product Listing Management
            </strong>
         </footer>
      </div>
   );
}
