import { eq } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";
import { fail, handleError, ok, parseId, requireAdmin } from "@/lib/http";
import { uniqueServiceSlug } from "@/lib/slug";
import { serviceSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const serviceId = parseId(id);
    if (!serviceId) return fail("Invalid service id.", 400);
    const [row] = await db.select().from(services).where(eq(services.id, serviceId)).limit(1);
    if (!row) return fail("Service not found.", 404);
    return ok(row);
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const { id } = await params;
    const serviceId = parseId(id);
    if (!serviceId) return fail("Invalid service id.", 400);

    const body = await request.json().catch(() => null);
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const slug = await uniqueServiceSlug(parsed.data.slug || parsed.data.title, serviceId);
    const [row] = await db
      .update(services)
      .set({ ...parsed.data, slug, updatedAt: new Date() })
      .where(eq(services.id, serviceId))
      .returning();
    if (!row) return fail("Service not found.", 404);
    return ok(row);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const { id } = await params;
    const serviceId = parseId(id);
    if (!serviceId) return fail("Invalid service id.", 400);
    const [row] = await db.delete(services).where(eq(services.id, serviceId)).returning({ id: services.id });
    if (!row) return fail("Service not found.", 404);
    return ok({ deleted: row.id });
  } catch (error) {
    return handleError(error);
  }
}
