import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/brand/SocialIcons";
import { serviceOptions, getServices, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ornate Designs about interior design, architecture, visualisation or landscape projects. Every enquiry is recorded with a tracking reference.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  const socials = [
    { href: settings.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: settings.tiktok, label: "TikTok", Icon: TikTokIcon },
    { href: settings.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((social) => Boolean(social.href));

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's begin with a conversation."
        description="Tell us about the space and what you would like it to become. Every serious enquiry receives a considered reply — usually within two working days."
        image={settings.heroImage}
        imageAlt="Ornate Designs studio"
        meta={`${settings.studioHours} · ${settings.address}`}
      />

      <section className="py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p className="eyebrow text-teal-deep">Project enquiry</p>
            <h2 className="display mt-4 max-w-[20ch] text-[2.1rem] sm:text-[2.7rem]">
              A few details, and we will take it from there.
            </h2>
            <div className="mt-10">
              <ContactForm services={serviceOptions(services)} />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-ink p-7 text-bone sm:p-8">
              <p className="eyebrow text-teal-soft">Studio</p>
              <div className="mt-6 space-y-5 text-sm">
                <a href={`mailto:${settings.email}`} className="flex items-start gap-3 text-bone/80 transition-colors hover:text-teal-soft">
                  <Mail size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-teal-soft" />
                  <span>
                    <span className="block text-[0.58rem] tracking-[0.22em] text-bone/40 uppercase">Email</span>
                    {settings.email}
                  </span>
                </a>
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="flex items-start gap-3 text-bone/80 transition-colors hover:text-teal-soft">
                  <Phone size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-teal-soft" />
                  <span>
                    <span className="block text-[0.58rem] tracking-[0.22em] text-bone/40 uppercase">Telephone</span>
                    {settings.phone}
                  </span>
                </a>
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-bone/80 transition-colors hover:text-teal-soft"
                >
                  <MessageCircle size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-teal-soft" />
                  <span>
                    <span className="block text-[0.58rem] tracking-[0.22em] text-bone/40 uppercase">WhatsApp</span>
                    {settings.whatsapp}
                  </span>
                </a>
                <div className="flex items-start gap-3 text-bone/70">
                  <MapPin size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-teal-soft" />
                  <span>
                    <span className="block text-[0.58rem] tracking-[0.22em] text-bone/40 uppercase">Studio visits</span>
                    {settings.address}
                  </span>
                </div>
                <div className="flex items-start gap-3 text-bone/70">
                  <Clock size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-teal-soft" />
                  <span>
                    <span className="block text-[0.58rem] tracking-[0.22em] text-bone/40 uppercase">Hours</span>
                    {settings.studioHours}
                  </span>
                </div>
              </div>

              <div className="mt-8 border-t border-white/12 pt-5">
                <p className="text-[0.58rem] tracking-[0.22em] text-bone/40 uppercase">Follow</p>
                <div className="mt-3 flex gap-2">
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
            </div>

            <div className="border border-ink/15 bg-mist/40 p-7">
              <p className="eyebrow text-teal-deep">Prefer the guided route?</p>
              <p className="mt-3 text-[0.84rem] leading-relaxed text-ink/60">
                The project planner walks through service, scope, budget and contact details in five
                short steps — useful if you would like a clearer scope before we speak.
              </p>
              <Link href="/quote" className="btn btn-dark mt-5 w-full justify-between">
                Open the project planner <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </div>

            <div className="border-t border-ink/15 pt-5">
              <p className="eyebrow text-ink/40">Good to know</p>
              <ul className="mt-3 space-y-2 text-[0.78rem] leading-relaxed text-ink/55">
                <li>· We reply to every genuine enquiry, even if we cannot take the project.</li>
                <li>· Budgets are discussed openly at the first conversation.</li>
                <li>· Concept or feasibility work can be commissioned on its own.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
