import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Img } from "@/components/ui/Img";
import { Parallax, Reveal, SplitHeadline, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getProjects, getServices, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Studio",
  description:
    "Ornate Designs is a design studio working across interior design, architecture, exterior design, landscape and 3D visualisation. Our story, philosophy and approach.",
  alternates: { canonical: "/about" },
};

const APPROACH = [
  "A written brief, agreed before drawing begins",
  "A measured survey of what exists",
  "Two or three clear design directions, never one forced answer",
  "Material and lighting samples you can hold",
  "Documented costs and variations before work starts",
  "On-site review at the moments that matter",
];

export default async function AboutPage() {
  const [settings, services, projects] = await Promise.all([
    getSettings(),
    getServices(),
    getProjects(),
  ]);

  const image = projects[0]?.coverImage ?? settings.heroImage;
  const secondImage = projects[1]?.coverImage ?? projects[2]?.coverImage ?? settings.heroImage;

  return (
    <>
      <PageHero
        eyebrow="The studio"
        title="A practice built on attention."
        description={settings.tagline}
        image={image}
        imageAlt="Ornate Designs project imagery"
        meta={`${settings.studioName} · ${settings.address}`}
      />

      <section className="py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="eyebrow text-teal-deep">Our story</p>
            <SplitHeadline
              as="h2"
              text={settings.introTitle || "Design that begins with listening."}
              className="display mt-5 max-w-[22ch] text-[2.3rem] sm:text-[3rem]"
            />
            <div className="prose-editorial mt-7 max-w-2xl text-[0.95rem]">
              {settings.aboutStory
                .split("\n")
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              <p>{settings.introBody}</p>
            </div>
          </div>
          <Reveal className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-mist">
              <Img src={secondImage} alt="Interior study by Ornate Designs" />
            </div>
            <div className="mt-6 border-l-2 border-teal pl-5">
              <p className="text-[0.8rem] leading-relaxed text-ink/60">
                We work across interiors, architecture, landscape and visualisation — so the plan,
                the materials and the light are decided together.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist/40 py-16 lg:py-20">
        <div className="shell grid gap-10 md:grid-cols-2 md:gap-16">
          {[
            { label: "Vision", body: settings.vision },
            { label: "Mission", body: settings.mission },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08} className="border-t border-ink/20 pt-6">
              <p className="eyebrow text-teal-deep">{item.label}</p>
              <p className="display mt-4 text-[1.5rem] leading-snug text-ink sm:text-[1.75rem]">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <Parallax strength={50} className="relative min-h-[22rem] lg:min-h-[34rem]">
            <div className="absolute inset-0 h-[120%] -top-[10%]">
              <Img src={image} alt="Architectural study" />
            </div>
          </Parallax>
          <div className="flex items-center bg-ink px-6 py-16 text-bone sm:px-12 lg:px-16 lg:py-24">
            <div>
              <p className="eyebrow text-teal-soft">Philosophy</p>
              <p className="display mt-6 text-[1.7rem] leading-[1.35] text-bone sm:text-[2.2rem]">
                “{settings.philosophy}”
              </p>
              <p className="mt-7 max-w-md text-sm leading-relaxed text-bone/55">
                Ornament, to us, is not decoration. It is the deliberate resolution of junctions,
                thresholds and light — the parts of a space you feel before you notice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow text-teal-deep">Our approach</p>
            <SplitHeadline as="h2" text="Clear, collaborative, documented." className="display mt-5 max-w-[16ch] text-[2.3rem] sm:text-[2.9rem]" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/55">{settings.approach}</p>
          </div>
          <Stagger className="grid gap-px border border-ink/12 sm:grid-cols-2">
            {APPROACH.map((item, index) => (
              <StaggerItem
                key={item}
                className="flex items-start gap-4 border-b border-ink/10 p-6 last:border-b-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <span className="mt-0.5 text-[0.6rem] tracking-[0.2em] text-teal-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[0.86rem] leading-relaxed text-ink/70">{item}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-mist/45 py-20 lg:py-24">
        <div className="shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-teal-deep">Practice areas</p>
              <h2 className="display mt-4 text-[2.2rem] sm:text-[2.8rem]">Eight disciplines, one conversation.</h2>
            </div>
            <Link href="/services" className="btn btn-ghost">
              All services <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="mt-10 grid gap-px border border-ink/12 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between gap-6 border-b border-ink/10 bg-bone/60 p-6 transition-colors last:border-b-0 hover:bg-bone sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0"
              >
                <span className="text-[0.6rem] tracking-[0.2em] text-ink/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display text-[1.3rem] leading-tight transition-colors group-hover:text-teal-deep">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[0.76rem] leading-relaxed text-ink/50">{service.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="shell">
          <p className="eyebrow text-teal-deep">The people</p>
          {settings.team.length > 0 ? (
            <>
              <h2 className="display mt-5 max-w-[20ch] text-[2.3rem] sm:text-[3rem]">
                The people behind the drawings.
              </h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {settings.team.map((member) => (
                  <Reveal key={`${member.name}-${member.role}`}>
                    <div className="aspect-[4/5] overflow-hidden bg-mist">
                      <Img src={member.imageUrl} alt={member.name || member.role} />
                    </div>
                    <h3 className="display mt-4 text-[1.4rem]">{member.name || member.role}</h3>
                    <p className="mt-1 text-[0.64rem] tracking-[0.2em] text-teal-deep uppercase">
                      {member.role}
                    </p>
                    {member.bio ? (
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/55">{member.bio}</p>
                    ) : null}
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-6 grid gap-8 border-t border-ink/15 pt-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <h2 className="display max-w-[18ch] text-[2.3rem] leading-tight sm:text-[2.8rem]">
                A small studio, by intention.
              </h2>
              <div>
                <p className="text-[0.92rem] leading-relaxed text-ink/60">
                  Ornate Designs is deliberately compact: design is led personally, drawings are
                  made in-house, and a limited number of projects run at any one time. Team profiles
                  are published here once the studio adds them — the dashboard controls this section,
                  so no names, roles or portraits are ever invented on the website.
                </p>
                <Link href="/contact" className="btn btn-dark mt-7">
                  Speak with the studio <ArrowUpRight size={15} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
