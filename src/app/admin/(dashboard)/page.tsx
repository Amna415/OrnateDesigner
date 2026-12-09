import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FolderOpen, Inbox, Layers, Mail, MessageSquareQuote } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { Panel, StatusPill } from "@/components/admin/AdminUI";
import { getDashboardStats, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

function formatDate(value: Date | string) {
  return new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default async function AdminDashboardPage() {
  const [stats, settings] = await Promise.all([getDashboardStats(), getSettings()]);

  const cards = [
    { label: "Total inquiries", value: stats.inquiries, detail: `${stats.newInquiries} new`, Icon: Inbox, href: "/admin/inquiries" },
    { label: "Projects", value: stats.projects, detail: `${stats.publishedProjects} published`, Icon: FolderOpen, href: "/admin/projects" },
    { label: "Services", value: stats.services, detail: "Live disciplines", Icon: Layers, href: "/admin/services" },
    { label: "Testimonials", value: stats.testimonials, detail: "Consent-based", Icon: MessageSquareQuote, href: "/admin/testimonials" },
    { label: "Studio messages", value: stats.messages, detail: "Notes & messages", Icon: Mail, href: "/admin/messages" },
  ];

  const totalByStatus = stats.byStatus.reduce((total, row) => total + row.count, 0) || 1;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Studio overview"
        description={`Everything published on ${settings.studioName} — projects, services, inquiries and content — is managed from here.`}
        action={
          <Link href="/" target="_blank" className="btn btn-dark">
            View website <ArrowUpRight size={15} strokeWidth={1.5} />
          </Link>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {cards.map(({ label, value, detail, Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="group border border-ink/12 bg-white p-4 transition-colors hover:border-teal/50"
          >
            <div className="flex items-start justify-between">
              <Icon size={17} strokeWidth={1.4} className="text-teal-deep" />
              <ArrowUpRight size={13} className="text-ink/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <p className="display mt-4 text-[2rem] leading-none">{value}</p>
            <p className="mt-1.5 text-[0.62rem] tracking-[0.16em] text-ink/45 uppercase">{label}</p>
            <p className="mt-0.5 text-[0.68rem] text-ink/35">{detail}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <Panel title="Recent inquiries" description="Latest submissions from the contact form and project planner.">
          {stats.recent.length === 0 ? (
            <p className="py-8 text-center text-[0.8rem] text-ink/45">
              No inquiries yet. New submissions appear here instantly with a tracking reference.
            </p>
          ) : (
            <div className="divide-y divide-ink/8">
              {stats.recent.map((inquiry) => (
                <Link
                  key={inquiry.id}
                  href="/admin/inquiries"
                  className="flex flex-wrap items-center justify-between gap-2 py-3 transition-colors hover:text-teal-deep"
                >
                  <div>
                    <p className="text-[0.84rem] text-ink">{inquiry.fullName}</p>
                    <p className="text-[0.66rem] text-ink/40">
                      {inquiry.service} · {inquiry.reference} · {formatDate(inquiry.createdAt)}
                    </p>
                  </div>
                  <StatusPill status={inquiry.status} />
                </Link>
              ))}
            </div>
          )}
        </Panel>

        <div className="space-y-5">
          <Panel title="Pipeline">
            {stats.byStatus.length === 0 ? (
              <p className="text-[0.8rem] text-ink/45">Status breakdown appears after the first inquiry.</p>
            ) : (
              <div className="space-y-3">
                {stats.byStatus.map((row) => (
                  <div key={row.status}>
                    <div className="flex items-center justify-between text-[0.68rem]">
                      <span className="tracking-[0.14em] text-ink/55 uppercase">{row.status}</span>
                      <span className="text-ink/45">{row.count}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full bg-ink/8">
                      <div
                        className="h-1.5 bg-teal"
                        style={{ width: `${Math.round((row.count / totalByStatus) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Panel>

          <Panel title="Quick actions">
            <div className="grid gap-2">
              {[
                { href: "/admin/projects", label: "Add or edit a project" },
                { href: "/admin/services", label: "Update service descriptions" },
                { href: "/admin/settings", label: "Edit homepage & contact details" },
                { href: "/admin/media", label: "Upload Cloudinary media" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between border border-ink/12 px-3 py-2.5 text-[0.76rem] text-ink/70 transition-colors hover:border-teal/50 hover:text-ink"
                >
                  {item.label} <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      <Panel title="Content health">
        <div className="grid gap-4 text-[0.78rem] text-ink/60 sm:grid-cols-3">
          <p>
            <span className="block text-[0.58rem] tracking-[0.18em] text-ink/40 uppercase">Studio email</span>
            {settings.email}
          </p>
          <p>
            <span className="block text-[0.58rem] tracking-[0.18em] text-ink/40 uppercase">Phone</span>
            {settings.phone || "Not set"}
          </p>
          <p>
            <span className="block text-[0.58rem] tracking-[0.18em] text-ink/40 uppercase">Last content update</span>
            {formatDate(settings.updatedAt)}
          </p>
        </div>
      </Panel>
    </div>
  );
}
