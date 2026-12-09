import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";
import { created, fail, handleError, ok, requireAdmin } from "@/lib/http";
import { uniqueServiceSlug } from "@/lib/slug";
import { serviceSchema } from "@/lib/validators";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await ensureSeeded();
    const url = new URL(request.url);
    const includeDrafts = url.searchParams.get("all") === "true";
    if (includeDrafts) {
      const guard = await requireAdmin();
      if (guard.response) return guard.response;
    }
    const query = db.select().from(services).$dynamic();
    if (!includeDrafts) query.where(eq(services.published, true));
    return ok(await query.orderBy(asc(services.sortOrder), asc(services.id)));
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const body = await request.json().catch(() => null);
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const slug = await uniqueServiceSlug(parsed.data.slug || parsed.data.title);
    const [row] = await db.insert(services).values({ ...parsed.data, slug }).returning();
    if (!row) return fail("Could not create the service.", 500);
    return created(row);
  } catch (error) {
    return handleError(error);
  }
}
