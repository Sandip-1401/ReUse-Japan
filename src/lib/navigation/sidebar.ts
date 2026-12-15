/**
 * Built-in serializable icon identifiers mapped inside client navigation components.
 * Using string keys allows both Server and Client Components to pass nav configs safely.
 * Custom icon keys are also supported via `(string & {})` when paired with an `iconRegistry`.
 */
export type BuiltInSidebarIconKey =
   | "home"
   | "globe"
   | "package"
   | "plus-circle"
   | "shopping-bag"
   | "receipt"
   | "heart"
   | "message-square"
   | "shield"
   | "users"
   | "settings"
   | "user"
   | "layout-dashboard"
   | "tag";

export type SidebarIconKey = BuiltInSidebarIconKey | (string & {});

export type SidebarNavItem<TRole extends string = string> = {
   id: string;
   label: string;
   subLabel?: string;
   href: string;
   icon: SidebarIconKey;
   /** If omitted or empty, visible to every role. */
   roles?: readonly TRole[];
   /** Match exact pathname only (defaults to false for nested route matching). */
   exact?: boolean;
   external?: boolean;
   badge?: string;
   disabled?: boolean;
   /** Optional nested links for expandable sub-navigation. */
   children?: readonly Omit<SidebarNavItem<TRole>, "children">[];
};

export type SidebarSection<TRole extends string = string> = {
   id: string;
   title?: string;
   /** If omitted or empty, section visibility is determined by its visible items. */
   roles?: readonly TRole[];
   items: readonly SidebarNavItem<TRole>[];
};

function hasRoleAccess<TRole extends string>(
   allowedRoles: readonly TRole[] | undefined,
   currentRoles: readonly TRole[],
): boolean {
   if (!allowedRoles || allowedRoles.length === 0) {
      return true;
   }
   return allowedRoles.some((role) => currentRoles.includes(role));
}

function filterNavItem<TRole extends string>(
   item: SidebarNavItem<TRole>,
   currentRoles: readonly TRole[],
): SidebarNavItem<TRole> | null {
   if (!hasRoleAccess(item.roles, currentRoles)) {
      return null;
   }

   if (!item.children || item.children.length === 0) {
      return item;
   }

   const visibleChildren = item.children.filter((child) =>
      hasRoleAccess(child.roles, currentRoles),
   );

   return {
      ...item,
      children: visibleChildren,
   };
}

/**
 * Filters sidebar sections, items, and nested children against one or more active roles.
 * Accepts any role string(s) without hardcoding specific role names.
 */
export function filterSidebarSections<TRole extends string>(
   sections: readonly SidebarSection<TRole>[],
   activeRole: TRole | readonly TRole[] | null | undefined,
): SidebarSection<TRole>[] {
   const currentRoles: readonly TRole[] = Array.isArray(activeRole)
      ? activeRole
      : activeRole
        ? [activeRole]
        : [];

   return sections.flatMap((section) => {
      if (!hasRoleAccess(section.roles, currentRoles)) {
         return [];
      }

      const visibleItems = section.items
         .map((item) => filterNavItem(item, currentRoles))
         .filter((item): item is SidebarNavItem<TRole> => item !== null);

      if (visibleItems.length === 0) {
         return [];
      }

      return [{ ...section, items: visibleItems }];
   });
}

/**
 * Resolves whether a sidebar link matches the current pathname.
 */
export function isSidebarLinkActive(
   pathname: string,
   href: string,
   exact = false,
): boolean {
   if (!href || href === "#") {
      return false;
   }
   if (exact || href === "/") {
      return pathname === href;
   }
   return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Checks whether a nav item itself or any of its nested children matches the pathname.
 */
export function isSidebarItemActive<TRole extends string>(
   pathname: string,
   item: Pick<SidebarNavItem<TRole>, "href" | "exact" | "children">,
): boolean {
   if (isSidebarLinkActive(pathname, item.href, item.exact)) {
      return true;
   }
   return Boolean(
      item.children?.some((child) =>
         isSidebarLinkActive(pathname, child.href, child.exact),
      ),
   );
}
