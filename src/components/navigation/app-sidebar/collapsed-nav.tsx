"use client";

import Link from "next/link";
import { Popover } from "@base-ui/react/popover";
import { Tooltip } from "@base-ui/react/tooltip";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

import {
   isSidebarLinkActive,
   type SidebarNavItem,
} from "@/lib/navigation/sidebar";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { SidebarIcon } from "@/components/navigation/sidebar-icon";

export function NavBadge({ badge }: { badge?: string }) {
   if (!badge) return null;
   return (
      <span className="shrink-0 rounded-full border border-sidebar-border bg-sidebar-accent px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium text-muted-foreground">
         {badge}
      </span>
   );
}

export function CollapsedNavLeaf<TRole extends string>({
   item,
   active,
   iconRegistry,
   onNavigate,
}: {
   item: SidebarNavItem<TRole>;
   active: boolean;
   iconRegistry?: Record<string, LucideIcon>;
   onNavigate?: () => void;
}) {
   const baseClasses = cn(
      "relative mx-auto flex size-10 items-center justify-center rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
      active
         ? "bg-vermilion/12 text-vermilion"
         : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
      item.disabled && "cursor-not-allowed opacity-50 hover:bg-transparent",
   );

   const triggerContent = (
      <>
         {active && (
            <span
               aria-hidden="true"
               className="absolute left-0 top-2 bottom-2 w-0.75 rounded-full bg-vermilion"
            />
         )}
         <SidebarIcon
            name={item.icon}
            iconRegistry={iconRegistry}
            className="size-4.5 shrink-0"
         />
      </>
   );

   const triggerElement = item.disabled ? (
      <span aria-disabled="true" className={baseClasses}>
         {triggerContent}
      </span>
   ) : item.external ? (
      <a
         href={item.href}
         target="_blank"
         rel="noopener noreferrer"
         aria-label={item.label}
         onClick={onNavigate}
         className={baseClasses}
      >
         {triggerContent}
      </a>
   ) : (
      <Link
         href={item.href}
         aria-label={item.label}
         aria-current={active ? "page" : undefined}
         onClick={onNavigate}
         className={baseClasses}
      >
         {triggerContent}
      </Link>
   );

   return (
      <Tooltip.Root>
         <Tooltip.Trigger
            delay={120}
            render={triggerElement}
            aria-label={item.label}
         />
         <Tooltip.Portal>
            <Tooltip.Positioner side="right" sideOffset={10} className="z-50">
               <Tooltip.Popup className="flex items-center gap-2 rounded-lg border border-border bg-popover px-2.5 py-1.5 text-xs font-medium text-popover-foreground shadow-md origin-(--transform-origin) transition-[transform,opacity] duration-100 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0">
                  <span>{item.label}</span>
                  <NavBadge badge={item.badge} />
               </Tooltip.Popup>
            </Tooltip.Positioner>
         </Tooltip.Portal>
      </Tooltip.Root>
   );
}

export function CollapsedNavGroup<TRole extends string>({
   item,
   pathname,
   active,
   iconRegistry,
   onNavigate,
}: {
   item: SidebarNavItem<TRole>;
   pathname: string;
   active: boolean;
   iconRegistry?: Record<string, LucideIcon>;
   onNavigate?: () => void;
}) {
   const children = item.children ?? [];

   return (
      <Popover.Root>
         <Popover.Trigger
            aria-label={item.label}
            title={item.label}
            className={cn(
               "relative mx-auto flex size-10 items-center justify-center rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
               active
                  ? "bg-vermilion/12 text-vermilion"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
         >
            {active && (
               <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 bottom-2 w-0.75 rounded-full bg-vermilion"
               />
            )}
            <SidebarIcon
               name={item.icon}
               iconRegistry={iconRegistry}
               className="size-4.5 shrink-0"
            />
         </Popover.Trigger>
         <Popover.Portal>
            <Popover.Positioner side="right" sideOffset={10} className="z-50">
               <Popover.Popup className="min-w-48 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg outline-none origin-(--transform-origin) transition-[transform,opacity] duration-120 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0">
                  <div className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                     <span className="text-xs font-semibold text-foreground">
                        {item.label}
                     </span>
                     <NavBadge badge={item.badge} />
                  </div>
                  <Separator className="my-1" />
                  <div className="space-y-0.5">
                     {item.href && item.href !== "#" && !item.disabled && (
                        <Link
                           href={item.href}
                           onClick={onNavigate}
                           className={cn(
                              "flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors",
                              isSidebarLinkActive(
                                 pathname,
                                 item.href,
                                 item.exact,
                              )
                                 ? "bg-vermilion/12 font-medium text-vermilion"
                                 : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                           )}
                        >
                           <span>Overview</span>
                        </Link>
                     )}
                     {children.map((child) => {
                        const childActive = isSidebarLinkActive(
                           pathname,
                           child.href,
                           child.exact,
                        );
                        if (child.disabled) {
                           return (
                              <span
                                 key={child.id}
                                 aria-disabled="true"
                                 className="flex cursor-not-allowed items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground opacity-55"
                              >
                                 <span className="truncate">{child.label}</span>
                                 <NavBadge badge={child.badge} />
                              </span>
                           );
                        }
                        if (child.external) {
                           return (
                              <a
                                 key={child.id}
                                 href={child.href}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 onClick={onNavigate}
                                 className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                              >
                                 <span className="truncate">{child.label}</span>
                                 <ArrowUpRight className="size-3 shrink-0" />
                              </a>
                           );
                        }
                        return (
                           <Link
                              key={child.id}
                              href={child.href}
                              aria-current={childActive ? "page" : undefined}
                              onClick={onNavigate}
                              className={cn(
                                 "flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors",
                                 childActive
                                    ? "bg-vermilion/12 font-medium text-vermilion"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                              )}
                           >
                              <span className="truncate">{child.label}</span>
                              <NavBadge badge={child.badge} />
                           </Link>
                        );
                     })}
                  </div>
               </Popover.Popup>
            </Popover.Positioner>
         </Popover.Portal>
      </Popover.Root>
   );
}
