import Link from "next/link";

import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/brand-logo";

export type FooterLink = {
   label: string;
   href: string;
};

type FooterProps = {
   links?: readonly FooterLink[];
   className?: string;
};

const DEFAULT_FOOTER_LINKS: readonly FooterLink[] = [
   { label: "Home", href: "/" },
   { label: "Browse", href: "/browse" },
   { label: "Sign in", href: "/login" },
   { label: "Register", href: "/register" },
];

/**
 * Shared footer for public-facing ReUse Japan pages.
 */
export function Footer({
   links = DEFAULT_FOOTER_LINKS,
   className,
}: FooterProps) {
   return (
      <footer
         className={cn(
            "border-t border-border/80 bg-background/80 backdrop-blur-md",
            className,
         )}
      >
         <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="space-y-1.5">
               <BrandLogo />
               <p className="text-xs text-muted-foreground">
                  C2C Second-Hand Marketplace • ¥ JPY • Shipping &amp; Local Pickup
               </p>
            </div>

            <nav
               aria-label="Footer navigation"
               className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
               {links.map((link) => (
                  <Link
                     key={link.href}
                     href={link.href}
                     className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                     {link.label}
                  </Link>
               ))}
            </nav>
         </div>
      </footer>
   );
}
