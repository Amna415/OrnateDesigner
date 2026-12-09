import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Website Content · Admin", robots: { index: false } };

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div>
      <AdminPageHeader
        title="Website content"
        description="Homepage copy, studio story, contact details, social profiles, team, studio facts and SEO — all editable without touching code."
      />
      <SettingsForm initialSettings={settings} />
    </div>
  );
}
