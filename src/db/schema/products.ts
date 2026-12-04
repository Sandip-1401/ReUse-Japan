import { relations } from "drizzle-orm";
import { index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

import { user } from "./auth";

export const categories = pgTable("categories", {
   id: text("id").primaryKey(),
   slug: text("slug").notNull().unique(),
   name: text("name").notNull(),
   jpName: text("jp_name").notNull(),
   sortOrder: integer("sort_order").default(0).notNull(),
   createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable(
   "products",
   {
      id: text("id").primaryKey(),
      sellerId: text("seller_id")
         .notNull()
         .references(() => user.id, { onDelete: "cascade" }),
      categoryId: text("category_id")
         .notNull()
         .references(() => categories.id, { onDelete: "restrict" }),
      title: text("title").notNull(),
      description: text("description").notNull(),
      priceJpy: integer("price_jpy").notNull(),
      condition: text("condition").notNull(),
      deliveryMethod: text("delivery_method").notNull(),
      prefecture: text("prefecture").notNull(),
      pickupLocation: text("pickup_location"),
      status: text("status").default("active").notNull(),
      createdAt: timestamp("created_at").defaultNow().notNull(),
      updatedAt: timestamp("updated_at").defaultNow().notNull(),
   },
   (table) => [
      index("products_seller_idx").on(table.sellerId),
      index("products_category_idx").on(table.categoryId),
      index("products_status_created_idx").on(table.status, table.createdAt),
   ],
);

export const productImages = pgTable(
   "product_images",
   {
      id: text("id").primaryKey(),
      productId: text("product_id")
         .notNull()
         .references(() => products.id, { onDelete: "cascade" }),
      url: text("url").notNull(),
      publicId: text("public_id").notNull(),
      sortOrder: integer("sort_order").default(0).notNull(),
      createdAt: timestamp("created_at").defaultNow().notNull(),
   },
   (table) => [
      index("product_images_product_idx").on(table.productId, table.sortOrder)
   ],
);

export const categoriesRelations = relations(categories, ({ many }) => ({
   products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
   seller: one(user, {
      fields: [products.sellerId],
      references: [user.id],
   }),
   category: one(categories, {
      fields: [products.categoryId],
      references: [categories.id],
   }),
   images: many(productImages),
}));

export const productImagesRelations = relations(productImages, ({ one }) => ({
   product: one(products, {
      fields: [productImages.productId],
      references: [products.id],
   }),
}));
