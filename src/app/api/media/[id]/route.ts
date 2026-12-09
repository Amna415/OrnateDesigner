import { eq } from "drizzle-orm";
import { v2 as cloudinary } from "cloudinary";
import { db } from "@/db";
import { media } from "@/db/schema";
import { fail, handleError, ok, parseId, requireAdmin } from "@/lib/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const { id } = await params;
    const mediaId = parseId(id);
    if (!mediaId) return fail("Invalid media id.", 400);

    const [row] = await db.select().from(media).where(eq(media.id, mediaId)).limit(1);
    if (!row) return fail("Media not found.", 404);

    const configured =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET;

    let remoteDeleted = false;
    if (configured && row.publicId) {
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });
      try {
        await cloudinary.uploader.destroy(row.publicId, { resource_type: row.resourceType });
        remoteDeleted = true;
      } catch (error) {
        console.error("[media] Cloudinary delete failed:", error instanceof Error ? error.message : error);
      }
    }

    await db.delete(media).where(eq(media.id, mediaId));
    return ok({ deleted: mediaId, remoteDeleted });
  } catch (error) {
    return handleError(error);
  }
}
