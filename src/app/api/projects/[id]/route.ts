import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { fail, handleError, ok, parseId, requireAdmin } from "@/lib/http";
import { uniqueProjectSlug } from "@/lib/slug";
import { projectSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const projectId = parseId(id);
    if (!projectId) return fail("Invalid project id.", 400);
    const [row] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
    if (!row) return fail("Project not found.", 404);
    if (!row.published) {
      const guard = await requireAdmin();
      if (guard.response) return guard.response;
    }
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
    const projectId = parseId(id);
    if (!projectId) return fail("Invalid project id.", 400);

    const body = await request.json().catch(() => null);
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const slug = await uniqueProjectSlug(parsed.data.slug || parsed.data.title, projectId);
    const [row] = await db
      .update(projects)
      .set({
        ...parsed.data,
        slug,
        year: parsed.data.year ?? null,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, projectId))
      .returning();

    if (!row) return fail("Project not found.", 404);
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
    const projectId = parseId(id);
    if (!projectId) return fail("Invalid project id.", 400);

    const [row] = await db.delete(projects).where(eq(projects.id, projectId)).returning({ id: projects.id });
    if (!row) return fail("Project not found.", 404);
    return ok({ deleted: row.id });
  } catch (error) {
    return handleError(error);
  }
}
