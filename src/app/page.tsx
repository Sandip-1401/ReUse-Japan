import { AuthStatus } from "@/components/auth/auth-status";

export default function Home() {
   return (
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
         <div className="w-full max-w-3xl space-y-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-vermilion/25 bg-vermilion/10 px-3 py-1 text-xs font-semibold tracking-wide text-vermilion uppercase">
               <span className="h-2 w-2 rounded-full bg-vermilion" />
               V2 — Authentication &amp; Verification Active
            </div>

            <div className="space-y-3">
               <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                  ReUse <span className="text-primary">Japan</span>
               </h1>
               <p className="mx-auto max-w-xl text-lg text-muted-foreground">
                  A portfolio-grade C2C second-hand marketplace connecting residents across Japan.
               </p>
            </div>

            <AuthStatus />

            <div className="grid grid-cols-1 gap-4 pt-4 text-left sm:grid-cols-3">
               <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground">
                     Currency &amp; Market
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                     Japanese Yen (¥ JPY) base currency with bilingual accessibility.
                  </p>
               </div>
               <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground">
                     Hybrid Fulfillment
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                     Simulated courier parcel tracking + local station pickup coordination.
                  </p>
               </div>
               <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold text-foreground">
                     Unified Account
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                     Single account model — every authenticated user can buy and sell.
                  </p>
               </div>
            </div>

            <div className="border-t border-border pt-6 text-xs text-muted-foreground">
               Next Phase:{" "}
               <strong className="font-medium text-foreground">
                  V3 — Product Listing Management
               </strong>
            </div>
         </div>
      </main>
   );
}
