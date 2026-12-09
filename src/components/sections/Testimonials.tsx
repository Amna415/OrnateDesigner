"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Testimonial } from "@/db/schema";

export function Testimonials({
  testimonials,
  studioQuote,
}: {
  testimonials: Testimonial[];
  studioQuote: string;
}) {
  const [index, setIndex] = useState(0);
  const published = testimonials.filter((item) => item.published);
  const hasTestimonials = published.length > 0;
  const current = hasTestimonials ? published[index % published.length] : null;
  const move = (direction: number) =>
    setIndex((value) => (value + direction + published.length) % Math.max(published.length, 1));

  return (
    <section className="border-y border-ink/10 bg-bone py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.62fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow text-teal-deep">In their words</p>
          <h2 className="display mt-5 text-[2.4rem] sm:text-[3rem]">
            {hasTestimonials ? "Client perspective." : "The studio's own measure."}
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/55">
            {hasTestimonials
              ? "Published only with our clients' consent, in their own words."
              : "Client testimonials appear here as they are shared with consent. Until then, the principle we design by:"}
          </p>
          {hasTestimonials ? (
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition-colors hover:border-teal hover:bg-teal hover:text-white"
              >
                <ArrowLeft size={16} strokeWidth={1.4} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition-colors hover:border-teal hover:bg-teal hover:text-white"
              >
                <ArrowRight size={16} strokeWidth={1.4} />
              </button>
              <span className="ml-2 text-[0.66rem] tracking-[0.2em] text-ink/45">
                {String(index + 1).padStart(2, "0")} / {String(published.length).padStart(2, "0")}
              </span>
            </div>
          ) : null}
        </div>

        <div className="relative min-h-[18rem]">
          <span aria-hidden="true" className="display absolute -top-10 right-0 text-[8rem] leading-none text-teal/15">
            &rdquo;
          </span>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current ? current.id : "studio"}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <p className="display text-[1.6rem] leading-[1.35] text-ink sm:text-[2.05rem]">
                {current ? current.quote : studioQuote}
              </p>
              <footer className="mt-8 flex items-center gap-4 border-t border-ink/12 pt-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal/12 text-sm tracking-[0.1em] text-teal-deep">
                  {(current ? current.name : "Ornate Designs").slice(0, 1)}
                </span>
                <div>
                  <p className="text-sm text-ink">{current ? current.name : "Ornate Designs"}</p>
                  <p className="text-[0.66rem] tracking-[0.18em] text-ink/45 uppercase">
                    {current ? current.role || "Client" : "Design philosophy"}
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
