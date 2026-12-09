import { eq } from "drizzle-orm";
import { db } from "@/db";
import { websiteSettings } from "@/db/schema";
import { fail, handleError, ok, requireAdmin } from "@/lib/http";
import { getSettings } from "@/lib/data";
import { settingsSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return ok(await getSettings());
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const body = await request.json().catch(() => null);
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const { stats, team, ...rest } = parsed.data;
    const [row] = await db
      .insert(websiteSettings)
      .values({ id: 1, ...rest, stats, team })
      .onConflictDoUpdate({
        target: websiteSettings.id,
        set: { ...rest, stats, team, updatedAt: new Date() },
      })
      .returning();

    if (!row) return fail("Could not save the settings.", 500);
    await db.update(websiteSettings).set({ updatedAt: new Date() }).where(eq(websiteSettings.id, 1));
    return ok(row);
  } catch (error) {
    return handleError(error);
  }
}
