import { z } from "zod";

export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 30;
export const USERNAME_REGEX = /^[a-z0-9](?:[a-z0-9_-]{1,28}[a-z0-9])?$/;

export const RESERVED_USERNAMES = new Set([
   "about",
   "account",
   "admin",
   "api",
   "auth",
   "browse",
   "cart",
   "categories",
   "category",
   "checkout",
   "dashboard",
   "explore",
   "favicon.ico",
   "help",
   "home",
   "login",
   "logout",
   "my-listings",
   "orders",
   "privacy",
   "products",
   "profile",
   "register",
   "search",
   "sell",
   "settings",
   "signin",
   "signup",
   "terms",
   "user",
   "users",
]);

/**
 * Normalizes a username input by trimming whitespace and lowercasing it.
 */
export function normalizeUsername(value: string): string {
   return value.trim().toLowerCase();
}

/**
 * Checks whether a normalized username satisfies format rules and is not reserved.
 */
export function isAllowedUsername(value: string): boolean {
   const normalized = normalizeUsername(value);
   return (
      normalized.length >= USERNAME_MIN_LENGTH &&
      normalized.length <= USERNAME_MAX_LENGTH &&
      USERNAME_REGEX.test(normalized) &&
      !RESERVED_USERNAMES.has(normalized)
   );
}

export const usernameSchema = z
   .string()
   .transform(normalizeUsername)
   .refine(
      (val) => val.length >= USERNAME_MIN_LENGTH,
      `Username must be at least ${USERNAME_MIN_LENGTH} characters`,
   )
   .refine(
      (val) => val.length <= USERNAME_MAX_LENGTH,
      `Username must be at most ${USERNAME_MAX_LENGTH} characters`,
   )
   .refine(
      (val) => USERNAME_REGEX.test(val),
      "Use lowercase letters, numbers, '-' or '_' (start and end with a letter or number)",
   )
   .refine(
      (val) => !RESERVED_USERNAMES.has(val),
      "This username is reserved and cannot be used",
   );

export const registerSchema = z.object({
   name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must be at most 50 characters"),
   username: usernameSchema,
   email: z.string().trim().email("Please enter a valid email address"),
   password: z.string().min(8, "Password must be at least 8 characters").max(128, "Password must be at most 128 characters"),
});

export const loginSchema = z.object({
   identifier: z
      .string()
      .trim()
      .min(1, "Email or username is required")
      .superRefine((val, ctx) => {
         if (!val) return;

         if (val.includes("@")) {
            if (!z.string().email().safeParse(val).success) {
               ctx.addIssue({
                  code: "custom",
                  message: "Please enter a valid email address",
               });
            }
            return;
         }

         const normalized = normalizeUsername(val);
         if (
            normalized.length < USERNAME_MIN_LENGTH ||
            normalized.length > USERNAME_MAX_LENGTH ||
            !USERNAME_REGEX.test(normalized)
         ) {
            ctx.addIssue({
               code: "custom",
               message: `Enter a valid email or username (${USERNAME_MIN_LENGTH}-${USERNAME_MAX_LENGTH} chars: letters, numbers, '-' or '_')`,
            });
         }
      }),
   password: z.string().min(1, "Password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
