import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandWordmarkProps = {
   className?: string;
};

/**
 * Two-tone "ReUse Japan" logotype: foreground ink/white for "ReUse"
 * and signature project vermilion-orange for "Japan".
 */
export function BrandWordmark({ className }: BrandWordmarkProps) {
   return (
      <span className={cn("font-semibold tracking-tight text-foreground", className)}>
         ReUse <span className="text-vermilion">Japan</span>
      </span>
   );
}

type BrandLogoProps = {
   size?: "sm" | "md";
   showWordmark?: boolean;
   className?: string;
};

/**
 * Shared brand lockup pairing the Japanese "再" hanko seal with the
 * two-tone ReUse Japan wordmark and katakana subtitle.
 */
export function BrandLogo({
   size = "sm",
   showWordmark = true,
   className,
}: BrandLogoProps) {
   const isMd = size === "md";

   return (
      <Link
         href="/"
         aria-label={showWordmark ? undefined : "ReUse Japan Home"}
         className={cn(
            "group inline-flex items-center transition-opacity hover:opacity-85",
            showWordmark ? (isMd ? "gap-3" : "gap-2.5 sm:gap-3") : "",
            className,
         )}
      >
         <span
            aria-hidden="true"
            className={cn(
               "flex shrink-0 items-center justify-center rounded-sm border-2 border-vermilion/80 bg-vermilion/10 font-serif text-xs font-bold text-vermilion transition-transform duration-200 group-hover:-rotate-3",
               isMd ? "h-9 w-9 tracking-tighter" : "h-8 w-8",
            )}
         >
            再
         </span>
         {showWordmark && (
            <span className="flex flex-col leading-none">
               <BrandWordmark className="text-sm" />
               <span
                  className={cn(
                     "font-mono text-muted-foreground",
                     isMd
                        ? "mt-1 text-[10px] tracking-[0.18em]"
                        : "mt-0.5 text-[10px] tracking-[0.16em]",
                  )}
               >
                  リユース・ジャパン
               </span>
            </span>
         )}
      </Link>
   );
}
