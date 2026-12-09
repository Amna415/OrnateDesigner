"use client";

import type { ReactNode } from "react";

export function Panel({
  title,
  description,
  children,
  actions,
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <section className="border border-ink/12 bg-white">
      {title ? (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-4">
          <div>
            <h2 className="text-[0.72rem] tracking-[0.2em] text-ink uppercase">{title}</h2>
            {description ? <p className="mt-1 text-[0.75rem] text-ink/45">{description}</p> : null}
          </div>
          {actions}
        </header>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[0.6rem] tracking-[0.2em] text-ink/45 uppercase">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-[0.68rem] leading-relaxed text-ink/40">{hint}</span> : null}
    </label>
  );
}

const inputClass =
  "w-full border border-ink/15 bg-white px-3 py-2.5 text-[0.85rem] text-ink outline-none transition-colors focus:border-teal";

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  id,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  id?: string;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      required={required}
      className={inputClass}
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`${inputClass} resize-y leading-relaxed`}
    />
  );
}

export function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} className={inputClass}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      className="flex items-center gap-3 text-[0.75rem] text-ink/70"
    >
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
          checked ? "bg-teal" : "bg-ink/20"
        }`}
      >
        <span
          className={`absolute h-3.5 w-3.5 rounded-full bg-white transition-all ${
            checked ? "left-[1.15rem]" : "left-[0.2rem]"
          }`}
        />
      </span>
      {label}
    </button>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone: Record<string, string> = {
    new: "border-teal/40 bg-teal/10 text-teal-deep",
    pending: "border-amber-300 bg-amber-50 text-amber-700",
    contacted: "border-blue-300 bg-blue-50 text-blue-700",
    approved: "border-emerald-300 bg-emerald-50 text-emerald-700",
    completed: "border-ink/25 bg-ink text-bone",
    read: "border-ink/25 bg-ink/5 text-ink/60",
    archived: "border-ink/20 bg-ink/5 text-ink/40",
  };
  return (
    <span
      className={`inline-flex border px-2 py-0.5 text-[0.56rem] tracking-[0.16em] uppercase ${
        tone[status] ?? "border-ink/20 bg-ink/5 text-ink/60"
      }`}
    >
      {status}
    </span>
  );
}

export function Notice({
  tone = "info",
  children,
}: {
  tone?: "info" | "success" | "error";
  children: ReactNode;
}) {
  const styles =
    tone === "error"
      ? "border-red-300 bg-red-50 text-red-700"
      : tone === "success"
        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
        : "border-teal/30 bg-teal/5 text-teal-deep";
  return <div className={`border px-4 py-3 text-[0.78rem] leading-relaxed ${styles}`}>{children}</div>;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="border border-dashed border-ink/20 px-6 py-12 text-center">
      <p className="display text-[1.5rem]">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-[0.8rem] leading-relaxed text-ink/50">{body}</p>
    </div>
  );
}

export async function adminRequest<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.error ?? "Request failed. Please try again.");
  }
  return payload.data as T;
}
