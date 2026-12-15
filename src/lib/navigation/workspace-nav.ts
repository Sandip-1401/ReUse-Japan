import type { SidebarSection } from "@/lib/navigation/sidebar";

export type WorkspaceNavigationOptions<TRole extends string = string> = {
   username: string;
   /** Optional extra sections merged into the workspace navigation config. */
   extraSections?: readonly SidebarSection<TRole>[];
};

/**
 * Composes workspace navigation sections from runtime parameters and optional extensions.
 */
export function createWorkspaceNavigation<TRole extends string = string>({
   username,
   extraSections = [],
}: WorkspaceNavigationOptions<TRole>): SidebarSection<TRole>[] {
   const baseSections: SidebarSection<TRole>[] = [
      {
         id: "workspace",
         title: "Workspace",
         items: [
            {
               id: "personal-home",
               label: "Personal Home",
               subLabel: `@${username}`,
               href: `/${username}`,
               icon: "home",
               exact: true,
            },
            {
               id: "public-landing",
               label: "Marketplace Home",
               subLabel: "Public landing",
               href: "/",
               icon: "globe",
               exact: true,
            },
         ],
      },
   ];

   return [...baseSections, ...extraSections];
}
