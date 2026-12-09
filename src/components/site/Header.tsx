"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header({
  announcement,
  email,
  phone,
}: {
  announcement: string;
  email: string;
  phone: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const overlay = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {announcement ? (
        <div className="relative z-[60] bg-teal px-4 py-2 text-center text-[0.66rem] tracking-[0.2em] text-white uppercase">
          {announcement}
        </div>
      ) : null}
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-500 ${
          announcement ? "top-[34px]" : "top-0"
        } ${
          overlay
            ? "bg-transparent py-5 text-white"
            : "border-b border-ink/10 bg-bone/92 py-3 text-ink backdrop-blur-xl"
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          <Link href="/" aria-label="Ornate Designs home" className="group flex items-center">
            <Logo variant={overlay ? "light" : "dark"} />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[0.68rem] tracking-[0.24em] uppercase transition-opacity ${
                    active ? "opacity-100" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/quote"
              className={`hidden items-center gap-2 px-5 py-3 text-[0.64rem] tracking-[0.2em] uppercase transition-all sm:inline-flex ${
                overlay ? "btn btn-light" : "btn btn-dark"
              }`}
            >
              Start a project
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
                overlay ? "border-white/35 text-white" : "border-ink/20 text-ink"
              }`}
            >
              <Menu size={19} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-bone"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="shell flex items-center justify-between py-5">
              <Logo variant="light" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/25"
              >
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>
            <div className="shell flex flex-1 flex-col justify-between pb-10">
              <nav className="mt-8 flex flex-col" aria-label="Mobile">
                {NAV.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 + index * 0.07, duration: 0.6 }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={item.href}
                      className="flex items-baseline justify-between py-5"
                      onClick={() => setOpen(false)}
                    >
                      <span className="display text-[2.4rem] leading-none">{item.label}</span>
                      <span className="text-[0.6rem] tracking-[0.3em] text-teal-soft">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-10 space-y-4"
              >
                <Link
                  href="/quote"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-full justify-between"
                >
                  Start your project
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </Link>
                <div className="flex flex-col gap-1 text-[0.8rem] text-bone/65">
                  <a href={`mailto:${email}`}>{email}</a>
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
