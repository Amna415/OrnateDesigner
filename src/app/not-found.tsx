import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-between bg-ink px-5 py-8 text-bone sm:px-10">
      <Logo variant="light" />
      <div className="mx-auto w-full max-w-3xl py-16">
        <p className="eyebrow text-teal-soft">404 · Not found</p>
        <h1 className="display mt-6 text-[clamp(2.6rem,7vw,5rem)] leading-[1.02]">
          This page has moved, or was never drawn.
        </h1>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-bone/55">
          The page you were looking for is not here. Explore the studio&apos;s work, or tell us what
          you were looking for and we will point you in the right direction.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={15} strokeWidth={1.5} /> Back to home
          </Link>
          <Link href="/projects" className="btn btn-light">
            View projects <ArrowUpRight size={15} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
      <p className="text-[0.62rem] tracking-[0.22em] text-bone/30 uppercase">
        Ornate Designs · Interior Architecture & Design
      </p>
    </main>
  );
}
