import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import {
   CLOUDINARY_PRODUCTS_FOLDER,
   getCloudinaryConfig,
} from "@/lib/cloudinary";

const signatureRequestSchema = z.object({
   paramsToSign: z.record(
      z.string(),
      z.union([z.string(), z.number(), z.boolean()]),
   ),
});

const BLOCKED_SIGN_PARAMS = new Set(["public_id", "overwrite", "invalidate"]);

export async function POST(request: Request) {
   const session = await auth.api.getSession({
      headers: await headers(),
   });

   if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }

   let body: unknown;
   try {
      body = await request.json();
   } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
   }

   const parsed = signatureRequestSchema.safeParse(body);
   if (!parsed.success) {
      return NextResponse.json(
         { error: "Invalid signature parameters" },
         { status: 400 },
      );
   }

   const { paramsToSign } = parsed.data;

   if (paramsToSign.timestamp === undefined) {
      return NextResponse.json(
         { error: "Missing upload timestamp" },
         { status: 400 },
      );
   }

   for (const key of Object.keys(paramsToSign)) {
      if (BLOCKED_SIGN_PARAMS.has(key)) {
         return NextResponse.json(
            { error: `Disallowed upload parameter: ${key}` },
            { status: 400 },
         );
      }
   }

   if (
      paramsToSign.folder !== undefined &&
      paramsToSign.folder !== CLOUDINARY_PRODUCTS_FOLDER
   ) {
      return NextResponse.json(
         { error: "Invalid upload folder" },
         { status: 400 },
      );
   }

   const { cloudinary, apiSecret } = getCloudinaryConfig();
   const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

   return NextResponse.json({ signature });
}
