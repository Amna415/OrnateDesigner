import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { created, fail, handleError, ok, requireAdmin } from "@/lib/http";
import { testimonialSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const includeDrafts = url.searchParams.get("all") === "true";
    if (includeDrafts) {
      const guard = await requireAdmin();
      if (guard.response) return guard.response;
    }
    const query = db.select().from(testimonials).$dynamic();
    if (!includeDrafts) query.where(eq(testimonials.published, true));
    return ok(await query.orderBy(asc(testimonials.sortOrder), asc(testimonials.id)));
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const body = await request.json().catch(() => null);
    const parsed = testimonialSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);
    const [row] = await db.insert(testimonials).values(parsed.data).returning();
    if (!row) return fail("Could not create the testimonial.", 500);
    return created(row);
  } catch (error) {
    return handleError(error);
  }
}
