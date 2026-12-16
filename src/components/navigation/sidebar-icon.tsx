"use client";

import {
   CircleDot,
   Globe,
   Heart,
   Home,
   LayoutDashboard,
   MessageSquare,
   Package,
   PlusCircle,
   Receipt,
   Settings,
   Shield,
   ShoppingBag,
   Tag,
   User,
   Users,
   type LucideIcon,
} from "lucide-react";

import type { SidebarIconKey } from "@/lib/navigation/sidebar";

export const BUILT_IN_SIDEBAR_ICONS: Record<string, LucideIcon> = {
   home: Home,
   globe: Globe,
   package: Package,
   "plus-circle": PlusCircle,
   "shopping-bag": ShoppingBag,
   receipt: Receipt,
   heart: Heart,
   "message-square": MessageSquare,
   shield: Shield,
   users: Users,
   settings: Settings,
   user: User,
   "layout-dashboard": LayoutDashboard,
   tag: Tag,
};

type SidebarIconProps = {
   name: SidebarIconKey;
   iconRegistry?: Record<string, LucideIcon>;
   className?: string;
};

/**
 * Resolves a serializable icon key to a Lucide icon, supporting optional custom icon registries.
 */
export function SidebarIcon({
   name,
   iconRegistry,
   className,
}: SidebarIconProps) {
   const IconComponent =
      iconRegistry?.[name] ?? BUILT_IN_SIDEBAR_ICONS[name] ?? CircleDot;

   return <IconComponent aria-hidden="true" className={className} />;
}
