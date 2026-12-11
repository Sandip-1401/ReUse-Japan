import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

/**
 * Post-authentication redirect route that sends signed-in users to their personal home.
 */
export default async function AuthRedirectPage() {
   const session = await auth.api.getSession({
      headers: await headers(),
   });

   if (!session) {
      redirect("/login");
   }

   if (session.user.username) {
      redirect(`/${session.user.username}`);
   }

   redirect("/");
}
