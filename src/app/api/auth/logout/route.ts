import { clearSessionCookie } from "@/lib/session";
import { ok } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST() {
  await clearSessionCookie();
  return ok({ signedOut: true });
}
