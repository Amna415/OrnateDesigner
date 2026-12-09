import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { QuoteWizard } from "@/components/forms/QuoteWizard";
import { getServices, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "Share your project with Ornate Designs in five short steps. Every brief is saved securely and answered with a tracking reference.",
  alternates: { canonical: "/quote" },
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, services, settings] = await Promise.all([
    searchParams,
    getServices(),
    getSettings(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Start your project"
        title="Five steps to a clearer brief."
        description="No forms for the sake of forms. Each step helps us understand the space, the scope and how best to reply. It takes a few minutes and you will receive a tracking reference immediately."
        image={settings.heroImage}
        imageAlt="Ornate Designs project"
        meta={`${settings.studioHours} · Replies within 2 working days`}
      />

      <section className="py-16 lg:py-24">
        <div className="shell">
          <QuoteWizard
            services={services.map((item) => ({ title: item.title, tagline: item.tagline }))}
            initialService={service}
          />
        </div>
      </section>
    </>
  );
}
