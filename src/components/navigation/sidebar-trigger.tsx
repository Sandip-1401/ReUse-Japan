"use client";

import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/navigation/sidebar-context";

type SidebarTriggerProps = {
   /**
    * "auto" toggles mobile drawer on small screens and collapses/expands on desktop.
    * "mobile" or "desktop" locks the trigger to one mode.
    */
   mode?: "auto" | "mobile" | "desktop";
   className?: string;
   label?: string;
};

/**
 * Accessible toggle button for collapsing the desktop sidebar or opening the mobile drawer.
 */
export function SidebarTrigger({
   mode = "auto",
   className,
   label,
}: SidebarTriggerProps) {
   const {
      isCollapsed,
      isMobile,
      isMobileOpen,
      toggleCollapsed,
      toggleMobileOpen,
      toggleSidebar,
   } = useSidebar();

   const effectiveMobile = mode === "mobile" || (mode === "auto" && isMobile);

   function handleClick() {
      if (mode === "mobile") {
         toggleMobileOpen();
      } else if (mode === "desktop") {
         toggleCollapsed();
      } else {
         toggleSidebar();
      }
   }

   const computedLabel =
      label ??
      (effectiveMobile
         ? isMobileOpen
            ? "Close navigation menu"
            : "Open navigation menu"
         : isCollapsed
           ? "Expand sidebar"
           : "Collapse sidebar");

   return (
      <Button
         type="button"
         variant="outline"
         size="icon"
         onClick={handleClick}
         aria-label={computedLabel}
         aria-expanded={effectiveMobile ? isMobileOpen : !isCollapsed}
         title={computedLabel}
         className={cn(
            "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
            className,
         )}
      >
         {effectiveMobile ? (
            <Menu className="size-4" />
         ) : isCollapsed ? (
            <PanelLeftOpen className="size-4" />
         ) : (
            <PanelLeftClose className="size-4" />
         )}
      </Button>
   );
}
