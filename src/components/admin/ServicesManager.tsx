"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import type { Service } from "@/db/schema";
import { adminRequest, Field, Notice, TextArea, TextInput, Toggle } from "@/components/admin/AdminUI";

type FormState = {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  benefits: string;
  process: string;
  imageUrl: string;
  imageAlt: string;
  sortOrder: string;
  published: boolean;
};

const emptyForm: FormState = {
  title: "",
  slug: "",
  tagline: "",
  description: "",
  benefits: "",
  process: "",
  imageUrl: "",
  imageAlt: "",
  sortOrder: "0",
  published: true,
};

function toForm(service: Service): FormState {
  return {
    title: service.title,
    slug: service.slug,
    tagline: service.tagline,
    description: service.description,
    benefits: service.benefits.join("\n"),
    process: service.process.map((step) => `${step.title} :: ${step.description}`).join("\n"),
    imageUrl: service.imageUrl,
    imageAlt: service.imageAlt,
    sortOrder: String(service.sortOrder),
    published: service.published,
  };
}

function toPayload(form: FormState) {
  return {
    title: form.title,
    slug: form.slug || undefined,
    tagline: form.tagline,
    description: form.description,
    benefits: form.benefits
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    process: form.process
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [title, ...rest] = line.split("::");
        return { title: (title ?? "").trim(), description: rest.join("::").trim() };
      }),
    imageUrl: form.imageUrl,
    imageAlt: form.imageAlt,
    sortOrder: Number(form.sortOrder) || 0,
    published: form.published,
  };
}

export function ServicesManager({ initialServices }: { initialServices: Service[] }) {
  const [services, setServices] = useState(initialServices);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFlash("");
    try {
      if (editingId === "new") {
        const created = await adminRequest<Service>("/api/services", {
          method: "POST",
          body: JSON.stringify(toPayload(form)),
        });
        setServices((current) => [...current, created]);
        setFlash(`“${created.title}” created.`);
      } else if (typeof editingId === "number") {
        const updated = await adminRequest<Service>(`/api/services/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(toPayload(form)),
        });
        setServices((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        setFlash(`“${updated.title}” updated.`);
      }
      setEditingId(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the service.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(service: Service) {
    if (!window.confirm(`Delete “${service.title}”?`)) return;
    setBusyId(service.id);
    try {
      await adminRequest(`/api/services/${service.id}`, { method: "DELETE" });
      setServices((current) => current.filter((item) => item.id !== service.id));
      if (editingId === service.id) setEditingId(null);
      setFlash(`“${service.title}” deleted.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the service.");
    } finally {
      setBusyId(null);
    }
  }

  async function togglePublished(service: Service) {
    setBusyId(service.id);
    try {
      const updated = await adminRequest<Service>(`/api/services/${service.id}`, {
        method: "PATCH",
        body: JSON.stringify({ ...toPayload(toForm(service)), published: !service.published }),
      });
      setServices((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update visibility.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      {flash ? <Notice tone="success">{flash}</Notice> : null}
      {error ? <Notice tone="error">{error}</Notice> : null}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setEditingId("new");
          }}
          className="btn btn-primary"
        >
          <Plus size={15} strokeWidth={1.6} /> New service
        </button>
      </div>

      {editingId !== null ? (
        <form onSubmit={save} className="border border-ink/15 bg-white">
          <header className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
            <h2 className="text-[0.7rem] tracking-[0.2em] uppercase">
              {editingId === "new" ? "New service" : "Edit service"}
            </h2>
            <button type="button" onClick={() => setEditingId(null)} aria-label="Close editor">
              <X size={16} className="text-ink/45" />
            </button>
          </header>
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <Field label="Title *">
              <TextInput value={form.title} onChange={(value) => set("title", value)} required />
            </Field>
            <Field label="Slug" hint="Leave blank to generate from the title.">
              <TextInput value={form.slug} onChange={(value) => set("slug", value)} />
            </Field>
            <Field label="Tagline" className="sm:col-span-2">
              <TextInput value={form.tagline} onChange={(value) => set("tagline", value)} />
            </Field>
            <Field label="Description *" className="sm:col-span-2" hint="Separate paragraphs with a new line.">
              <TextArea value={form.description} onChange={(value) => set("description", value)} rows={6} />
            </Field>
            <Field label="Benefits" hint="One benefit per line.">
              <TextArea value={form.benefits} onChange={(value) => set("benefits", value)} rows={5} />
            </Field>
            <Field label="Process steps" hint="One per line as: Title :: Description">
              <TextArea value={form.process} onChange={(value) => set("process", value)} rows={5} />
            </Field>
            <Field label="Image URL *">
              <TextInput value={form.imageUrl} onChange={(value) => set("imageUrl", value)} placeholder="https://…" />
            </Field>
            <Field label="Image alt text">
              <TextInput value={form.imageAlt} onChange={(value) => set("imageAlt", value)} />
            </Field>
            <Field label="Sort order">
              <TextInput value={form.sortOrder} onChange={(value) => set("sortOrder", value)} type="number" />
            </Field>
            <div className="flex items-end">
              <Toggle checked={form.published} onChange={(value) => set("published", value)} label="Published" />
            </div>
          </div>
          <footer className="flex items-center justify-between gap-3 border-t border-ink/10 px-5 py-4">
            <button type="button" onClick={() => setEditingId(null)} className="btn btn-ghost">Cancel</button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} strokeWidth={1.6} />}
              {saving ? "Saving" : "Save service"}
            </button>
          </footer>
        </form>
      ) : null}

      <div className="space-y-2">
        {services.map((service) => (
          <div
            key={service.id}
            className="flex flex-col gap-3 border border-ink/12 bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.imageUrl || "/images/placeholder.svg"}
                alt=""
                className="h-12 w-16 border border-ink/10 object-cover"
              />
              <div>
                <p className="text-[0.88rem] text-ink">{service.title}</p>
                <p className="text-[0.68rem] text-ink/45">
                  {service.tagline || "—"} · order {service.sortOrder}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`text-[0.6rem] tracking-[0.12em] uppercase ${service.published ? "text-emerald-700" : "text-ink/35"}`}>
                {service.published ? "Live" : "Draft"}
              </span>
              <a
                href={`/services/${service.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink/15 p-2 text-ink/50 hover:border-ink/40"
                aria-label={`View ${service.title}`}
              >
                <ArrowUpRight size={13} />
              </a>
              <button
                type="button"
                onClick={() => togglePublished(service)}
                disabled={busyId === service.id}
                className="border border-ink/15 px-2 py-1 text-[0.6rem] tracking-[0.1em] uppercase hover:border-ink/40"
              >
                {service.published ? "Unpublish" : "Publish"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(toForm(service));
                  setEditingId(service.id);
                }}
                aria-label={`Edit ${service.title}`}
                className="border border-ink/15 p-2 text-ink/60 hover:border-ink/40"
              >
                <Pencil size={13} />
              </button>
              <button
                type="button"
                onClick={() => remove(service)}
                disabled={busyId === service.id}
                aria-label={`Delete ${service.title}`}
                className="border border-ink/15 p-2 text-red-600 hover:border-red-300"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
