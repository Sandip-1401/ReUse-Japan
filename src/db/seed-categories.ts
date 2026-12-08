import type { db as defaultDb } from "@/db";
import { categories } from "@/db/schema";
import { DEFAULT_CATEGORIES } from "@/lib/constants/products";

type Database = typeof defaultDb;

/**
 * Idempotently populates default marketplace categories so local and
 * fresh live environments always have valid category foreign keys.
 */
export async function seedCategories(database: Database) {
   for (const category of DEFAULT_CATEGORIES) {
      await database
         .insert(categories)
         .values({
            id: category.slug,
            slug: category.slug,
            name: category.name,
            jpName: category.jpName,
            sortOrder: category.sortOrder,
         })
         .onConflictDoUpdate({
            target: categories.slug,
            set: {
               name: category.name,
               jpName: category.jpName,
               sortOrder: category.sortOrder,
            },
         });
   }
}
