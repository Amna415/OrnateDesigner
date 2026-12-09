import { ArrowUpRight } from "lucide-react";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/brand/SocialIcons";
import { Img } from "@/components/ui/Img";
import { Reveal } from "@/components/motion/Reveal";
import type { Project, WebsiteSettings } from "@/db/schema";

export function SocialShowcase({
  settings,
  projects,
}: {
  settings: WebsiteSettings;
  projects: Project[];
}) {
  const tiles = projects.slice(0, 3);
  const channels = [
    {
      label: "Instagram",
      handle: "@ornatedesigns.pk",
      href: settings.instagram,
      Icon: InstagramIcon,
      note: "Project imagery, process and details",
    },
    {
      label: "TikTok",
      handle: "@ornatedesigns.pk",
      href: settings.tiktok,
      Icon: TikTokIcon,
      note: "Walkthroughs and site moments",
    },
    {
      label: "Facebook",
      handle: "Ornate Designs",
      href: settings.facebook,
      Icon: FacebookIcon,
      note: "Studio updates and enquiries",
    },
  ].filter((channel) => Boolean(channel.href));

  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-bone lg:py-28">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-teal/15 blur-[100px]" />
      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-teal-soft">In the feed</p>
            <h2 className="display mt-5 max-w-[20ch] text-[2.4rem] sm:text-[3.1rem] lg:text-[3.6rem]">
              Follow the studio, as it happens.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-bone/55">
            New drawings, site visits and finished spaces are shared on our official channels.
            Imagery below is studio work; the live feed lives on each platform.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {tiles.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/5] overflow-hidden bg-ink"
                aria-label={`Ornate Designs on Instagram — ${project.title}`}
              >
                <div className="image-zoom h-full w-full">
                  <Img src={project.coverImage} alt={project.coverAlt || project.title} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[0.56rem] tracking-[0.22em] text-white/60 uppercase">
                      {project.category}
                    </p>
                    <p className="display mt-1 text-[1.25rem] text-white">{project.title}</p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 text-white transition-colors group-hover:border-teal group-hover:bg-teal">
                    <InstagramIcon size={15} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-px border border-white/12 sm:grid-cols-3">
          {channels.map(({ label, handle, href, Icon, note }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-white/12 px-5 py-5 transition-colors last:border-b-0 hover:bg-white/5 sm:border-r sm:border-b-0 sm:last:border-r-0"
            >
              <span className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-teal-soft">
                  <Icon size={16} />
                </span>
                <span>
                  <span className="block text-[0.62rem] tracking-[0.22em] text-bone/45 uppercase">
                    {label}
                  </span>
                  <span className="mt-1 block text-sm text-bone/85">{handle}</span>
                  <span className="mt-0.5 block text-[0.7rem] text-bone/40">{note}</span>
                </span>
              </span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.4}
                className="text-bone/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-soft"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
