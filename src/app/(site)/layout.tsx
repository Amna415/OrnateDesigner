import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CustomCursor } from "@/components/site/CustomCursor";
import { getServices, getSettings } from "@/lib/data";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.studioName,
    description: settings.seoDescription,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ornatedesigns.pk",
    image: settings.ogImage || settings.heroImage,
    email: settings.email,
    telephone: settings.phone,
    areaServed: "Pakistan",
    sameAs: [settings.instagram, settings.tiktok, settings.facebook].filter(Boolean),
    knowsAbout: services.map((service) => service.title),
  };

  return (
    <div className="flex min-h-screen flex-col bg-bone">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <CustomCursor />
      <Header
        announcement={settings.announcement}
        email={settings.email}
        phone={settings.phone}
      />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} services={services} />
    </div>
  );
}
