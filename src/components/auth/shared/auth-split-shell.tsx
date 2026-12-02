import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { AsanohaBackdrop } from "@/components/asanoha-backdrop";
import { ThemeToggle } from "@/components/theme-toggle";

type SplitSpec = {
   kanji: string;
   index: string;
   label: string;
   jpLabel: string;
};

type AuthSplitShellProps = {
   eyebrow: string;
   headline: string;
   subtitle: string;
   verticalQuote: string;
   watermarkKanji: string;
   hankoText: string;
   specs: SplitSpec[];
   children: ReactNode;
};

/**
 * Full-bleed 50/50 Sumi & Washi editorial split layout on desktop, paired with
 * a compact Japanese hero banner, Asanoha backdrop, and specs strip on mobile.
 */
export function AuthSplitShell({
   eyebrow,
   headline,
   subtitle,
   verticalQuote,
   watermarkKanji,
   hankoText,
   specs,
   children,
}: AuthSplitShellProps) {
   return (
      <div className="grid min-h-screen lg:grid-cols-2">
         {/* Left Architectural Japanese Panel (Desktop) */}
         <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-muted/65 p-11 dark:bg-card/50 lg:flex xl:p-14">
            <AsanohaBackdrop
               patternId="asanoha-desktop"
               className="mask-[radial-gradient(ellipse_85%_80%_at_35%_45%,black_25%,transparent_95%)]"
            />

            {/* Subtle Vermilion Lantern Glow */}
            <div
               aria-hidden="true"
               className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-vermilion/12 blur-3xl"
            />

            {/* Monumental Background Kanji Watermark */}
            <span
               aria-hidden="true"
               className="pointer-events-none absolute right-10 bottom-10 font-serif text-[13rem] leading-none font-black text-foreground/3 select-none dark:text-foreground/4"
            >
               {watermarkKanji}
            </span>

            {/* Tategaki (縦書き) Vertical Typography Rail on Right Edge */}
            <div
               aria-hidden="true"
               className="pointer-events-none absolute top-12 right-6 bottom-12 hidden flex-col items-center justify-between xl:flex"
            >
               <span className="h-12 w-px bg-border" />
               <span className="font-serif text-xs tracking-[0.36em] text-muted-foreground/75 [writing-mode:vertical-rl]">
                  {verticalQuote}
               </span>
               <span className="h-12 w-px bg-border" />
            </div>

            {/* Top Brand Header with Hanko Seal */}
            <div className="relative flex items-center justify-between pr-8">
               <Link
                  href="/"
                  className="group inline-flex items-center gap-3 transition-opacity hover:opacity-85"
               >
                  <span
                     aria-hidden="true"
                     className="flex h-9 w-9 items-center justify-center rounded-sm border-2 border-vermilion/80 bg-vermilion/10 font-serif text-xs font-bold tracking-tighter text-vermilion transition-transform duration-200 group-hover:-rotate-3"
                  >
                     再
                  </span>
                  <span className="flex flex-col leading-none">
                     <span className="text-sm font-semibold tracking-tight text-foreground">
                        ReUse Japan
                     </span>
                     <span className="mt-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                        リユース・ジャパン
                     </span>
                  </span>
               </Link>

               {/* Square Red Hanko Stamp */}
               <div
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-vermilion/55 bg-vermilion/8 font-serif text-[10px] leading-tight font-bold text-vermilion select-none"
               >
                  <span className="text-center">{hankoText}</span>
               </div>
            </div>

            {/* Editorial Centerpiece + Mottainai Philosophy */}
            <div className="relative my-auto max-w-md space-y-6 py-10 pr-6">
               <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                  <span>{eyebrow}</span>
               </div>

               <h1 className="text-4xl leading-[1.15] font-semibold tracking-tight text-foreground">
                  {headline}
               </h1>

               <p className="text-sm leading-relaxed text-muted-foreground">
                  {subtitle}
               </p>

               {/* Mottainai Ethos Note */}
               <div className="border-l-2 border-vermilion/70 pl-3.5">
                  <p className="font-serif text-xs font-medium text-foreground/90">
                     「もったいない」— Mottainai
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                     Every item deserves a respectful second chapter.
                  </p>
               </div>
            </div>

            {/* Bottom Numbered Japanese/English Specs */}
            <div className="relative max-w-md pr-6">
               <ul className="divide-y divide-border/70 border-t border-border/70">
                  {specs.map((item) => (
                     <li
                        key={item.index}
                        className="flex items-center justify-between gap-4 py-3 text-xs"
                     >
                        <div className="flex items-center gap-3">
                           <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-vermilion/40 bg-vermilion/10 font-serif text-[10px] font-bold text-vermilion">
                              {item.kanji}
                           </span>
                           <span className="font-mono text-[11px] text-muted-foreground/70">
                              {item.index}
                           </span>
                           <span className="text-foreground/90">
                              {item.label}
                           </span>
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground/70">
                           {item.jpLabel}
                        </span>
                     </li>
                  ))}
               </ul>
            </div>
         </aside>

         {/* Right Form Canvas (Full Responsive Experience on Mobile & Tablet) */}
         <div className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 py-5 sm:px-8 sm:py-6 lg:px-10">
            <AsanohaBackdrop
               patternId="asanoha-mobile"
               className="mask-[radial-gradient(ellipse_90%_75%_at_50%_20%,black_20%,transparent_90%)] lg:hidden"
            />
            <div
               aria-hidden="true"
               className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-vermilion/10 blur-3xl lg:hidden"
            />

            <header className="relative flex items-center justify-between gap-3">
               <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 lg:invisible"
               >
                  <span
                     aria-hidden="true"
                     className="flex h-8 w-8 items-center justify-center rounded-sm border-2 border-vermilion/80 bg-vermilion/10 font-serif text-xs font-bold text-vermilion"
                  >
                     再
                  </span>
                  <span className="flex flex-col leading-none">
                     <span className="text-sm font-semibold tracking-tight text-foreground">
                        ReUse Japan
                     </span>
                     <span className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-muted-foreground">
                        リユース・ジャパン
                     </span>
                  </span>
               </Link>

               <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <Link
                     href="/"
                     className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                  >
                     <ArrowLeft className="h-3.5 w-3.5" />
                     <span className="hidden sm:inline">Marketplace</span>
                     <span className="sm:hidden">Home</span>
                  </Link>
               </div>
            </header>

            <main className="relative mx-auto w-full max-w-107.5 space-y-6 py-6 sm:py-8 lg:py-10">
               {/* Compact Japanese Editorial Banner for Mobile & Tablet */}
               <div className="relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-xs dark:bg-card/85 dark:shadow-none lg:hidden">
                  <span
                     aria-hidden="true"
                     className="pointer-events-none absolute -right-2 -bottom-3 font-serif text-6xl leading-none font-black text-foreground/4.5 select-none dark:text-foreground/6"
                  >
                     {watermarkKanji}
                  </span>

                  <div className="relative flex items-start justify-between gap-3">
                     <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                           <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                           <span>{eyebrow}</span>
                        </div>
                        <p className="text-base leading-snug font-semibold tracking-tight text-foreground sm:text-lg">
                           {headline}
                        </p>
                        <p className="border-l-2 border-vermilion/65 pl-2.5 font-serif text-[11px] text-muted-foreground">
                           「もったいない」— Mottainai • Circular Japan C2C
                        </p>
                     </div>

                     <div
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-vermilion/55 bg-vermilion/10 font-serif text-[10px] font-bold text-vermilion select-none"
                     >
                        {hankoText}
                     </div>
                  </div>
               </div>

               {/* Framed Form Card (Consistent across Mobile & Desktop) */}
               <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-7 dark:bg-card/95 dark:shadow-none">
                  {children}
               </div>

               {/* Compact Japanese Specs Strip on Mobile & Tablet */}
               <ul className="divide-y divide-border/80 rounded-xl border border-border bg-card px-4 shadow-xs dark:bg-card/75 dark:shadow-none lg:hidden">
                  {specs.map((item) => (
                     <li
                        key={item.index}
                        className="flex items-center justify-between gap-3 py-2.5 text-xs"
                     >
                        <div className="flex items-center gap-2.5">
                           <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-vermilion/40 bg-vermilion/10 font-serif text-[10px] font-bold text-vermilion">
                              {item.kanji}
                           </span>
                           <span className="text-foreground/90">
                              {item.label}
                           </span>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                           {item.jpLabel}
                        </span>
                     </li>
                  ))}
               </ul>
            </main>

            <footer className="relative flex items-center justify-center gap-2 font-mono text-[11px] text-muted-foreground/75">
               <span className="h-1 w-1 rounded-full bg-vermilion/80" />
               <span>東京・Tokyo • JPY (¥) • 安心・安全</span>
            </footer>
         </div>
      </div>
   );
}
