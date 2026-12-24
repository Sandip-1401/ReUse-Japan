"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";

export type PublicNavLink = {
   label: string;
   href: string;
};

type PublicNavbarProps = {
   links?: readonly PublicNavLink[];
   /** Authenticated user handle (when logged in). */
   username?: string | null;
   className?: string;
};

const DEFAULT_LINKS: readonly PublicNavLink[] = [
   { label: "Home", href: "/" },
   { label: "Browse", href: "/browse" },
];

/**
 * Reusable responsive top navigation bar for public-facing pages.
 */
export function PublicNavbar({
   links = DEFAULT_LINKS,
   username,
   className,
}: PublicNavbarProps) {
   const [mobileOpen, setMobileOpen] = useState(false);

   return (
      <header
         className={cn(
            "sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md",
            className,
         )}
      >
         <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <BrandLogo />

            {/* Desktop Navigation */}
            <nav
               aria-label="Public navigation"
               className="hidden items-center gap-6 md:flex"
            >
               {links.map((link) => (
                  <Link
                     key={link.href}
                     href={link.href}
                     className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                     {link.label}
                  </Link>
               ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-2.5 md:flex">
               <ThemeToggle />
               {username ? (
                  <Link
                     href={`/${username}`}
                     className={buttonVariants({ size: "sm", variant: "outline" })}
                  >
                     @{username}
                  </Link>
               ) : (
                  <>
                     <Link
                        href="/login"
                        className={buttonVariants({ size: "sm", variant: "ghost" })}
                     >
                        Sign in
                     </Link>
                     <Link
                        href="/register"
                        className={buttonVariants({ size: "sm" })}
                     >
                        Get started
                     </Link>
                  </>
               )}
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 md:hidden">
               <ThemeToggle />
               <Button
                  type="button"
                  size="icon-sm"
                  variant="outline"
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((prev) => !prev)}
               >
                  {mobileOpen ? (
                     <X className="h-4 w-4" />
                  ) : (
                     <Menu className="h-4 w-4" />
                  )}
               </Button>
            </div>
         </div>

         {/* Mobile Drawer */}
         {mobileOpen && (
            <div className="border-t border-border/80 bg-background px-4 py-4 md:hidden">
               <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-2"
               >
                  {links.map((link) => (
                     <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                     >
                        {link.label}
                     </Link>
                  ))}
               </nav>

               <div className="mt-4 flex flex-col gap-2 border-t border-border/80 pt-4">
                  {username ? (
                     <Link
                        href={`/${username}`}
                        onClick={() => setMobileOpen(false)}
                        className={buttonVariants({ size: "sm", variant: "outline" })}
                     >
                        Go to @{username}
                     </Link>
                  ) : (
                     <>
                        <Link
                           href="/login"
                           onClick={() => setMobileOpen(false)}
                           className={buttonVariants({ size: "sm", variant: "outline" })}
                        >
                           Sign in
                        </Link>
                        <Link
                           href="/register"
                           onClick={() => setMobileOpen(false)}
                           className={buttonVariants({ size: "sm" })}
                        >
                           Get started
                        </Link>
                     </>
                  )}
               </div>
            </div>
         )}
      </header>
   );
}
