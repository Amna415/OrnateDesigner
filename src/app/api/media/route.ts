import { desc } from "drizzle-orm";
import { db } from "@/db";
import { media } from "@/db/schema";
import { created, fail, handleError, ok, requireAdmin } from "@/lib/http";
import { mediaSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    return ok(await db.select().from(media).orderBy(desc(media.createdAt)));
  } catch (error) {
    return handleError(error);
  }
}

/** Registers media that already exists in Cloudinary (or any external URL). */
export async function POST(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const body = await request.json().catch(() => null);
    const parsed = mediaSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);
    const [row] = await db
      .insert(media)
      .values({
        url: parsed.data.url,
        publicId: parsed.data.publicId ?? "",
        resourceType: parsed.data.resourceType,
        format: parsed.data.format ?? "",
        alt: parsed.data.alt ?? "",
        width: parsed.data.width ?? null,
        height: parsed.data.height ?? null,
      })
      .returning();
    if (!row) return fail("Could not save the media reference.", 500);
    return created(row);
  } catch (error) {
    return handleError(error);
  }
}
