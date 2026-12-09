import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/motion/Reveal";
import { getProjects, getServices, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Interior design, exterior design, architecture, 3D visualisation, landscape, residential, commercial and space planning services from Ornate Designs.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const [settings, services, projects] = await Promise.all([
    getSettings(),
    getServices(),
    getProjects(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Practice"
        title="Design services, considered end to end."
        description="Eight disciplines that work together. Scope can be one room or a whole residence — each service is documented, costed and delivered with the same attention."
        image={projects[1]?.coverImage ?? settings.heroImage}
        imageAlt="Ornate Designs service imagery"
        meta={`${services.length} services · Enquiries replied within 2 working days`}
      />

      <section className="py-16 lg:py-24">
        <div className="shell space-y-16 lg:space-y-24">
          {services.map((service, index) => (
            <Reveal key={service.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="image-zoom aspect-[4/3] overflow-hidden bg-mist">
                  <Img src={service.imageUrl} alt={service.imageAlt || service.title} />
                </div>
                <span className="absolute top-4 left-4 border border-white/40 bg-ink/30 px-3 py-1 text-[0.58rem] tracking-[0.22em] text-white uppercase backdrop-blur">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <p className="eyebrow text-teal-deep">Service</p>
                <h2 className="display mt-4 text-[2.1rem] sm:text-[2.6rem]">{service.title}</h2>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-ink/60">{service.tagline}</p>
                <p className="mt-5 text-[0.88rem] leading-relaxed text-ink/55">
                  {service.description.slice(0, 260)}
                  {service.description.length > 260 ? "…" : ""}
                </p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {service.benefits.slice(0, 4).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-[0.8rem] text-ink/65">
                      <Check size={14} strokeWidth={1.6} className="mt-0.5 shrink-0 text-teal" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/services/${service.slug}`} className="btn btn-dark">
                    Explore {service.title.split(" ")[0]} <ArrowUpRight size={15} strokeWidth={1.5} />
                  </Link>
                  <Link href={`/quote?service=${encodeURIComponent(service.title)}`} className="btn btn-ghost">
                    Enquire
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-bone lg:py-20">
        <div className="shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-teal-soft">Not sure where to start?</p>
            <h2 className="display mt-4 max-w-[24ch] text-[2.1rem] text-bone sm:text-[2.8rem]">
              Tell us the space and the ambition. We will scope the right service.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/quote" className="btn btn-primary">
              Start your project <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
            <Link href="/contact" className="btn btn-light">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
