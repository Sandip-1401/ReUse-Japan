"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import { type LucideIcon } from "lucide-react";

import {
   isSidebarItemActive,
   type SidebarSection,
} from "@/lib/navigation/sidebar";
import { Separator } from "@/components/ui/separator";
import {
   CollapsedNavGroup,
   CollapsedNavLeaf,
} from "@/components/navigation/app-sidebar/collapsed-nav";
import { ExpandedNavRow } from "@/components/navigation/app-sidebar/expanded-nav";

export type SidebarNavContentProps<TRole extends string> = {
   sections: readonly SidebarSection<TRole>[];
   pathname: string;
   collapsed: boolean;
   iconRegistry?: Record<string, LucideIcon>;
   emptyState?: React.ReactNode;
   onNavigate?: () => void;
};

export function SidebarNavContent<TRole extends string>({
   sections,
   pathname,
   collapsed,
   iconRegistry,
   emptyState,
   onNavigate,
}: SidebarNavContentProps<TRole>) {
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
