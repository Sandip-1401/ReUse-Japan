import { cn } from "cn";

type AsanohaBackdropProps = {
   patternId: string;
   className?: string;
};

/**
 * Subtle traditional Japanese Asanoha (hemp-leaf) geometric SVG backdrop.
 */
export function AsanohaBackdrop({ patternId, className }: AsanohaBackdropProps) {
   return (
      <svg
         aria-hidden="true"
         className={cn(
            "pointer-events-none absolute inset-0 h-full w-full text-foreground/[0.085] dark:text-foreground/[0.07]",
            className
         )}
      >
         <defs>
            <pattern
               id={patternId}
               width="60"
               height="52"
               patternUnits="userSpaceOnUse"
            >
               <path
                  d="M30 0 L60 26 L30 52 L0 26 Z M30 0 L30 52 M0 26 L60 26 M15 13 L45 39 M45 13 L15 39"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
               />
            </pattern>
         </defs>
         <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
   );
}
