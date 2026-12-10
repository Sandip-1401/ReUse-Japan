import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { username } from "better-auth/plugins";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { sendEmail } from "@/lib/email";
import {
   isAllowedUsername,
   normalizeUsername,
   USERNAME_MAX_LENGTH,
   USERNAME_MIN_LENGTH,
} from "@/lib/validations/auth";

function escapeHtml(value: string): string {
   return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
}

export const auth = betterAuth({
   database: drizzleAdapter(db, {
      provider: "pg",
      schema: {
         ...schema,
      },
   }),
   emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
   },
   emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, url }) => {
         const safeName = escapeHtml(user.name || "there");
         const safeUrl = escapeHtml(url);

         await sendEmail({
            to: user.email,
            subject: "Verify your email — ReUse Japan",
            text: `Hello ${user.name || "there"},\n\nPlease verify your ReUse Japan account by opening this link:\n${url}\n\nIf you did not create this account, you can ignore this email.`,
            html: `
               <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; color: #1e293b;">
                  <h2 style="margin: 0 0 12px; color: #312e81;">Verify your ReUse Japan email</h2>
                  <p style="margin: 0 0 16px; line-height: 1.5;">Hello ${safeName},</p>
                  <p style="margin: 0 0 24px; line-height: 1.5;">Thanks for signing up. Click the button below to verify your email address and activate your account.</p>
                  <a href="${safeUrl}" style="display: inline-block; background-color: #3730a3; color: #ffffff; text-decoration: none; font-weight: 600; padding: 12px 20px; border-radius: 8px;">Verify Email Address</a>
                  <p style="margin: 24px 0 0; font-size: 12px; color: #64748b; word-break: break-all;">Or copy and paste this link: ${safeUrl}</p>
               </div>
            `,
         });
      },
   },
   user: {
      additionalFields: {
         role: {
            type: "string",
            defaultValue: "user",
         },
         phone: {
            type: "string",
            required: false,
         },
         postalCode: {
            type: "string",
            required: false,
         },
         prefecture: {
            type: "string",
            required: false,
         },
         city: {
            type: "string",
            required: false,
         },
         addressLine: {
            type: "string",
            required: false,
         },
      },
   },
   hooks: { // Better Auth mein custom logic execute karne ke liye configuration.
      before: createAuthMiddleware(async (ctx) => {
         if (ctx.path === "/sign-up/email") {
            const rawUsername = ctx.body?.username;
            if (typeof rawUsername !== "string" || !isAllowedUsername(rawUsername)) {
               throw new APIError("BAD_REQUEST", {
                  message: `Username must be ${USERNAME_MIN_LENGTH}-${USERNAME_MAX_LENGTH} characters (lowercase letters, numbers, '-' or '_') and not reserved.`,
               });
            }
         }
      }),
   },
   plugins: [
      username({
         displayUsername: false,
         minUsernameLength: USERNAME_MIN_LENGTH,
         maxUsernameLength: USERNAME_MAX_LENGTH,
         usernameNormalization: normalizeUsername,
         validationOrder: { username: "post-normalization" },
         usernameValidator: isAllowedUsername,
      }),
   ],
});
