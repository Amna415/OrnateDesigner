import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { created, fail, handleError, ok, requireAdmin } from "@/lib/http";
import { uniqueProjectSlug } from "@/lib/slug";
import { projectSchema } from "@/lib/validators";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await ensureSeeded();
    const url = new URL(request.url);
    const includeDrafts = url.searchParams.get("all") === "true";
    const category = url.searchParams.get("category");
    const search = url.searchParams.get("search");

    if (includeDrafts) {
      const guard = await requireAdmin();
      if (guard.response) return guard.response;
    }

    const filters = [];
    if (!includeDrafts) filters.push(eq(projects.published, true));
    if (category && category !== "All") filters.push(eq(projects.category, category));
    if (search) {
      const term = `%${search}%`;
      filters.push(
        or(
          ilike(projects.title, term),
          ilike(projects.summary, term),
          ilike(projects.projectType, term),
          ilike(projects.location, term),
        )!,
      );
    }

    const limit = Math.min(Math.max(Number(url.searchParams.get("limit") ?? 60) || 60, 1), 100);
    const offset = Math.max(Number(url.searchParams.get("offset") ?? 0) || 0, 0);

    const [countRow] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(projects)
      .where(filters.length ? and(...filters) : undefined);

    const query = db.select().from(projects).$dynamic();
    if (filters.length) query.where(and(...filters));
    const rows = await query
      .orderBy(asc(projects.sortOrder), desc(projects.id))
      .limit(limit)
      .offset(offset);

    const total = countRow?.count ?? rows.length;
    return ok(rows, {
      headers: {
        "X-Total-Count": String(total),
        "X-Page-Limit": String(limit),
        "X-Page-Offset": String(offset),
      },
    });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;

    const body = await request.json().catch(() => null);
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const slug = await uniqueProjectSlug(parsed.data.slug || parsed.data.title);
    const [row] = await db
      .insert(projects)
      .values({
        ...parsed.data,
        slug,
        year: parsed.data.year ?? null,
      })
      .returning();

    return created(row ?? fail("Could not create the project.", 500));
  } catch (error) {
    return handleError(error);
  }
}
