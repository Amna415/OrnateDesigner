import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Img } from "@/components/ui/Img";
import { SplitHeadline } from "@/components/motion/Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  breadcrumb,
  meta,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  breadcrumb?: { href: string; label: string }[];
  meta?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 pb-14 text-bone sm:pt-40 sm:pb-20">
      {image ? (
        <>
          <div className="absolute inset-0 -z-10 opacity-45">
            <Img src={image} alt={imageAlt ?? title} priority />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        </>
      ) : null}
      <div className="shell relative">
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-[0.62rem] tracking-[0.2em] text-bone/45 uppercase">
            <Link href="/" className="transition-colors hover:text-teal-soft">
              Home
            </Link>
            {breadcrumb.map((crumb) => (
              <span key={crumb.href} className="flex items-center gap-2">
                <ChevronRight size={11} strokeWidth={1.5} />
                <Link href={crumb.href} className="transition-colors hover:text-teal-soft">
                  {crumb.label}
                </Link>
              </span>
            ))}
          </nav>
        ) : null}
        <p className="eyebrow text-teal-soft">{eyebrow}</p>
        <SplitHeadline
          as="h1"
          text={title}
          className="display mt-5 max-w-[22ch] text-[clamp(2.5rem,6vw,4.6rem)]"
        />
        {description ? (
          <p className="mt-7 max-w-2xl text-[0.95rem] leading-relaxed text-bone/65">{description}</p>
        ) : null}
        {meta ? (
          <p className="mt-8 border-t border-white/15 pt-4 text-[0.64rem] tracking-[0.22em] text-bone/45 uppercase">
            {meta}
          </p>
        ) : null}
      </div>
    </section>
  );
}
