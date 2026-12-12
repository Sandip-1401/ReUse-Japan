"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

type SignOutButtonProps = {
   redirectTo?: string;
   size?: "default" | "xs" | "sm" | "lg";
   variant?:
      | "default"
      | "vermilion"
      | "outline"
      | "secondary"
      | "ghost"
      | "destructive"
      | "link";
   className?: string;
};

/**
 * Reusable sign-out button that ends the Better Auth session and refreshes or redirects.
 */
export function SignOutButton({
   redirectTo,
   size = "sm",
   variant = "outline",
   className,
}: SignOutButtonProps) {
   const router = useRouter();
   const [isSigningOut, setIsSigningOut] = useState(false);

   async function handleSignOut() {
      setIsSigningOut(true);
      try {
         const result = await authClient.signOut();
         if (!result?.error) {
            if (redirectTo) {
               router.replace(redirectTo);
            }
            router.refresh();
         }
      } finally {
         setIsSigningOut(false);
      }
   }

   return (
      <Button
         type="button"
         variant={variant}
         size={size}
         onClick={handleSignOut}
         disabled={isSigningOut}
         className={className}
      >
         {isSigningOut ? <Loader2 className="animate-spin" /> : <LogOut />}
         {isSigningOut ? "Signing out..." : "Sign Out"}
      </Button>
   );
}
