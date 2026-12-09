"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Img } from "@/components/ui/Img";
import type { Project } from "@/db/schema";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      if (!matchesCategory) return false;
      if (!term) return true;
      return [project.title, project.summary, project.location, project.projectType, project.category]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [projects, category, query]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-ink/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={`border px-4 py-2 text-[0.62rem] tracking-[0.2em] uppercase transition-colors ${
                  active
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/18 text-ink/60 hover:border-ink/50 hover:text-ink"
                }`}
              >
                {item}
                <span className="ml-2 text-[0.55rem] opacity-60">
                  {item === "All"
                    ? projects.length
                    : projects.filter((project) => project.category === item).length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 border-b border-ink/25 pb-2 lg:w-72">
          <Search size={15} strokeWidth={1.5} className="shrink-0 text-ink/40" />
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, types, places"
            className="w-full bg-transparent text-[0.85rem] outline-none placeholder:text-ink/35"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
              <X size={14} strokeWidth={1.5} className="text-ink/45" />
            </button>
          ) : null}
        </div>
      </div>

      <p aria-live="polite" className="mt-5 text-[0.7rem] tracking-[0.16em] text-ink/45 uppercase">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"} shown
        {category !== "All" ? ` · ${category}` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 border border-dashed border-ink/20 px-6 py-16 text-center">
          <p className="display text-[1.7rem]">No projects match that search.</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/55">
            Try a broader term, or clear the filters to see the full portfolio of studio work and
            concept studies.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="btn btn-dark mt-6"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.28) }}
                className={index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <Link href={`/projects/${project.slug}`} className="group block">
                  <div
                    className={`image-zoom relative overflow-hidden bg-mist ${
                      index === 0 ? "aspect-[16/10] lg:aspect-[16/9]" : "aspect-[4/5]"
                    }`}
                  >
                    <Img src={project.coverImage} alt={project.coverAlt || project.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute top-4 left-4 border border-white/40 bg-ink/30 px-3 py-1 text-[0.55rem] tracking-[0.2em] text-white uppercase backdrop-blur">
                      {project.status}
                    </span>
                    <span className="absolute right-4 bottom-4 inline-flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/50 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={16} strokeWidth={1.4} />
                    </span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[0.58rem] tracking-[0.2em] text-teal-deep uppercase">
                        {project.category} · {project.projectType}
                      </p>
                      <h2 className="display mt-1.5 text-[1.45rem] leading-tight transition-colors group-hover:text-teal-deep sm:text-[1.6rem]">
                        {project.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-[0.78rem] leading-relaxed text-ink/55">
                        {project.summary}
                      </p>
                    </div>
                    {project.year ? (
                      <span className="shrink-0 text-[0.7rem] text-ink/40">{project.year}</span>
                    ) : null}
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
