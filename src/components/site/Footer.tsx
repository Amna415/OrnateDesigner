import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/brand/SocialIcons";
import { Logo } from "@/components/brand/Logo";
import { StudioNotesForm } from "@/components/site/StudioNotesForm";
import type { Service, WebsiteSettings } from "@/db/schema";

export function Footer({ settings, services }: { settings: WebsiteSettings; services: Service[] }) {
  const year = new Date().getFullYear();
  const socials = [
    { href: settings.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: settings.tiktok, label: "TikTok", Icon: TikTokIcon },
    { href: settings.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((social) => Boolean(social.href));

  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      <div className="pointer-events-none absolute -top-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-teal/12 blur-[110px]" />
      <div className="shell relative py-20 lg:py-28">
        <div className="grid gap-12 border-b border-white/12 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <p className="eyebrow text-teal-soft">Commissions & collaborations</p>
            <h2 className="display mt-5 max-w-[22ch] text-[2.6rem] text-bone sm:text-[3.4rem] lg:text-[4rem]">
              Let&apos;s compose a space that feels entirely yours.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6">
            <p className="max-w-md text-sm leading-relaxed text-bone/60">
              Share the bones of your project — a floor plan, a photograph, a few notes. We will
              respond with a considered first thought and a clear next step.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">
                Start your project <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
              <Link href="/contact" className="btn btn-light">
                Contact the studio
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.9fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone/55">
              {settings.tagline}. Design-led interiors, architecture and visualisation, detailed with
              care from first sketch to final installation.
            </p>
            <div className="mt-7 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ornate Designs on ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-bone/75 transition-colors hover:border-teal hover:bg-teal hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="eyebrow text-bone/40">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "The studio" },
                { href: "/services", label: "Services" },
                { href: "/projects", label: "Projects" },
                { href: "/quote", label: "Start a project" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-teal-soft">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow text-bone/40">Practice</h3>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-teal-soft"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-bone/40">Studio</h3>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              <li>
                <a href={`mailto:${settings.email}`} className="transition-colors hover:text-teal-soft">
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-teal-soft"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="text-bone/50">{settings.address}</li>
              <li className="text-bone/50">{settings.studioHours}</li>
            </ul>
            <div className="mt-7">
              <p className="eyebrow mb-3 text-bone/40">Studio notes</p>
              <StudioNotesForm />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 pt-7 text-[0.7rem] tracking-wide text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {settings.studioName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <span>Interior Architecture · Design · Visualisation</span>
            <Link href="/admin/login" className="transition-colors hover:text-teal-soft">
              Studio access
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
