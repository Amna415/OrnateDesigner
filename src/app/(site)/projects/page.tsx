import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ProjectExplorer } from "@/components/site/ProjectExplorer";
import { getProjects, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The Ornate Designs portfolio: interior, architecture, landscape and visualisation studies, with clear labelling for concept work and commissioned projects.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const [projects, settings] = await Promise.all([getProjects(), getSettings()]);
  const categories = new Set(projects.map((project) => project.category)).size;

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work, studies and the thinking between."
        description="A selected record of studio work. Every entry states its status — delivered commissions are published only with client consent, and internal studies are labelled as concepts."
        image={projects[2]?.coverImage ?? settings.heroImage}
        imageAlt="Ornate Designs portfolio"
        meta={`${projects.length} entries · ${categories} categories · Updated by the studio`}
      />

      <section className="py-14 lg:py-20">
        <div className="shell">
          <ProjectExplorer projects={projects} />

          <div className="mt-16 grid gap-6 border-t border-ink/12 pt-8 lg:grid-cols-[1.1fr_0.9fr]">
            <p className="text-[0.78rem] leading-relaxed text-ink/50">
              A note on status: entries marked <strong className="font-normal text-ink">Concept</strong>{" "}
              are internal design studies created by Ornate Designs to explore planning, materials
              and atmosphere. They are not commissioned or delivered client work and no client is
              named on them. Delivered projects appear only when the client has agreed to publication.
            </p>
            <div className="flex flex-wrap items-start gap-3 lg:justify-end">
              <Link href="/quote" className="btn btn-primary">
                Commission a project <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Our services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
