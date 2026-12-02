import type { ReactNode } from "react";

type AuthCardShellProps = {
   eyebrow: string;
   title: string;
   description: string;
   children: ReactNode;
};

/**
 * Minimalist Japanese-framed editorial form container with Noren top divider
 * and subtle Shoji corner marks.
 */
export function AuthCardShell({
   eyebrow,
   title,
   description,
   children,
}: AuthCardShellProps) {
   return (
      <div className="relative space-y-6">
         {/* Noren (暖簾) 3-panel entrance curtain divider */}
         <div aria-hidden="true" className="grid grid-cols-3 gap-1.5">
            <span className="h-0.5 rounded-full bg-border" />
            <span className="h-0.5 rounded-full bg-vermilion/75" />
            <span className="h-0.5 rounded-full bg-border" />
         </div>

         <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
               <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
               <span>{eyebrow}</span>
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
               {title}
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground">
               {description}
            </p>
         </div>

         {children}
      </div>
   );
}
