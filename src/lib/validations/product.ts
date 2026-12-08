import { z } from "zod";

import {
   DELIVERY_METHODS,
   JAPAN_PREFECTURES,
   MAX_PRICE_JPY,
   MAX_PRODUCT_IMAGES,
   MIN_PRICE_JPY,
   PRODUCT_CONDITIONS,
} from "@/lib/constants/products";

const conditionValues = PRODUCT_CONDITIONS.map((c) => c.value) as [
   (typeof PRODUCT_CONDITIONS)[number]["value"],
   ...(typeof PRODUCT_CONDITIONS)[number]["value"][],
];

const deliveryValues = DELIVERY_METHODS.map((d) => d.value) as [
   (typeof DELIVERY_METHODS)[number]["value"],
   ...(typeof DELIVERY_METHODS)[number]["value"][],
];

export const productImageInputSchema = z.object({
   url: z
      .string()
      .url("Invalid image URL")
      .refine(
         (url) => url.startsWith("https://res.cloudinary.com/"),
         "Images must be uploaded via Cloudinary",
      ),
   publicId: z
      .string()
      .trim()
      .min(1, "Missing image public ID")
      .max(300, "Image public ID is too long"),
});

export const productFormSchema = z.object({
   title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title must be at most 100 characters"),
   description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters")
      .max(2000, "Description must be at most 2000 characters"),
   priceJpy: z
      .number({ error: "Enter a valid price in Japanese Yen" })
      .int("Price must be a whole number in Yen (no decimals)")
      .min(MIN_PRICE_JPY, `Minimum price is ¥${MIN_PRICE_JPY.toLocaleString()}`)
      .max(MAX_PRICE_JPY, `Maximum price is ¥${MAX_PRICE_JPY.toLocaleString()}`),
   categoryId: z.string().trim().min(1, "Select a category"),
   condition: z.enum(conditionValues, { //conditionValues = ["new", "like_new", "good", "fair", ...];
      error: "Select item condition",
   }),
   deliveryMethod: z.enum(deliveryValues, {
      error: "Select a delivery method",
   }),
   prefecture: z.enum(JAPAN_PREFECTURES, {
      error: "Select a Japan prefecture",
   }),
   pickupLocation: z
      .string()
      .trim()
      .max(120, "Pickup spot must be at most 120 characters")
      .optional()
      .or(z.literal("")),
   status: z.enum(["active", "draft"], {
      error: "Select listing visibility",
   }),
   images: z
      .array(productImageInputSchema)
      .min(1, "Upload at least 1 product photo")
      .max(MAX_PRODUCT_IMAGES, `Maximum ${MAX_PRODUCT_IMAGES} photos allowed`),
})
   .superRefine((data, ctx) => {

      const requiresPickup = data.deliveryMethod === "pickup" || data.deliveryMethod === "both";
      const spot = (data.pickupLocation ?? "").trim();

      if (requiresPickup && spot.length < 2) {
         ctx.addIssue({
            code: "custom",
            path: ["pickupLocation"],
            message: "Specify a station or public meetup spot for local pickup",
         });
      }
   });

export type ProductImageInput = z.infer<typeof productImageInputSchema>;
export type ProductFormInput = z.infer<typeof productFormSchema>;
