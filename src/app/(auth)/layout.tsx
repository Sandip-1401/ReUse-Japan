import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthLayout({
   children,
}: Readonly<{
   children: ReactNode;
}>) {
   return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
         <div className="w-full max-w-md space-y-6">
            <div className="text-center">
               <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-foreground transition-opacity hover:opacity-80"
               >
                  <span className="h-2.5 w-2.5 rounded-full bg-vermilion" />
                  <span>
                     ReUse <span className="text-primary">Japan</span>
                  </span>
               </Link>
            </div>
            {children}
         </div>
      </main>
   );
}
