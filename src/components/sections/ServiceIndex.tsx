"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Img } from "@/components/ui/Img";
import type { Service } from "@/db/schema";

export function ServiceIndex({ services }: { services: Service[] }) {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const current = active !== null ? services[active] : null;

  return (
    <div className="relative grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
      <div className="border-t border-ink/15">
        {services.map((service, index) => (
          <Link
            key={service.id}
            href={`/services/${service.slug}`}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
            className="group relative flex items-center gap-4 border-b border-ink/15 py-6 sm:gap-8 sm:py-7"
          >
            <span className="w-8 text-[0.6rem] tracking-[0.2em] text-ink/40">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="display flex-1 text-[1.7rem] transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-teal-deep sm:text-[2.2rem] lg:text-[2.5rem]">
              {service.title}
            </span>
            <span className="hidden max-w-[15rem] text-right text-[0.75rem] leading-relaxed text-ink/50 xl:block">
              {service.tagline}
            </span>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-all duration-500 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
              <ArrowUpRight size={16} strokeWidth={1.4} />
            </span>
          </Link>
        ))}
      </div>

      <div className="relative hidden lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-mist">
            <AnimatePresence mode="wait">
              {current ? (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Img src={current.imageUrl} alt={current.imageAlt || current.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 right-5 text-[0.7rem] tracking-[0.18em] text-white/85 uppercase">
                    {current.title}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col justify-between border border-ink/15 bg-mist/50 p-6"
                >
                  <span className="eyebrow text-teal-deep">Eight disciplines</span>
                  <p className="display text-[1.6rem] leading-snug text-ink/75">
                    Hover a discipline to see how it looks in practice.
                  </p>
                  <span className="text-[0.66rem] tracking-[0.2em] text-ink/40 uppercase">
                    Ornate Designs · Studio
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
