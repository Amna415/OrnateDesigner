import { eq } from "drizzle-orm";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { fail, handleError, ok, parseId, requireAdmin } from "@/lib/http";
import { testimonialSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const { id } = await params;
    const testimonialId = parseId(id);
    if (!testimonialId) return fail("Invalid testimonial id.", 400);

    const body = await request.json().catch(() => null);
    const parsed = testimonialSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const [row] = await db
      .update(testimonials)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(testimonials.id, testimonialId))
      .returning();
    if (!row) return fail("Testimonial not found.", 404);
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
    const testimonialId = parseId(id);
    if (!testimonialId) return fail("Invalid testimonial id.", 400);
    const [row] = await db
      .delete(testimonials)
      .where(eq(testimonials.id, testimonialId))
      .returning({ id: testimonials.id });
    if (!row) return fail("Testimonial not found.", 404);
    return ok({ deleted: row.id });
  } catch (error) {
    return handleError(error);
  }
}
