"use client";

import { type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
   PanelLeftClose,
   PanelLeftOpen,
   X,
   type LucideIcon,
} from "lucide-react";

import {
   filterSidebarSections,
   type SidebarSection,
} from "@/lib/navigation/sidebar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
   SidebarSlotModeProvider,
   useSidebar,
} from "@/components/navigation/sidebar-context";
import { SidebarNavContent } from "@/components/navigation/app-sidebar/sidebar-nav-content";

export type AppSidebarProps<TRole extends string = string> = {
   sections: readonly SidebarSection<TRole>[];
   activeRole?: TRole | readonly TRole[] | null;
   header?: ReactNode;
   collapsedHeader?: ReactNode;
   footer?: ReactNode;
   collapsedFooter?: ReactNode;
   iconRegistry?: Record<string, LucideIcon>;
   emptyState?: ReactNode;
   ariaLabel?: string;
   showCollapseToggle?: boolean;
   className?: string;
};

/**
 * Role-aware, zero-hardcoding responsive sidebar with desktop collapse and mobile drawer modes.
 */
export function AppSidebar<TRole extends string = string>({
   sections,
   activeRole,
   header,
   collapsedHeader,
   footer,
   collapsedFooter,
   iconRegistry,
   emptyState,
   ariaLabel = "Primary navigation",
   showCollapseToggle = true,
   className,
}: AppSidebarProps<TRole>) {
   
   const pathname = usePathname();
   const { isCollapsed, toggleCollapsed, isMobileOpen, closeMobile } = useSidebar();

   const visibleSections = filterSidebarSections(sections, activeRole);

   return (
      <>
         {/* Desktop Collapsible Rail */}
         <SidebarSlotModeProvider collapsed={isCollapsed}>
            <aside
               aria-label={ariaLabel}
               data-collapsed={isCollapsed ? "true" : "false"}
               className={cn(
                  "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-out md:flex",
                  isCollapsed ? "w-18" : "w-64",
                  className,
               )}
            >
               {(header || collapsedHeader || showCollapseToggle) && (
                  <div
                     className={cn(
                        "flex h-16 shrink-0 items-center border-b border-sidebar-border px-3",
                        isCollapsed
                           ? "justify-center"
                           : "justify-between gap-2",
                     )}
                  >
                     {isCollapsed ? (
                        collapsedHeader ? (
                           <div className="flex items-center justify-center">
                              {collapsedHeader}
                           </div>
                        ) : showCollapseToggle ? (
                           <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={toggleCollapsed}
                              aria-label="Expand sidebar"
                              title="Expand sidebar (Ctrl+B)"
                              className="text-muted-foreground hover:text-sidebar-foreground"
                           >
                              <PanelLeftOpen className="size-4" />
                           </Button>
                        ) : null
                     ) : (
                        <>
                           {header && (
                              <div className="min-w-0 flex-1 overflow-hidden">
                                 {header}
                              </div>
                           )}
                           {showCollapseToggle && (
                              <Button
                                 type="button"
                                 variant="ghost"
                                 size="icon-sm"
                                 onClick={toggleCollapsed}
                                 aria-label="Collapse sidebar"
                                 title="Collapse sidebar (Ctrl+B)"
                                 className="shrink-0 text-muted-foreground hover:text-sidebar-foreground"
                              >
                                 <PanelLeftClose className="size-4" />
                              </Button>
                           )}
                        </>
                     )}
                  </div>
               )}

               <nav
                  aria-label={ariaLabel}
                  className="flex-1 overflow-x-hidden overflow-y-auto px-2.5 py-4"
               >
                  <SidebarNavContent
                     sections={visibleSections}
                     pathname={pathname}
                     collapsed={isCollapsed}
                     iconRegistry={iconRegistry}
                     emptyState={emptyState}
                  />
               </nav>

               {(footer || collapsedFooter) && (
                  <div
                     className={cn(
                        "shrink-0 border-t border-sidebar-border",
                        isCollapsed ? "p-2.5" : "p-3",
                     )}
                  >
                     {isCollapsed ? (collapsedFooter ?? footer) : footer}
                  </div>
               )}
            </aside>
         </SidebarSlotModeProvider>

         {/* Mobile Slide-Over Drawer Backdrop */}
         <div
            aria-hidden="true"
            onClick={closeMobile}
            className={cn(
               "fixed inset-0 z-40 bg-black/50 backdrop-blur-xs transition-opacity duration-200 md:hidden",
               isMobileOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0",
            )}
         />

         {/* Mobile Slide-Over Drawer */}
         <SidebarSlotModeProvider collapsed={false}>
            <aside
               role="dialog"
               aria-modal="true"
               aria-label={ariaLabel}
               aria-hidden={!isMobileOpen}
               inert={!isMobileOpen || undefined}
               className={cn(
                  "fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl transition-transform duration-200 ease-out md:hidden",
                  isMobileOpen ? "translate-x-0" : "-translate-x-full",
               )}
            >
               <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-sidebar-border px-4">
                  {header ? (
                     <div className="min-w-0 flex-1 overflow-hidden">
                        {header}
                     </div>
                  ) : (
                     <span className="text-sm font-semibold">Navigation</span>
                  )}
                  <Button
                     type="button"
                     variant="ghost"
                     size="icon-sm"
                     onClick={closeMobile}
                     aria-label="Close navigation menu"
                     className="shrink-0 text-muted-foreground hover:text-sidebar-foreground"
                  >
                     <X className="size-4" />
                  </Button>
               </div>

               <nav
                  aria-label={ariaLabel}
                  className="flex-1 overflow-x-hidden overflow-y-auto px-3 py-4"
               >
                  <SidebarNavContent
                     sections={visibleSections}
                     pathname={pathname}
                     collapsed={false}
                     iconRegistry={iconRegistry}
                     emptyState={emptyState}
                     onNavigate={closeMobile}
                  />
               </nav>

               {footer && (
                  <div className="shrink-0 border-t border-sidebar-border p-3">
                     {footer}
                  </div>
               )}
            </aside>
         </SidebarSlotModeProvider>
      </>
   );
}
