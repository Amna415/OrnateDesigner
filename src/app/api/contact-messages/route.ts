import { desc } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { clientIp, created, fail, handleError, ok, rateLimit, requireAdmin } from "@/lib/http";
import { contactMessageSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const guard = await requireAdmin();
    if (guard.response) return guard.response;
    return ok(await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)));
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const limit = rateLimit(`message:${clientIp(request)}`, 10, 15 * 60 * 1000);
    if (!limit.allowed) return fail("Too many messages sent. Please try again later.", 429);

    const body = await request.json().catch(() => null);
    const parsed = contactMessageSchema.safeParse(body);
    if (!parsed.success) return handleError(parsed.error);

    if (parsed.data.kind === "message" && parsed.data.message.trim().length < 5) {
      return fail("Please add a short message.", 422);
    }

    const [row] = await db
      .insert(contactMessages)
      .values({
        name: parsed.data.name ?? "",
        email: parsed.data.email.toLowerCase(),
        subject: parsed.data.subject ?? "",
        message: parsed.data.message ?? "",
        kind: parsed.data.kind,
      })
      .returning({ id: contactMessages.id });

    if (!row) return fail("Could not save your message.", 500);
    return created({ id: row.id });
  } catch (error) {
    return handleError(error);
  }
}
