import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/brand/Logo";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio Access",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const [{ next }, settings] = await Promise.all([searchParams, getSettings()]);

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        {settings.heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={settings.heroImage}
            alt="Ornate Designs studio"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="relative flex h-full flex-col justify-between p-12 text-bone">
          <Logo variant="light" />
          <div>
            <p className="eyebrow text-teal-soft">Private studio area</p>
            <h2 className="display mt-5 max-w-[18ch] text-[3rem] leading-[1.05]">
              Everything on the website, managed here.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/55">
              Projects, services, inquiries, testimonials, media and the words on every page — all
              controlled from one dashboard.
            </p>
          </div>
          <p className="text-[0.62rem] tracking-[0.22em] text-bone/35 uppercase">
            Authorised access only · Ornate Designs
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center bg-bone px-6 py-14 sm:px-12 lg:px-16">
        <div className="mb-10 flex items-center justify-between lg:hidden">
          <Logo />
        </div>
        <LoginForm next={next} />
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 text-[0.66rem] tracking-[0.2em] text-ink/45 uppercase transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} strokeWidth={1.5} /> Back to website
        </Link>
      </div>
    </div>
  );
}
