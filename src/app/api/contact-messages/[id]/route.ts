import { eq } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { fail, handleError, ok, parseId, requireAdmin } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    const { id } = await params;
    const messageId = parseId(id);
    if (!messageId) return fail("Invalid message id.", 400);
    const body = (await request.json().catch(() => null)) as { status?: string } | null;
    const status = body?.status;
    if (!status || !["new", "read", "archived"].includes(status)) {
      return fail("Status must be new, read or archived.", 422);
    }
    const [row] = await db
      .update(contactMessages)
      .set({ status })
      .where(eq(contactMessages.id, messageId))
      .returning();
    if (!row) return fail("Message not found.", 404);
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
    const messageId = parseId(id);
    if (!messageId) return fail("Invalid message id.", 400);
    const [row] = await db
      .delete(contactMessages)
      .where(eq(contactMessages.id, messageId))
      .returning({ id: contactMessages.id });
    if (!row) return fail("Message not found.", 404);
    return ok({ deleted: row.id });
  } catch (error) {
    return handleError(error);
  }
}
