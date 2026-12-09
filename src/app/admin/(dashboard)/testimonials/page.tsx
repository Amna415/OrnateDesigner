import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { TestimonialsManager } from "@/components/admin/SmallManagers";
import { getTestimonials } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Testimonials · Admin", robots: { index: false } };

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonials(true);
  return (
    <div>
      <AdminPageHeader
        title="Testimonials"
        description="Publish real client words, only with consent. Nothing is written on your behalf."
      />
      <TestimonialsManager initialTestimonials={testimonials} />
    </div>
  );
}
