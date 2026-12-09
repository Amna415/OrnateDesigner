import { eq } from "drizzle-orm";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { fail, handleError, ok, parseId, requireAdmin } from "@/lib/http";
import { inquiryUpdateSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const { id } = await params;
    const inquiryId = parseId(id);
    if (!inquiryId) return fail("Invalid inquiry id.", 400);
    const [row] = await db.select().from(inquiries).where(eq(inquiries.id, inquiryId)).limit(1);
    if (!row) return fail("Inquiry not found.", 404);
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
    const inquiryId = parseId(id);
    if (!inquiryId) return fail("Invalid inquiry id.", 400);

    const body = await request.json().catch(() => null);
    const parsed = inquiryUpdateSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const [row] = await db
      .update(inquiries)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(inquiries.id, inquiryId))
      .returning();
    if (!row) return fail("Inquiry not found.", 404);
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
    const inquiryId = parseId(id);
    if (!inquiryId) return fail("Invalid inquiry id.", 400);
    const [row] = await db.delete(inquiries).where(eq(inquiries.id, inquiryId)).returning({ id: inquiries.id });
    if (!row) return fail("Inquiry not found.", 404);
    return ok({ deleted: row.id });
  } catch (error) {
    return handleError(error);
  }
}
