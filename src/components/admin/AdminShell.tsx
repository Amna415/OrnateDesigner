"use client";

import {
  ArrowUpRight,
  FolderOpen,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Layers,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";

const NAV = [
  { href: "/admin", label: "Overview", Icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", Icon: FolderOpen },
  { href: "/admin/services", label: "Services", Icon: Layers },
  { href: "/admin/inquiries", label: "Inquiries", Icon: Inbox },
  { href: "/admin/testimonials", label: "Testimonials", Icon: MessageSquareQuote },
  { href: "/admin/messages", label: "Messages", Icon: Mail },
  { href: "/admin/media", label: "Media", Icon: ImageIcon },
  { href: "/admin/settings", label: "Website content", Icon: Settings },
];

export function AdminShell({
  children,
  name,
  email,
}: {
  children: ReactNode;
  name: string;
  email: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function signOut() {
    setSigningOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#f2efe9] text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col justify-between bg-ink px-5 py-6 text-bone lg:flex">
        <div>
          <Link href="/admin" aria-label="Ornate Designs dashboard">
            <Logo variant="light" />
          </Link>
          <p className="mt-4 text-[0.55rem] tracking-[0.24em] text-bone/35 uppercase">Studio dashboard</p>
          <nav className="mt-8 space-y-1">
            {NAV.map(({ href, label, Icon }) => {
              const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 border-l-2 px-3 py-2.5 text-[0.78rem] transition-colors ${
                    active
                      ? "border-teal bg-white/8 text-bone"
                      : "border-transparent text-bone/55 hover:border-white/20 hover:text-bone"
                  }`}
                >
                  <Icon size={15} strokeWidth={1.5} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="space-y-3 border-t border-white/12 pt-4">
          <div className="text-[0.7rem] leading-relaxed text-bone/55">
            <p className="text-bone/85">{name}</p>
            <p className="truncate text-[0.66rem]">{email}</p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between text-[0.68rem] text-bone/50 transition-colors hover:text-teal-soft"
          >
            View website <ArrowUpRight size={13} strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="flex w-full items-center gap-2 border border-white/20 px-3 py-2 text-[0.68rem] tracking-[0.16em] text-bone/70 uppercase transition-colors hover:border-red-400/60 hover:text-red-300"
          >
            <LogOut size={13} strokeWidth={1.5} /> {signingOut ? "Signing out" : "Sign out"}
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/10 bg-bone/95 px-4 py-3 backdrop-blur lg:hidden">
        <Logo compact />
        <div className="flex items-center gap-2">
          <span className="text-[0.6rem] tracking-[0.18em] text-ink/45 uppercase">Studio</span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open dashboard menu"
            className="inline-flex h-10 w-10 items-center justify-center border border-ink/20"
          >
            <Menu size={17} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 bg-ink text-bone lg:hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <Logo variant="light" compact />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dashboard menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25"
            >
              <X size={17} strokeWidth={1.5} />
            </button>
          </div>
          <nav className="mt-4 px-3">
            {NAV.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-white/10 px-2 py-3.5 text-[0.82rem] text-bone/75"
              >
                <Icon size={15} strokeWidth={1.5} /> {label}
              </Link>
            ))}
            <button
              type="button"
              onClick={signOut}
              className="mt-4 flex items-center gap-3 px-2 py-3 text-[0.75rem] tracking-[0.16em] text-red-300 uppercase"
            >
              <LogOut size={14} strokeWidth={1.5} /> Sign out
            </button>
          </nav>
        </div>
      ) : null}

      <div className="lg:pl-60">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </div>
    </div>
  );
}

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[0.58rem] tracking-[0.24em] text-teal-deep uppercase">Ornate Designs · Studio</p>
        <h1 className="display mt-2 text-[2rem] leading-tight sm:text-[2.4rem]">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-[0.8rem] leading-relaxed text-ink/50">{description}</p> : null}
      </div>
      {action}
    </header>
  );
}
