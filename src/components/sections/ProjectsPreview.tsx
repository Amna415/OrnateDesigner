import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/motion/Reveal";
import type { Project } from "@/db/schema";

export function ProjectsPreview({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  const [lead, ...rest] = projects;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <Reveal className="lg:col-span-7" y={40}>
        <Link href={`/projects/${lead.slug}`} className="group block">
          <div className="image-zoom relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
            <Img src={lead.coverImage} alt={lead.coverAlt || lead.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-95" />
            <span className="absolute top-5 left-5 border border-white/35 bg-ink/25 px-3 py-1 text-[0.58rem] tracking-[0.22em] text-white/90 uppercase backdrop-blur">
              {lead.status}
            </span>
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
              <div>
                <p className="text-[0.6rem] tracking-[0.24em] text-white/65 uppercase">
                  {lead.category} · {lead.projectType}
                </p>
                <h3 className="display mt-2 text-[1.9rem] leading-tight sm:text-[2.4rem]">{lead.title}</h3>
              </div>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 transition-all duration-500 group-hover:bg-teal group-hover:border-teal">
                <ArrowUpRight size={17} strokeWidth={1.4} />
              </span>
            </div>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60">{lead.summary}</p>
        </Link>
      </Reveal>

      <div className="flex flex-col gap-8 lg:col-span-5 lg:gap-10">
        {rest.slice(0, 3).map((project, index) => (
          <Reveal key={project.id} delay={0.1 + index * 0.08}>
            <Link href={`/projects/${project.slug}`} className="group grid grid-cols-[7.5rem_1fr] gap-5 sm:grid-cols-[10rem_1fr]">
              <div className="image-zoom aspect-square overflow-hidden bg-mist">
                <Img src={project.coverImage} alt={project.coverAlt || project.title} />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-[0.58rem] tracking-[0.22em] text-teal-deep uppercase">
                  {project.category}
                </p>
                <h3 className="display mt-2 text-[1.35rem] leading-tight transition-colors group-hover:text-teal-deep sm:text-[1.55rem]">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[0.78rem] leading-relaxed text-ink/55">
                  {project.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.6rem] tracking-[0.2em] text-ink/50 uppercase transition-colors group-hover:text-ink">
                  View study <ArrowUpRight size={12} strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
