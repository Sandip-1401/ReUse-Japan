"use client";

import {
   createContext,
   useCallback,
   useContext,
   useEffect,
   useMemo,
   useState,
   useSyncExternalStore,
   type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

export type SidebarContextValue = {
   /** Desktop collapsed state (ignored inside mobile slide-over drawer). */
   isCollapsed: boolean;
   setCollapsed: (value: boolean | ((prev: boolean) => boolean)) => void;
   toggleCollapsed: () => void;
   /** Mobile slide-over drawer open state. */
   isMobileOpen: boolean;
   setMobileOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
   toggleMobileOpen: () => void;
   closeMobile: () => void;
   /** True when viewport is below the desktop breakpoint. */
   isMobile: boolean;
   /** Context-aware toggle: opens/closes drawer on mobile, collapses/expands on desktop. */
   toggleSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);
const SidebarSlotCollapsedContext = createContext<boolean>(false);

type SidebarProviderProps = {
   children: ReactNode;
   /** Initial desktop collapsed state before persisted value loads. */
   defaultCollapsed?: boolean;
   /** LocalStorage key for persisting desktop collapse state, or null to disable persistence. */
   storageKey?: string | null;
   /** Key used with Ctrl/Cmd to toggle sidebar (defaults to "b"; set false to disable). */
   keyboardShortcut?: string | false;
   /** Viewport max-width (px) treated as mobile drawer mode (defaults to 767, matching Tailwind md). */
   mobileMaxWidthPx?: number;
};

const collapsedListeners = new Set<() => void>();

function notifyCollapsedListeners() {
   for (const listener of collapsedListeners) {
      listener();
   }
}

function subscribeCollapsedStore(listener: () => void) {
   collapsedListeners.add(listener);
   const handleStorage = (event: StorageEvent) => {
      if (event.storageArea === window.localStorage) {
         listener();
      }
   };
   window.addEventListener("storage", handleStorage);
   return () => {
      collapsedListeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
   };
}

function readStoredCollapse(key: string | null, fallback: boolean): boolean {
   if (!key || typeof window === "undefined") {
      return fallback;
   }
   try {
      const raw = window.localStorage.getItem(key);
      if (raw === "true") return true;
      if (raw === "false") return false;
      return fallback;
   } catch {
      return fallback;
   }
}

function writeStoredCollapse(key: string | null, value: boolean) {
   if (!key || typeof window === "undefined") {
      return;
   }
   try {
      window.localStorage.setItem(key, String(value));
   } catch {
      // Ignore storage quota or private-mode access errors.
   }
}

function useMediaQueryMatch(query: string): boolean {
   const subscribe = useCallback(
      (onStoreChange: () => void) => {
         if (typeof window === "undefined") {
            return () => {};
         }
         const mediaQuery = window.matchMedia(query);
         mediaQuery.addEventListener("change", onStoreChange);
         return () => mediaQuery.removeEventListener("change", onStoreChange);
      },
      [query],
   );

   const getSnapshot = useCallback(() => {
      if (typeof window === "undefined") {
         return false;
      }
      return window.matchMedia(query).matches;
   }, [query]);

   return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/**
 * Provides responsive desktop collapse and mobile drawer state for AppSidebar and triggers.
 */
export function SidebarProvider({
   children,
   defaultCollapsed = false,
   storageKey = "reuse-sidebar-collapsed",
   keyboardShortcut = "b",
   mobileMaxWidthPx = 767,
}: SidebarProviderProps) {
   const pathname = usePathname();
   const isMobile = useMediaQueryMatch(`(max-width: ${mobileMaxWidthPx}px)`);

   const [unpersistedCollapsed, setUnpersistedCollapsed] =
      useState(defaultCollapsed);

   const persistedCollapsed = useSyncExternalStore(
      subscribeCollapsedStore,
      () => readStoredCollapse(storageKey, defaultCollapsed),
      () => defaultCollapsed,
   );

   const isCollapsed = storageKey ? persistedCollapsed : unpersistedCollapsed;

   const setCollapsed = useCallback(
      (value: boolean | ((prev: boolean) => boolean)) => {
         if (!storageKey) {
            setUnpersistedCollapsed(value);
            return;
         }
         const current = readStoredCollapse(storageKey, defaultCollapsed);
         const next = typeof value === "function" ? value(current) : value;
         writeStoredCollapse(storageKey, next);
         notifyCollapsedListeners();
      },
      [storageKey, defaultCollapsed],
   );

   const toggleCollapsed = useCallback(() => {
      setCollapsed((prev) => !prev);
   }, [setCollapsed]);

   // Tie mobile drawer visibility to the pathname it was opened on so navigation closes it automatically.
   const [mobileState, setMobileState] = useState<{
      open: boolean;
      pathname: string;
   }>({
      open: false,
      pathname,
   });

   const isMobileOpen =
      isMobile && mobileState.open && mobileState.pathname === pathname;

   const setMobileOpen = useCallback(
      (value: boolean | ((prev: boolean) => boolean)) => {
         setMobileState((prev) => {
            const currentOpen = prev.open && prev.pathname === pathname;
            const nextOpen =
               typeof value === "function" ? value(currentOpen) : value;
            return { open: nextOpen, pathname };
         });
      },
      [pathname],
   );

   const toggleMobileOpen = useCallback(() => {
      setMobileOpen((prev) => !prev);
   }, [setMobileOpen]);

   const closeMobile = useCallback(() => {
      setMobileState({ open: false, pathname });
   }, [pathname]);

   const toggleSidebar = useCallback(() => {
      if (isMobile) {
         toggleMobileOpen();
      } else {
         toggleCollapsed();
      }
   }, [isMobile, toggleMobileOpen, toggleCollapsed]);

   // Keyboard shortcut (Ctrl/Cmd + B by default) for desktop collapse or mobile drawer toggle.
   useEffect(() => {
      if (!keyboardShortcut) {
         return;
      }
      const normalizedKey = keyboardShortcut.toLowerCase();

      function handleKeyDown(event: KeyboardEvent) {
         if (!(event.ctrlKey || event.metaKey) || event.altKey) {
            return;
         }
         if (event.key.toLowerCase() !== normalizedKey) {
            return;
         }

         const target = event.target as HTMLElement | null;
         if (
            target &&
            (target.tagName === "INPUT" ||
               target.tagName === "TEXTAREA" ||
               target.tagName === "SELECT" ||
               target.isContentEditable)
         ) {
            return;
         }

         event.preventDefault();
         toggleSidebar();
      }

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
   }, [keyboardShortcut, toggleSidebar]);

   // Lock background scroll and listen for Escape while the mobile drawer is open.
   useEffect(() => {
      if (!isMobileOpen) {
         return;
      }

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      function handleEscape(event: KeyboardEvent) {
         if (event.key === "Escape") {
            closeMobile();
         }
      }

      window.addEventListener("keydown", handleEscape);
      return () => {
         document.body.style.overflow = previousOverflow;
         window.removeEventListener("keydown", handleEscape);
      };
   }, [isMobileOpen, closeMobile]);

   const value = useMemo<SidebarContextValue>(
      () => ({
         isCollapsed,
         setCollapsed,
         toggleCollapsed,
         isMobileOpen,
         setMobileOpen,
         toggleMobileOpen,
         closeMobile,
         isMobile,
         toggleSidebar,
      }),
      [
         isCollapsed,
         setCollapsed,
         toggleCollapsed,
         isMobileOpen,
         setMobileOpen,
         toggleMobileOpen,
         closeMobile,
         isMobile,
         toggleSidebar,
      ],
   );

   return (
      <SidebarContext.Provider value={value}>
         {children}
      </SidebarContext.Provider>
   );
}

/**
 * Returns sidebar collapse and mobile drawer controls from the nearest SidebarProvider.
 */
export function useSidebar(): SidebarContextValue {
   const context = useContext(SidebarContext);
   if (!context) {
      throw new Error("useSidebar must be used within a SidebarProvider.");
   }
   return context;
}

/**
 * Provides whether the current sidebar slot (desktop rail vs mobile drawer) is visually collapsed.
 */
export function SidebarSlotModeProvider({
   collapsed,
   children,
}: {
   collapsed: boolean;
   children: ReactNode;
}) {
   return (
      <SidebarSlotCollapsedContext.Provider value={collapsed}>
         {children}
      </SidebarSlotCollapsedContext.Provider>
   );
}

/**
 * Reads whether the current sidebar container (desktop rail or mobile drawer) is collapsed.
 */
export function useSidebarSlotCollapsed(): boolean {
   return useContext(SidebarSlotCollapsedContext);
}
