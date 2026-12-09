import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getSession, type AdminSession } from "@/lib/session";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json({ success: true, data }, { status: 200, ...init });
}

export function created<T>(data: T) {
  return NextResponse.json({ success: true, data }, { status: 201 });
}

export function fail(message: string, status = 400, details?: unknown) {
  return NextResponse.json(
    { success: false, error: message, details: details ?? null },
    { status },
  );
}

export function handleError(error: unknown) {
  if (error instanceof ZodError) {
    return fail(
      error.issues[0]?.message ?? "Please check the submitted information.",
      422,
      error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message })),
    );
  }
  const message = error instanceof Error ? error.message : "Unexpected server error.";
  console.error("[api]", message);
  return fail("Something went wrong on our side. Please try again.", 500);
}

export async function requireAdmin(): Promise<
  { session: AdminSession; response: null } | { session: null; response: NextResponse }
> {
  const session = await getSession();
  if (!session) {
    return { session: null, response: fail("Unauthorized. Please sign in again.", 401) };
  }
  return { session, response: null };
}

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

/** Lightweight in-process rate limiter for the login endpoint. */
export function rateLimit(key: string, limit = 6, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfter: 0 };
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }
  return { allowed: true, remaining: limit - bucket.count, retryAfter: 0 };
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "local";
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function parseId(value: string): number | null {
  const id = Number.parseInt(value, 10);
  return Number.isFinite(id) && id > 0 ? id : null;
}
