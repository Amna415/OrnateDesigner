import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Img } from "@/components/ui/Img";
import { GalleryLightbox } from "@/components/site/GalleryLightbox";
import { Reveal, SplitHeadline } from "@/components/motion/Reveal";
import { getProjectBySlug, getRelatedProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · Ornate Designs`,
      description: project.summary,
      images: project.coverImage ? [{ url: project.coverImage }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const related = await getRelatedProjects(project);
  const gallery = project.gallery.length
    ? project.gallery
    : [{ url: project.coverImage, alt: project.coverAlt || project.title }];

  const meta = [
    { label: "Category", value: project.category },
    { label: "Discipline", value: project.projectType },
    { label: "Status", value: project.status },
    { label: "Location", value: project.location || "—" },
    { label: "Year", value: project.year ? String(project.year) : "—" },
    { label: "Area", value: project.area || "—" },
  ];

  return (
    <>
      <section className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-ink pt-32 pb-12 text-bone sm:pb-16">
        <div className="absolute inset-0 -z-10">
          <Img src={project.coverImage} alt={project.coverAlt || project.title} priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />
        <div className="shell relative w-full">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[0.6rem] tracking-[0.2em] text-bone/50 uppercase">
            <Link href="/" className="hover:text-teal-soft">Home</Link>
            <ChevronRight size={11} strokeWidth={1.5} />
            <Link href="/projects" className="hover:text-teal-soft">Projects</Link>
            <ChevronRight size={11} strokeWidth={1.5} />
            <span className="text-bone/75">{project.title}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-white/35 bg-ink/25 px-3 py-1 text-[0.58rem] tracking-[0.22em] uppercase backdrop-blur">
              {project.status}
            </span>
            {project.isConcept ? (
              <span className="border border-teal-soft/45 px-3 py-1 text-[0.58rem] tracking-[0.22em] text-teal-soft uppercase">
                Internal study · not a commission
              </span>
            ) : null}
          </div>
          <SplitHeadline
            as="h1"
            text={project.title}
            className="display mt-5 max-w-[20ch] text-[clamp(2.4rem,6vw,4.6rem)]"
          />
          <p className="mt-4 max-w-2xl text-[0.92rem] leading-relaxed text-bone/65">{project.summary}</p>
        </div>
      </section>

      <section className="border-b border-ink/12">
        <div className="shell grid grid-cols-2 divide-ink/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
          {meta.map((item) => (
            <div key={item.label} className="border-b border-ink/10 px-1 py-5 lg:border-b-0 lg:px-5">
              <p className="text-[0.56rem] tracking-[0.22em] text-ink/40 uppercase">{item.label}</p>
              <p className="mt-1.5 text-[0.85rem] text-ink/80">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow text-teal-deep">About this work</p>
            <h2 className="display mt-4 text-[1.9rem] leading-tight sm:text-[2.3rem]">
              The intent behind the composition.
            </h2>
            {project.isConcept ? (
              <p className="mt-5 border-l-2 border-teal pl-4 text-[0.8rem] leading-relaxed text-ink/55">
                This is an internal Ornate Designs study, not a delivered client project. It exists
                to test planning, material and lighting ideas that later inform commissioned work.
              </p>
            ) : null}
          </div>
          <div>
            <div className="prose-editorial max-w-2xl text-[0.95rem]">
              {(project.description || project.summary)
                .split("\n")
                .filter(Boolean)
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>
            {project.clientName ? (
              <p className="mt-6 text-[0.68rem] tracking-[0.2em] text-ink/45 uppercase">
                Client · {project.clientName}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">
                Start a similar project <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/projects" className="btn btn-ghost">
                Back to portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist/40 py-16 lg:py-20">
        <div className="shell">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-teal-deep">Gallery</p>
              <h2 className="display mt-3 text-[1.9rem] sm:text-[2.4rem]">The space, in images.</h2>
            </div>
            <span className="text-[0.62rem] tracking-[0.2em] text-ink/40 uppercase">
              {gallery.length} {gallery.length === 1 ? "image" : "images"}
            </span>
          </div>
          <div className="mt-8">
            <GalleryLightbox images={gallery} title={project.title} />
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="py-16 lg:py-24">
          <div className="shell">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-teal-deep">Continue</p>
                <h2 className="display mt-3 text-[2rem] sm:text-[2.5rem]">Related work.</h2>
              </div>
              <Link href="/projects" className="btn btn-ghost">
                All projects <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((item) => (
                <Reveal key={item.id}>
                  <Link href={`/projects/${item.slug}`} className="group block">
                    <div className="image-zoom aspect-[4/3] overflow-hidden bg-mist">
                      <Img src={item.coverImage} alt={item.coverAlt || item.title} />
                    </div>
                    <p className="mt-3 text-[0.56rem] tracking-[0.2em] text-teal-deep uppercase">
                      {item.category} · {item.status}
                    </p>
                    <h3 className="display mt-1 text-[1.3rem] transition-colors group-hover:text-teal-deep">
                      {item.title}
                    </h3>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
