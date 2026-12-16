"use client";

import type { ReactNode } from "react";
import { Tooltip } from "@base-ui/react/tooltip";

import { cn } from "@/lib/utils";
import { useSidebarSlotCollapsed } from "@/components/navigation/sidebar-context";

type SidebarUserCardProps = {
   name: string;
   subtitle?: string;
   badge?: string;
   /** Optional action controls (e.g. ThemeToggle, SignOutButton) shown in expanded mode. */
   actions?: ReactNode;
   /** Optional compact action shown below avatar in collapsed mode. */
   collapsedActions?: ReactNode;
   className?: string;
};

function getInitials(name: string): string {
   const parts = name.trim().split(/\s+/).filter(Boolean);
   if (parts.length === 0) return "?";
   if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
   return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Reusable sidebar footer card that adapts automatically between expanded and collapsed states.
 */
export function SidebarUserCard({
   name,
   subtitle,
   badge,
   actions,
   collapsedActions,
   className,
}: SidebarUserCardProps) {
   const isCollapsed = useSidebarSlotCollapsed();
   const initials = getInitials(name);

   if (isCollapsed) {
      return (
         <div className={cn("flex flex-col items-center gap-2", className)}>
            <Tooltip.Provider>
               <Tooltip.Root>
                  <Tooltip.Trigger
                     delay={120}
                     aria-label={subtitle ? `${name} (${subtitle})` : name}
                     className="flex size-9 items-center justify-center rounded-lg border border-sidebar-border bg-sidebar-accent font-mono text-xs font-semibold text-sidebar-accent-foreground transition-colors hover:border-vermilion/50"
                  >
                     {initials}
                  </Tooltip.Trigger>
                  <Tooltip.Portal>
                     <Tooltip.Positioner
                        side="right"
                        sideOffset={10}
                        className="z-50"
                     >
                        <Tooltip.Popup className="rounded-lg border border-border bg-popover px-2.5 py-1.5 text-xs text-popover-foreground shadow-md">
                           <p className="font-medium">{name}</p>
                           {subtitle && (
                              <p className="font-mono text-[10px] text-muted-foreground">
                                 {subtitle}
                              </p>
                           )}
                        </Tooltip.Popup>
                     </Tooltip.Positioner>
                  </Tooltip.Portal>
               </Tooltip.Root>
            </Tooltip.Provider>

            {collapsedActions}
         </div>
      );
   }

   return (
      <div
         className={cn(
            "space-y-2.5 rounded-xl border border-sidebar-border bg-background/60 p-2.5",
            className,
         )}
      >
         <div className="flex items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-vermilion/35 bg-vermilion/10 font-mono text-xs font-semibold text-vermilion">
               {initials}
            </div>

            <div className="min-w-0 flex-1 leading-tight">
               <div className="flex items-center justify-between gap-1.5">
                  <p className="truncate text-xs font-semibold text-sidebar-foreground">
                     {name}
                  </p>
                  {badge && (
                     <span className="shrink-0 rounded-full border border-sidebar-border bg-sidebar-accent px-1.5 py-0.5 font-mono text-[9px] font-medium text-muted-foreground uppercase">
                        {badge}
                     </span>
                  )}
               </div>
               {subtitle && (
                  <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                     {subtitle}
                  </p>
               )}
            </div>
         </div>

         {actions && (
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
               {actions}
            </div>
         )}
      </div>
   );
}
