import Link from "next/link";
import { ArrowUpRight, Compass, Layers, PenLine, Ruler } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { SocialShowcase } from "@/components/sections/SocialShowcase";
import { Img } from "@/components/ui/Img";
import {
  Counter,
  Marquee,
  Parallax,
  Reveal,
  SplitHeadline,
  Stagger,
  StaggerItem,
} from "@/components/motion/Reveal";
import { getFeaturedProjects, getProjects, getServices, getSettings, getTestimonials } from "@/lib/data";

export const dynamic = "force-dynamic";

const REASONS = [
  {
    Icon: PenLine,
    title: "Led personally",
    body: "The person you meet at the first conversation stays with your project through the drawings, the site and the final styling.",
  },
  {
    Icon: Ruler,
    title: "Detailed to be built",
    body: "Drawings are made for makers. Joinery, services and junctions are resolved before anything is ordered or cut.",
  },
  {
    Icon: Layers,
    title: "One studio, whole scope",
    body: "Interior, exterior, landscape and visualisation sit in a single conversation, so the decisions agree with one another.",
  },
  {
    Icon: Compass,
    title: "Honest budgets",
    body: "We agree scope and cost early, present options rather than surprises, and document every variation before it happens.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Listen & document",
    body: "A long first conversation and a measured survey. We record how you live or work, what must stay and what must change.",
  },
  {
    step: "02",
    title: "Interpret",
    body: "The brief is written back to you in plain language, with priorities, constraints and a realistic investment range.",
  },
  {
    step: "03",
    title: "Resolve",
    body: "Two or three clear spatial directions are presented with materials and lighting, then developed into detailed drawings.",
  },
  {
    step: "04",
    title: "Visualise",
    body: "Photoreal renders and samples let you experience the atmosphere before a wall is built or a piece is made.",
  },
  {
    step: "05",
    title: "Deliver",
    body: "We coordinate makers and contractors, review work on site, and style the space before handover.",
  },
];

export default async function HomePage() {
  const [settings, services, featured, projects, testimonials] = await Promise.all([
    getSettings(),
    getServices(),
    getFeaturedProjects(),
    getProjects(),
    getTestimonials(),
  ]);

  const categories = Array.from(new Set(projects.map((project) => project.category)));
  const facts = settings.stats.length
    ? settings.stats
    : [
        { value: String(services.length).padStart(2, "0"), label: "Design disciplines" },
        { value: String(projects.length).padStart(2, "0"), label: "Projects & studies" },
        { value: String(categories.length).padStart(2, "0"), label: "Project categories" },
      ];

  const marquee = (services.length ? services.map((service) => service.title) : ["Interior Design", "Architecture", "Visualisation"]);

  return (
    <>
      <Hero settings={settings} facts={facts} />
      <Marquee items={marquee} />

      {/* Introduction */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative">
            <Reveal className="relative z-10 w-[86%]">
              <div className="aspect-[4/5] overflow-hidden bg-mist">
                <Img
                  src={projects[0]?.coverImage ?? services[0]?.imageUrl}
                  alt="Ornate Designs studio work"
                />
              </div>
            </Reveal>
            <Parallax strength={40} className="absolute -right-2 bottom-[-3rem] hidden w-[46%] sm:block">
              <div className="aspect-square overflow-hidden border-[10px] border-bone bg-mist">
                <Img
                  src={projects[1]?.coverImage ?? services[1]?.imageUrl}
                  alt="Interior detail study by Ornate Designs"
                />
              </div>
            </Parallax>
            <div className="absolute -left-2 top-6 hidden -rotate-90 text-[0.55rem] tracking-[0.4em] text-ink/35 uppercase lg:block">
              Ornate Designs · Studio
            </div>
          </div>

          <div className="lg:pt-6">
            <p className="eyebrow text-teal-deep">The studio</p>
            <SplitHeadline
              as="h2"
              text={settings.introTitle || "Design that begins with listening."}
              className="display mt-5 max-w-[20ch] text-[2.3rem] sm:text-[3rem] lg:text-[3.4rem]"
            />
            <div className="prose-editorial mt-7 max-w-xl text-[0.95rem]">
              {(settings.introBody || "").split("\n").filter(Boolean).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 border-l-2 border-teal pl-5 text-[0.92rem] leading-relaxed text-ink/70 italic">
              “{settings.philosophy}”
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/about" className="btn btn-dark">
                Inside the studio <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[0.68rem] tracking-[0.2em] uppercase transition-colors hover:border-teal hover:text-teal-deep"
              >
                Our disciplines
                <ArrowUpRight size={14} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live studio counts */}
      <section className="border-y border-ink/10">
        <div className="shell grid divide-ink/10 sm:grid-cols-3 sm:divide-x">
          {[
            { value: services.length, label: "Design disciplines", note: "From interiors to visualisation" },
            { value: projects.length, label: "Projects & studies", note: "Concept work clearly labelled" },
            { value: categories.length, label: "Project categories", note: "Residential, commercial & landscape" },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08} className="flex items-baseline gap-5 border-b border-ink/10 py-8 sm:border-b-0 sm:px-8 sm:first:pl-0">
              <p className="display text-[3rem] leading-none text-teal-deep sm:text-[3.4rem]">
                <Counter value={item.value} />
              </p>
              <div>
                <p className="text-[0.68rem] tracking-[0.2em] text-ink uppercase">{item.label}</p>
                <p className="mt-1 text-[0.74rem] text-ink/45">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-mist/45 py-20 lg:py-28">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 pb-12 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-teal-deep">Practice</p>
              <SplitHeadline
                as="h2"
                text="What we design."
                className="display mt-5 text-[2.5rem] sm:text-[3.2rem]"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/55">
              Eight disciplines, one studio. Most projects draw on two or three of them — a home, for
              instance, begins with planning, continues through interior and landscape, and is
              presented in visualisation.
            </p>
          </div>
          <ServiceIndex services={services} />
          <div className="mt-10">
            <Link href="/services" className="btn btn-ghost">
              All services <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="py-20 lg:py-28">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 pb-12 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-teal-deep">Selected work</p>
              <SplitHeadline
                as="h2"
                text="Studies in light, material and proportion."
                className="display mt-5 max-w-[24ch] text-[2.4rem] sm:text-[3.1rem] lg:text-[3.5rem]"
              />
            </div>
            <Link href="/projects" className="btn btn-ghost">
              All projects <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </div>
          <ProjectsPreview projects={featured.length ? featured : projects.slice(0, 4)} />
          <p className="mt-10 max-w-2xl border-t border-ink/12 pt-5 text-[0.74rem] leading-relaxed text-ink/45">
            Transparency note: items labelled “Concept” are internal design studies made by the
            studio, not commissioned client work. Delivered projects are published only with client
            permission and are labelled with their status.
          </p>
        </div>
      </section>

      {/* Why */}
      <section className="relative overflow-hidden bg-ink py-20 text-bone lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-teal/12 blur-[120px]" />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="eyebrow text-teal-soft">Why Ornate</p>
              <SplitHeadline
                as="h2"
                text="A quieter way to build something enduring."
                className="display mt-5 max-w-[18ch] text-[2.4rem] text-bone sm:text-[3rem]"
              />
              <p className="mt-6 max-w-md text-sm leading-relaxed text-bone/55">
                We are a small studio by choice. Fewer projects at once means closer attention,
                better drawings and a calmer experience for the people we design for.
              </p>
              <Link href="/quote" className="btn btn-primary mt-8">
                Discuss a project <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
            <Stagger className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {REASONS.map(({ Icon, title, body }) => (
                <StaggerItem key={title} className="border-l border-white/15 pl-5">
                  <Icon size={22} strokeWidth={1.2} className="text-teal-soft" />
                  <h3 className="display mt-4 text-[1.45rem] text-bone">{title}</h3>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-bone/55">{body}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-teal-deep">Method</p>
            <SplitHeadline as="h2" text="Our design process." className="display mt-5 text-[2.4rem] sm:text-[3rem]" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/55">{settings.approach}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">
                Begin step one <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <ol className="relative">
            {PROCESS.map((phase, index) => (
              <Reveal as="li" key={phase.step} delay={index * 0.06} className="group relative border-t border-ink/15 py-7 last:border-b">
                <div className="grid gap-3 sm:grid-cols-[4rem_1fr] sm:gap-6">
                  <span className="display text-[1.3rem] text-teal">{phase.step}</span>
                  <div>
                    <h3 className="display text-[1.6rem] transition-colors group-hover:text-teal-deep">
                      {phase.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-[0.86rem] leading-relaxed text-ink/55">{phase.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials testimonials={testimonials} studioQuote={settings.philosophy} />
      <SocialShowcase settings={settings} projects={projects} />

      {/* CTA */}
      <section className="relative overflow-hidden bg-teal py-20 text-white lg:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_70%,white,transparent_35%)]" />
        <div className="shell relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-white/70">New commissions</p>
            <SplitHeadline
              as="h2"
              text="Start with a conversation."
              className="display mt-5 max-w-[18ch] text-[2.8rem] text-white sm:text-[3.6rem] lg:text-[4.3rem]"
            />
          </div>
          <div className="flex w-full max-w-md flex-col gap-4">
            <p className="text-sm leading-relaxed text-white/80">
              Tell us about the space, the people and the ambition. We reply to every serious
              enquiry with a first thought and a clear next step.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/quote" className="btn bg-ink text-bone hover:bg-charcoal">
                Start your project <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/contact" className="btn btn-light">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
