import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { clientIp, created, fail, handleError, ok, rateLimit, requireAdmin } from "@/lib/http";
import { inquiryReference } from "@/lib/slug";
import { inquirySchema } from "@/lib/validators";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    await ensureSeeded();

    const url = new URL(request.url);
    const status = url.searchParams.get("status");
    const search = url.searchParams.get("search");

    const filters = [];
    if (status && status !== "all") filters.push(eq(inquiries.status, status));
    if (search) {
      const term = `%${search}%`;
      filters.push(
        or(
          ilike(inquiries.fullName, term),
          ilike(inquiries.email, term),
          ilike(inquiries.reference, term),
          ilike(inquiries.service, term),
          ilike(inquiries.location, term),
        )!,
      );
    }

    const limit = Math.min(Math.max(Number(url.searchParams.get("limit") ?? 50) || 50, 1), 100);
    const offset = Math.max(Number(url.searchParams.get("offset") ?? 0) || 0, 0);

    const [countRow] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(inquiries)
      .where(filters.length ? and(...filters) : undefined);

    const query = db.select().from(inquiries).$dynamic();
    if (filters.length) query.where(and(...filters));
    const rows = await query.orderBy(desc(inquiries.createdAt)).limit(limit).offset(offset);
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
    const ip = clientIp(request);
    const limit = rateLimit(`inquiry:${ip}`, 12, 15 * 60 * 1000);
    if (!limit.allowed) {
      return fail("Too many submissions. Please try again a little later.", 429);
    }

    const body = await request.json().catch(() => null);
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    const reference = inquiryReference();
    const [row] = await db
      .insert(inquiries)
      .values({
        reference,
        fullName: parsed.data.fullName,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone,
        service: parsed.data.service,
        budget: parsed.data.budget ?? "",
        location: parsed.data.location ?? "",
        contactMethod: parsed.data.contactMethod,
        projectDetails: parsed.data.projectDetails,
        source: parsed.data.source,
        status: "new",
      })
      .returning({ id: inquiries.id, reference: inquiries.reference });

    if (!row) return fail("We could not save your enquiry. Please email the studio directly.", 500);

    console.info(
      `[inquiry] ${row.reference} received from ${parsed.data.email} (${parsed.data.service})`,
    );

    return created({ reference: row.reference });
  } catch (error) {
    return handleError(error);
  }
}
