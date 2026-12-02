"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "cn";

import { Input } from "@/components/ui/input";

type PasswordInputProps = Omit<ComponentProps<"input">, "type">;

/**
 * Reusable password field with a leading lock icon and show/hide visibility toggle.
 */
export function PasswordInput({ className, ...props }: PasswordInputProps) {
   const [showPassword, setShowPassword] = useState(false);

   return (
      <div className="group relative">
         <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground" />

         <Input
            type={showPassword ? "text" : "password"}
            className={cn(
               "h-11 rounded-lg border-input bg-background/80 pl-10 pr-10 text-sm transition-colors focus-visible:border-foreground/55 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-foreground/10 dark:bg-background/55",
               className
            )}
            {...props}
         />

         <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground"
         >
            {showPassword ? (
               <EyeOff className="h-4 w-4" />
            ) : (
               <Eye className="h-4 w-4" />
            )}
         </button>
      </div>
   );
}
