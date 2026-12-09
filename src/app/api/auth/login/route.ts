
import bcrypt from "bcryptjs";
import { getCollection } from "@/db";
import { clientIp, fail, handleError, ok, rateLimit } from "@/lib/http";
import { setSessionCookie, createSessionToken } from "@/lib/session";
import { ensureSeeded } from "@/lib/seed";
import { adminLoginSchema } from "@/lib/validators";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const ip = clientIp(request);

    const limit = rateLimit(`login:${ip}`, 8, 10 * 60 * 1000);

    if (!limit.allowed) {
      return fail(
        `Too many sign-in attempts. Please wait ${Math.ceil(
          limit.retryAfter / 60
        )} minute(s) and try again.`,
        429
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = adminLoginSchema.safeParse(body);

    if (!parsed.success) {
      return fail(
        parsed.error.issues[0]?.message ?? "Invalid credentials.",
        422
      );
    }

    await ensureSeeded();

    const email = parsed.data.email.toLowerCase();

    // Find admin in MongoDB
    const admins = await getCollection("admins");

    const admin = await admins.findOne({ email });

    if (!admin) {
      // Avoid revealing whether an email exists
      await bcrypt.compare(
        parsed.data.password,
        "$2a$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinva"
      );

      return fail("Email or password is incorrect.", 401);
    }

    const valid = await bcrypt.compare(
      parsed.data.password,
      admin.passwordHash as string
    );

    if (!valid) {
      return fail("Email or password is incorrect.", 401);
    }

    const token = await createSessionToken({
      id: admin.id as number,
      email: admin.email as string,
      name: admin.name as string,
      role: admin.role as string,
    });

    await setSessionCookie(token);

    return ok({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    });

  } catch (error) {
    return handleError(error);
  }
}


