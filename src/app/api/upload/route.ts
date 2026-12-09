import { v2 as cloudinary } from "cloudinary";
import { db } from "@/db";
import { media } from "@/db/schema";
import { clientIp, created, fail, handleError, ok, rateLimit, requireAdmin } from "@/lib/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ALLOWED = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "video/mp4",
  "video/webm",
]);
const MAX_BYTES = 12 * 1024 * 1024;

function isConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

export async function GET() {
  const guard = await requireAdmin();
  if (guard.response) return guard.response;
  return ok({
    configured: isConfigured(),
    cloudName: process.env.CLOUDINARY_CLOUD_NAME ?? null,
    maxBytes: MAX_BYTES,
    allowedTypes: Array.from(ALLOWED),
  });
}

export async function POST(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const limit = rateLimit(`upload:${clientIp(request)}`, 40, 10 * 60 * 1000);
    if (!limit.allowed) return fail("Upload limit reached. Try again shortly.", 429);

    if (!isConfigured()) {
      return fail(
        "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to the environment, then restart the server. You can still register external image URLs from the media panel.",
        503,
      );
    }

    const formData = await request.formData().catch(() => null);
    const file = formData?.get("file");
    const alt = String(formData?.get("alt") ?? "");
    if (!(file instanceof File)) return fail("Attach a file to upload.", 422);
    if (!ALLOWED.has(file.type)) {
      return fail("Only JPG, PNG, WEBP, AVIF, MP4 or WEBM files are accepted.", 415);
    }
    if (file.size > MAX_BYTES) return fail("Files must be smaller than 12 MB.", 413);

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    const buffer = Buffer.from(await file.arrayBuffer());
    const resourceType = file.type.startsWith("video") ? "video" : "image";

    const uploaded = await new Promise<{
      secure_url: string;
      public_id: string;
      format?: string;
      width?: number;
      height?: number;
      resource_type?: string;
    }>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "ornate-designs",
          resource_type: resourceType,
          transformation: resourceType === "image" ? [{ quality: "auto", fetch_format: "auto" }] : undefined,
        },
        (error, result) => {
          if (error || !result) reject(error ?? new Error("Upload failed."));
          else resolve(result);
        },
      );
      stream.end(buffer);
    });

    const [row] = await db
      .insert(media)
      .values({
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        resourceType: uploaded.resource_type ?? resourceType,
        format: uploaded.format ?? "",
        alt,
        width: uploaded.width ?? null,
        height: uploaded.height ?? null,
      })
      .returning();

    return created(row ?? { url: uploaded.secure_url, publicId: uploaded.public_id });
  } catch (error) {
    return handleError(error);
  }
}
