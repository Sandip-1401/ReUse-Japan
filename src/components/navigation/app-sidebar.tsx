"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Popover } from "@base-ui/react/popover";
import { Tooltip } from "@base-ui/react/tooltip";
import {
   ArrowUpRight,
   ChevronDown,
   PanelLeftClose,
   PanelLeftOpen,
   X,
   type LucideIcon,
} from "lucide-react";

import {
   filterSidebarSections,
   isSidebarItemActive,
   isSidebarLinkActive,
   type SidebarNavItem,
   type SidebarSection,
} from "@/lib/navigation/sidebar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
   SidebarSlotModeProvider,
   useSidebar,
} from "@/components/navigation/sidebar-context";
import { SidebarIcon } from "@/components/navigation/sidebar-icon";

export type AppSidebarProps<TRole extends string = string> = {
   /** Navigation sections evaluated against activeRole. */
   sections: readonly SidebarSection<TRole>[];
   /** Active user role(s) used to filter sections, items, and nested children. */
   activeRole?: TRole | readonly TRole[] | null;
   /** Header content shown in expanded desktop mode and mobile drawer. */
   header?: ReactNode;
   /** Optional compact header shown when desktop sidebar is collapsed. */
   collapsedHeader?: ReactNode;
   /** Footer content shown in expanded desktop mode and mobile drawer. */
   footer?: ReactNode;
   /** Optional compact footer shown when desktop sidebar is collapsed. */
   collapsedFooter?: ReactNode;
   /** Optional custom icon map merged on top of built-in icons. */
   iconRegistry?: Record<string, LucideIcon>;
   /** Rendered when no navigation items remain after role filtering. */
   emptyState?: ReactNode;
   /** Accessible label for the navigation landmark. */
   ariaLabel?: string;
   /** Show desktop collapse/expand button inside the sidebar header (default true). */
   showCollapseToggle?: boolean;
   className?: string;
};

type NavContentProps<TRole extends string> = {
   sections: readonly SidebarSection<TRole>[];
   pathname: string;
   collapsed: boolean;
   iconRegistry?: Record<string, LucideIcon>;
   emptyState?: ReactNode;
   onNavigate?: () => void;
};

function NavBadge({ badge }: { badge?: string }) {
   if (!badge) return null;
   return (
      <span className="shrink-0 rounded-full border border-sidebar-border bg-sidebar-accent px-1.5 py-0.5 font-mono text-[10px] leading-none font-medium text-muted-foreground">
         {badge}
      </span>
   );
}

function CollapsedNavLeaf<TRole extends string>({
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
               className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-vermilion"
            />
         )}
         <SidebarIcon
            name={item.icon}
            iconRegistry={iconRegistry}
            className="size-[18px] shrink-0"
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

function CollapsedNavGroup<TRole extends string>({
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
                  className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-vermilion"
               />
            )}
            <SidebarIcon
               name={item.icon}
               iconRegistry={iconRegistry}
               className="size-[18px] shrink-0"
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

function ExpandedNavRow<TRole extends string>({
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
               className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-vermilion"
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

function SidebarNavContent<TRole extends string>({
   sections,
   pathname,
   collapsed,
   iconRegistry,
   emptyState,
   onNavigate,
}: NavContentProps<TRole>) {
   if (sections.length === 0) {
      return emptyState ? (
         <div className="px-3 py-4">{emptyState}</div>
      ) : null;
   }

   return (
      <Tooltip.Provider>
         <div className="space-y-4">
            {sections.map((section, sectionIndex) => (
               <div key={section.id} className="space-y-1">
                  {collapsed ? (
                     sectionIndex > 0 && <Separator className="mx-auto my-2 w-8" />
                  ) : (
                     section.title && (
                        <p className="px-2.5 pb-1 font-mono text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                           {section.title}
                        </p>
                     )
                  )}

                  <ul className="space-y-1">
                     {section.items.map((item) => {
                        const active = isSidebarItemActive(pathname, item);
                        const hasChildren = Boolean(
                           item.children && item.children.length > 0,
                        );

                        return (
                           <li key={item.id}>
                              {collapsed ? (
                                 hasChildren && !item.disabled ? (
                                    <CollapsedNavGroup
                                       item={item}
                                       pathname={pathname}
                                       active={active}
                                       iconRegistry={iconRegistry}
                                       onNavigate={onNavigate}
                                    />
                                 ) : (
                                    <CollapsedNavLeaf
                                       item={item}
                                       active={active}
                                       iconRegistry={iconRegistry}
                                       onNavigate={onNavigate}
                                    />
                                 )
                              ) : (
                                 <ExpandedNavRow
                                    item={item}
                                    pathname={pathname}
                                    iconRegistry={iconRegistry}
                                    onNavigate={onNavigate}
                                 />
                              )}
                           </li>
                        );
                     })}
                  </ul>
               </div>
            ))}
         </div>
      </Tooltip.Provider>
   );
}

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
   const { isCollapsed, toggleCollapsed, isMobileOpen, closeMobile } =
      useSidebar();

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
                  isCollapsed ? "w-[72px]" : "w-64",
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
