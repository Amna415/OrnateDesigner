"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Img } from "@/components/ui/Img";
import type { WebsiteSettings } from "@/db/schema";

export function Hero({ settings, facts }: { settings: WebsiteSettings; facts: { value: string; label: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, reduce ? 1.02 : 1.14]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0]);

  const words = settings.heroHeadline.split(" ");

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-bone"
    >
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-10">
        {settings.heroVideoUrl ? (
          <video
            className="h-full w-full object-cover"
            src={settings.heroVideoUrl}
            poster={settings.heroImage}
            autoPlay
            muted
            loop
            playsInline
            aria-label="Ornate Designs project film"
          />
        ) : (
          <Img src={settings.heroImage} alt="Ornate Designs architectural project" priority />
        )}
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/45 to-ink/92" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_20%,rgba(47,140,146,0.24),transparent_55%)]" />

      <div className="shell relative flex w-full flex-1 flex-col justify-end pt-32 pb-10 sm:pb-14">
        <div className="grid items-end gap-12 lg:grid-cols-[1.45fr_0.55fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="eyebrow flex items-center gap-3 text-teal-soft"
            >
              <span className="inline-block h-px w-10 bg-teal-soft/70" />
              {settings.heroEyebrow}
            </motion.p>

            <h1 className="display mt-6 max-w-[19ch] text-[clamp(2.9rem,7.6vw,6.4rem)]">
              {words.map((word, index) => (
                <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: reduce ? 0 : "112%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1.15,
                      delay: 0.25 + index * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                    {index < words.length - 1 ? "\u00A0" : ""}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.75 }}
              className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-bone/72 sm:text-base"
            >
              {settings.heroSubline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link href="/projects" className="btn btn-primary">
                View the work <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/quote" className="btn btn-light">
                Start a project
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05 }}
            className="hidden border-l border-white/20 pl-6 lg:block"
          >
            <p className="eyebrow text-bone/45">Practice</p>
            <p className="mt-4 text-sm leading-relaxed text-bone/70">
              A design studio for interiors, architecture and image-making. Residential and small
              commercial work, undertaken personally.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 border-b border-teal-soft/60 pb-1 text-[0.68rem] tracking-[0.22em] text-teal-soft uppercase transition-colors hover:text-white"
            >
              The studio <ArrowUpRight size={13} strokeWidth={1.5} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: fade }}
          className="mt-12 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-[repeat(3,minmax(0,1fr))_auto] sm:items-center"
        >
          {facts.map((fact) => (
            <div key={fact.label}>
              <p className="display text-[1.6rem] text-bone">{fact.value}</p>
              <p className="mt-1 text-[0.62rem] tracking-[0.2em] text-bone/45 uppercase">{fact.label}</p>
            </div>
          ))}
          <div className="hidden items-center gap-2 text-[0.6rem] tracking-[0.24em] text-bone/40 uppercase sm:flex">
            Scroll
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25">
              <ArrowDown size={13} strokeWidth={1.4} />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
