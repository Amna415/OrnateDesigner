import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { getServices } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Services · Admin", robots: { index: false } };

export default async function AdminServicesPage() {
  const services = await getServices({ includeDrafts: true });
  return (
    <div>
      <AdminPageHeader
        title="Services"
        description="Create, edit, reorder or unpublish the disciplines shown on the website. Benefits and process steps are entered one per line."
      />
      <ServicesManager initialServices={services} />
    </div>
  );
}
