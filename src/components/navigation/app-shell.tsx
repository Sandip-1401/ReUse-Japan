"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import type { SidebarSection } from "@/lib/navigation/sidebar";
import { cn } from "@/lib/utils";
import { AppSidebar } from "@/components/navigation/app-sidebar";
import { SidebarProvider } from "@/components/navigation/sidebar-context";
import { SidebarTrigger } from "@/components/navigation/sidebar-trigger";

export type AppShellProps<TRole extends string = string> = {
   children: ReactNode;
   sections: readonly SidebarSection<TRole>[];
   activeRole?: TRole | readonly TRole[] | null;
   /** Sidebar slot components / elements. */
   sidebarHeader?: ReactNode;
   collapsedSidebarHeader?: ReactNode;
   sidebarFooter?: ReactNode;
   collapsedSidebarFooter?: ReactNode;
   /** Optional custom icon registry passed to AppSidebar. */
   iconRegistry?: Record<string, LucideIcon>;
   emptyState?: ReactNode;
   showCollapseToggle?: boolean;
   sidebarAriaLabel?: string;
   sidebarClassName?: string;
   /** Top sticky header bar slots. */
   topBarLeft?: ReactNode;
   topBarRight?: ReactNode;
   showTopBarTrigger?: boolean;
   topBarClassName?: string;
   /** Optional decorative backdrop rendered behind main content. */
   backdrop?: ReactNode;
   /** Persistence & behavior settings for SidebarProvider. */
   defaultCollapsed?: boolean;
   storageKey?: string | null;
   keyboardShortcut?: string | false;
   className?: string;
   mainClassName?: string;
};

/**
 * Reusable, zero-hardcoding responsive application shell pairing AppSidebar,
 * a sticky top bar, and a scrollable main content canvas.
 */
export function AppShell<TRole extends string = string>({
   children,
   sections,
   activeRole,
   sidebarHeader,
   collapsedSidebarHeader,
   sidebarFooter,
   collapsedSidebarFooter,
   iconRegistry,
   emptyState,
   showCollapseToggle = true,
   sidebarAriaLabel,
   sidebarClassName,
   topBarLeft,
   topBarRight,
   showTopBarTrigger = true,
   topBarClassName,
   backdrop,
   defaultCollapsed,
   storageKey,
   keyboardShortcut,
   className,
   mainClassName,
}: AppShellProps<TRole>) {
   const showTopBar = Boolean(showTopBarTrigger || topBarLeft || topBarRight);

   return (
      <SidebarProvider
         defaultCollapsed={defaultCollapsed}
         storageKey={storageKey}
         keyboardShortcut={keyboardShortcut}
      >
         <div
            className={cn(
               "flex min-h-screen w-full bg-background text-foreground",
               className,
            )}
         >
            <AppSidebar
               sections={sections}
               activeRole={activeRole}
               header={sidebarHeader}
               collapsedHeader={collapsedSidebarHeader}
               footer={sidebarFooter}
               collapsedFooter={collapsedSidebarFooter}
               iconRegistry={iconRegistry}
               emptyState={emptyState}
               ariaLabel={sidebarAriaLabel}
               showCollapseToggle={showCollapseToggle}
               className={sidebarClassName}
            />

            <div className="relative flex min-w-0 flex-1 flex-col overflow-x-clip">
               {backdrop}

               {showTopBar && (
                  <header
                     className={cn(
                        "sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-background/80 px-4 backdrop-blur-md sm:px-6",
                        topBarClassName,
                     )}
                  >
                     <div className="flex min-w-0 items-center gap-3">
                        {showTopBarTrigger && <SidebarTrigger />}
                        {topBarLeft && (
                           <div className="min-w-0 truncate">{topBarLeft}</div>
                        )}
                     </div>

                     {topBarRight && (
                        <div className="flex shrink-0 items-center gap-2.5">
                           {topBarRight}
                        </div>
                     )}
                  </header>
               )}

               <main
                  className={cn(
                     "relative flex flex-1 flex-col",
                     mainClassName,
                  )}
               >
                  {children}
               </main>
            </div>
         </div>
      </SidebarProvider>
   );
}
