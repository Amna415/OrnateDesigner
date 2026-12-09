import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { media, type MediaItem } from "@/db/schema";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { MediaManager } from "@/components/admin/MediaManager";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Media · Admin", robots: { index: false } };

export default async function AdminMediaPage() {
  let items: MediaItem[] = [];
  try {
    items = await db.select().from(media).orderBy(desc(media.createdAt));
  } catch {
    items = [];
  }

  return (
    <div>
      <AdminPageHeader
        title="Media"
        description="Secure server-side Cloudinary uploads with preview, and safe deletion of unused files. External URLs can be registered when credentials are not configured."
      />
      <MediaManager initialMedia={items} />
    </div>
  );
}
