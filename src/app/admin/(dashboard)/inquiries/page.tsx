import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { InquiriesManager } from "@/components/admin/InquiriesManager";
import { getInquiries } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Inquiries · Admin", robots: { index: false } };

export default async function AdminInquiriesPage() {
  const inquiries = await getInquiries();
  return (
    <div>
      <AdminPageHeader
        title="Inquiries"
        description="Every contact submission and project brief, with customer details, requirements, internal notes and status tracking."
      />
      <InquiriesManager initialInquiries={inquiries} />
    </div>
  );
}
