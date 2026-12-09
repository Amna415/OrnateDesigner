import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/motion/Reveal";
import { getProjects, getServiceBySlug, getServices } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.tagline || service.description.slice(0, 155),
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} · Ornate Designs`,
      description: service.tagline,
      images: service.imageUrl ? [{ url: service.imageUrl }] : undefined,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [service, services, projects] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getProjects({ limit: 3 }),
  ]);

  if (!service) notFound();

  const others = services.filter((item) => item.id !== service.id).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.tagline}
        image={service.imageUrl}
        imageAlt={service.imageAlt || service.title}
        breadcrumb={[{ href: "/services", label: "Services" }]}
        meta={`Ornate Designs · ${service.title}`}
      />

      <section className="py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <p className="eyebrow text-teal-deep">Overview</p>
            <div className="prose-editorial mt-5 max-w-2xl text-[0.95rem]">
              {service.description
                .split("\n")
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>

            {service.benefits.length > 0 ? (
              <div className="mt-12">
                <p className="eyebrow text-teal-deep">What you receive</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 border-t border-ink/12 pt-3 text-[0.86rem] text-ink/70">
                      <Check size={15} strokeWidth={1.6} className="mt-0.5 shrink-0 text-teal" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {service.process.length > 0 ? (
              <div className="mt-14">
                <p className="eyebrow text-teal-deep">Design process</p>
                <ol className="mt-5">
                  {service.process.map((phase, index) => (
                    <Reveal as="li" key={`${phase.title}-${index}`} delay={index * 0.05} className="grid gap-2 border-t border-ink/12 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-6">
                      <span className="text-[0.62rem] tracking-[0.2em] text-teal-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="display text-[1.35rem]">{phase.title}</h3>
                        <p className="mt-1.5 max-w-xl text-[0.84rem] leading-relaxed text-ink/55">
                          {phase.description}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-ink/12 bg-mist/40 p-6">
              <p className="eyebrow text-teal-deep">Enquire</p>
              <h2 className="display mt-3 text-[1.7rem] leading-tight">
                Discuss {service.title.toLowerCase()} for your space.
              </h2>
              <p className="mt-3 text-[0.82rem] leading-relaxed text-ink/55">
                Send a few details and the studio will reply with a first thought, a scope outline
                and the information we need to quote.
              </p>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href={`/quote?service=${encodeURIComponent(service.title)}`}
                  className="btn btn-primary w-full justify-between"
                >
                  Start a project <ArrowUpRight size={15} strokeWidth={1.5} />
                </Link>
                <Link href="/contact" className="btn btn-ghost w-full justify-center">
                  Ask a question
                </Link>
              </div>
              <div className="mt-6 border-t border-ink/12 pt-4 text-[0.72rem] leading-relaxed text-ink/45">
                Every enquiry is recorded securely with a reference number so nothing is lost.
              </div>
            </div>

            {others.length > 0 ? (
              <div className="mt-8">
                <p className="eyebrow text-ink/40">Other services</p>
                <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                  {others.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="group flex items-center justify-between gap-3 py-3 text-[0.84rem] text-ink/70 transition-colors hover:text-teal-deep"
                      >
                        {item.title}
                        <ArrowUpRight size={13} strokeWidth={1.5} className="opacity-40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {projects.length > 0 ? (
        <section className="bg-mist/45 py-16 lg:py-20">
          <div className="shell">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-teal-deep">Selected work</p>
                <h2 className="display mt-3 text-[2rem] sm:text-[2.5rem]">Where this discipline appears.</h2>
              </div>
              <Link href="/projects" className="btn btn-ghost">
                All projects <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {projects.map((project) => (
                <Link key={project.id} href={`/projects/${project.slug}`} className="group block">
                  <div className="image-zoom aspect-[4/3] overflow-hidden bg-mist">
                    <Img src={project.coverImage} alt={project.coverAlt || project.title} />
                  </div>
                  <p className="mt-3 text-[0.58rem] tracking-[0.2em] text-teal-deep uppercase">
                    {project.category} · {project.status}
                  </p>
                  <h3 className="display mt-1 text-[1.25rem] transition-colors group-hover:text-teal-deep">
                    {project.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
