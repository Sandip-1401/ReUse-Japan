import { config } from "dotenv";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";
import { seedCategories } from "./seed-categories";

config({ path: ".env.local" });

async function main() {
   if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not set in .env.local");
   }

   const sql = neon(process.env.DATABASE_URL);
   const database = drizzle(sql, { schema });

   await seedCategories(database);
   console.log("Seeded default categories successfully.");
}

main().catch((error) => {
   console.error("Failed to seed database:", error);
   process.exit(1);
});
