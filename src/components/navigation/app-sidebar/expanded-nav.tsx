"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, type LucideIcon } from "lucide-react";

import {
   isSidebarItemActive,
   isSidebarLinkActive,
   type SidebarNavItem,
} from "@/lib/navigation/sidebar";
import { cn } from "@/lib/utils";
import { SidebarIcon } from "@/components/navigation/sidebar-icon";
import { NavBadge } from "@/components/navigation/app-sidebar/collapsed-nav";

export function ExpandedNavRow<TRole extends string>({
   item,
   pathname,
   iconRegistry,
   onNavigate,
}: {
   item: SidebarNavItem<TRole>;
   pathname: string;
   iconRegistry?: Record<string, LucideIcon>;
   onNavigate?: () => void;
}) {
   const children = item.children ?? [];
   const hasChildren = children.length > 0;
   const selfActive = isSidebarLinkActive(pathname, item.href, item.exact);
   const branchActive = isSidebarItemActive(pathname, item);
   const [isOpen, setIsOpen] = useState(branchActive);

   const rowClasses = cn(
      "group relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
      selfActive
         ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
         : branchActive
           ? "font-medium text-sidebar-foreground"
           : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground",
      item.disabled &&
         "cursor-not-allowed opacity-55 hover:bg-transparent hover:text-muted-foreground",
   );

   const innerContent = (
      <>
         {selfActive && (
            <span
               aria-hidden="true"
               className="absolute left-0 top-2 bottom-2 w-0.75 rounded-full bg-vermilion"
            />
         )}
         <SidebarIcon
            name={item.icon}
            iconRegistry={iconRegistry}
            className={cn(
               "size-4 shrink-0 transition-colors",
               selfActive || branchActive
                  ? "text-vermilion"
                  : "text-muted-foreground group-hover:text-sidebar-accent-foreground",
            )}
         />
         <span className="flex min-w-0 flex-1 flex-col text-left leading-tight">
            <span className="truncate">{item.label}</span>
            {item.subLabel && (
               <span className="truncate font-mono text-[10px] text-muted-foreground">
                  {item.subLabel}
               </span>
            )}
         </span>
         <NavBadge badge={item.badge} />
         {item.external && !item.disabled && (
            <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
         )}
      </>
   );

   if (!hasChildren) {
      if (item.disabled) {
         return (
            <div aria-disabled="true" className={rowClasses}>
               {innerContent}
            </div>
         );
      }
      if (item.external) {
         return (
            <a
               href={item.href}
               target="_blank"
               rel="noopener noreferrer"
               onClick={onNavigate}
               className={rowClasses}
            >
               {innerContent}
            </a>
         );
      }
      return (
         <Link
            href={item.href}
            aria-current={selfActive ? "page" : undefined}
            onClick={onNavigate}
            className={rowClasses}
         >
            {innerContent}
         </Link>
      );
   }

   const hasNavigableParentHref =
      Boolean(item.href) && item.href !== "#" && !item.disabled;

   return (
      <div className="space-y-1">
         <div className="flex items-center gap-1">
            {hasNavigableParentHref ? (
               <Link
                  href={item.href}
                  aria-current={selfActive ? "page" : undefined}
                  onClick={onNavigate}
                  className={cn(rowClasses, "flex-1")}
               >
                  {innerContent}
               </Link>
            ) : (
               <button
                  type="button"
                  disabled={item.disabled}
                  aria-expanded={isOpen}
                  onClick={() => setIsOpen((prev) => !prev)}
                  className={cn(rowClasses, "flex-1")}
               >
                  {innerContent}
                  <ChevronDown
                     aria-hidden="true"
                     className={cn(
                        "size-4 shrink-0 text-muted-foreground transition-transform duration-150",
                        isOpen && "rotate-180",
                     )}
                  />
               </button>
            )}

            {hasNavigableParentHref && (
               <button
                  type="button"
                  aria-label={`Toggle ${item.label} submenu`}
                  aria-expanded={isOpen}
                  onClick={() => setIsOpen((prev) => !prev)}
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none"
               >
                  <ChevronDown
                     aria-hidden="true"
                     className={cn(
                        "size-4 transition-transform duration-150",
                        isOpen && "rotate-180",
                     )}
                  />
               </button>
            )}
         </div>

         {isOpen && (
            <ul className="ml-4 space-y-0.5 border-l border-sidebar-border pl-2.5">
               {children.map((child) => {
                  const childActive = isSidebarLinkActive(
                     pathname,
                     child.href,
                     child.exact,
                  );

                  return (
                     <li key={child.id}>
                        {child.disabled ? (
                           <span
                              aria-disabled="true"
                              className="flex cursor-not-allowed items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground opacity-55"
                           >
                              <span className="flex min-w-0 items-center gap-2">
                                 <SidebarIcon
                                    name={child.icon}
                                    iconRegistry={iconRegistry}
                                    className="size-3.5 shrink-0"
                                 />
                                 <span className="truncate">{child.label}</span>
                              </span>
                              <NavBadge badge={child.badge} />
                           </span>
                        ) : child.external ? (
                           <a
                              href={child.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={onNavigate}
                              className="flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground"
                           >
                              <span className="flex min-w-0 items-center gap-2">
                                 <SidebarIcon
                                    name={child.icon}
                                    iconRegistry={iconRegistry}
                                    className="size-3.5 shrink-0"
                                 />
                                 <span className="truncate">{child.label}</span>
                              </span>
                              <ArrowUpRight className="size-3 shrink-0" />
                           </a>
                        ) : (
                           <Link
                              href={child.href}
                              aria-current={childActive ? "page" : undefined}
                              onClick={onNavigate}
                              className={cn(
                                 "flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors",
                                 childActive
                                    ? "bg-sidebar-accent font-medium text-vermilion"
                                    : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground",
                              )}
                           >
                              <span className="flex min-w-0 items-center gap-2">
                                 <SidebarIcon
                                    name={child.icon}
                                    iconRegistry={iconRegistry}
                                    className="size-3.5 shrink-0"
                                 />
                                 <span className="truncate">{child.label}</span>
                              </span>
                              <NavBadge badge={child.badge} />
                           </Link>
                        )}
                     </li>
                  );
               })}
            </ul>
         )}
      </div>
   );
}
