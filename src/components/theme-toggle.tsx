"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Toggles between Sumi (墨) dark mode and Washi (和紙) light mode.
 */
export function ThemeToggle() {
   useEffect(() => {
      const saved = localStorage.getItem("reuse-theme");
      if (saved === "light") {
         document.documentElement.classList.remove("dark");
      } else {
         document.documentElement.classList.add("dark");
      }
   }, []);

   function toggleTheme() {
      const root = document.documentElement;
      const isDark = root.classList.contains("dark");
      if (isDark) {
         root.classList.remove("dark");
         localStorage.setItem("reuse-theme", "light");
      } else {
         root.classList.add("dark");
         localStorage.setItem("reuse-theme", "dark");
      }
   }

   return (
      <button
         type="button"
         onClick={toggleTheme}
         aria-label="Toggle Sumi dark and Washi light theme"
         className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
      >
         <span className="inline-flex items-center gap-1.5 dark:hidden">
            <Moon className="h-3.5 w-3.5 text-foreground" />
            <span>墨 Sumi</span>
         </span>
         <span className="hidden items-center gap-1.5 dark:inline-flex">
            <Sun className="h-3.5 w-3.5 text-vermilion" />
            <span>和紙 Washi</span>
         </span>
      </button>
   );
}
