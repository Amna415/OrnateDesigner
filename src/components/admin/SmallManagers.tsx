"use client";

import { useState } from "react";
import { Loader2, Pencil, Plus, Save, Star, Trash2, X } from "lucide-react";
import type { ContactMessage, Testimonial } from "@/db/schema";
import {
  adminRequest,
  Field,
  Notice,
  StatusPill,
  TextArea,
  TextInput,
  Toggle,
} from "@/components/admin/AdminUI";

type TestimonialForm = {
  name: string;
  role: string;
  quote: string;
  imageUrl: string;
  rating: string;
  sortOrder: string;
  published: boolean;
};

const emptyTestimonial: TestimonialForm = {
  name: "",
  role: "",
  quote: "",
  imageUrl: "",
  rating: "5",
  sortOrder: "0",
  published: true,
};

export function TestimonialsManager({ initialTestimonials }: { initialTestimonials: Testimonial[] }) {
  const [items, setItems] = useState(initialTestimonials);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<TestimonialForm>(emptyTestimonial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");

  function set<K extends keyof TestimonialForm>(key: K, value: TestimonialForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        name: form.name,
        role: form.role,
        quote: form.quote,
        imageUrl: form.imageUrl,
        rating: Number(form.rating) || 5,
        published: form.published,
        sortOrder: Number(form.sortOrder) || 0,
      };
      if (editingId === "new") {
        const created = await adminRequest<Testimonial>("/api/testimonials", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setItems((current) => [...current, created]);
        setFlash("Testimonial added.");
      } else if (typeof editingId === "number") {
        const updated = await adminRequest<Testimonial>(`/api/testimonials/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setItems((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        setFlash("Testimonial updated.");
      }
      setEditingId(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the testimonial.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: Testimonial) {
    if (!window.confirm(`Delete the testimonial from ${item.name}?`)) return;
    try {
      await adminRequest(`/api/testimonials/${item.id}`, { method: "DELETE" });
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setFlash("Testimonial deleted.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the testimonial.");
    }
  }

  return (
    <div className="space-y-5">
      {flash ? <Notice tone="success">{flash}</Notice> : null}
      {error ? <Notice tone="error">{error}</Notice> : null}
      <Notice>
        Only publish testimonials you have permission to share, with the client&apos;s own wording.
        Until one is published, the website shows the studio&apos;s design philosophy instead.
      </Notice>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setForm(emptyTestimonial);
            setEditingId("new");
          }}
          className="btn btn-primary"
        >
          <Plus size={15} /> Add testimonial
        </button>
      </div>

      {editingId !== null ? (
        <form onSubmit={save} className="border border-ink/15 bg-white">
          <header className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
            <h2 className="text-[0.7rem] tracking-[0.2em] uppercase">Testimonial</h2>
            <button type="button" onClick={() => setEditingId(null)} aria-label="Close editor">
              <X size={16} className="text-ink/45" />
            </button>
          </header>
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <Field label="Client name *">
              <TextInput value={form.name} onChange={(value) => set("name", value)} required />
            </Field>
            <Field label="Role / project">
              <TextInput value={form.role} onChange={(value) => set("role", value)} />
            </Field>
            <Field label="Testimonial *" className="sm:col-span-2">
              <TextArea value={form.quote} onChange={(value) => set("quote", value)} rows={4} />
            </Field>
            <Field label="Client image URL (optional)">
              <TextInput value={form.imageUrl} onChange={(value) => set("imageUrl", value)} />
            </Field>
            <Field label="Rating (1–5)">
              <TextInput value={form.rating} onChange={(value) => set("rating", value)} type="number" />
            </Field>
            <Field label="Sort order">
              <TextInput value={form.sortOrder} onChange={(value) => set("sortOrder", value)} type="number" />
            </Field>
            <div className="flex items-end">
              <Toggle checked={form.published} onChange={(value) => set("published", value)} label="Published" />
            </div>
          </div>
          <footer className="flex justify-end gap-2 border-t border-ink/10 px-5 py-4">
            <button type="button" onClick={() => setEditingId(null)} className="btn btn-ghost">Cancel</button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save
            </button>
          </footer>
        </form>
      ) : null}

      {items.length === 0 ? (
        <div className="border border-dashed border-ink/20 bg-white px-6 py-12 text-center">
          <p className="display text-[1.5rem]">No testimonials published yet.</p>
          <p className="mx-auto mt-2 max-w-md text-[0.8rem] text-ink/50">
            Nothing is invented on the public site. Add real client words here and they will appear
            in the homepage carousel immediately.
          </p>
        </div>
      ) : null}

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col gap-3 border border-ink/12 bg-white p-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <p className="text-[0.86rem] text-ink">{item.name}</p>
                <span className="flex items-center gap-0.5 text-teal">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} size={11} className="fill-teal" />
                  ))}
                </span>
                <span className={`text-[0.58rem] tracking-[0.14em] uppercase ${item.published ? "text-emerald-700" : "text-ink/35"}`}>
                  {item.published ? "Live" : "Draft"}
                </span>
              </div>
              <p className="mt-1 text-[0.66rem] tracking-[0.14em] text-ink/40 uppercase">{item.role || "Client"}</p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/65">“{item.quote}”</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setForm({
                    name: item.name,
                    role: item.role,
                    quote: item.quote,
                    imageUrl: item.imageUrl,
                    rating: String(item.rating),
                    sortOrder: String(item.sortOrder),
                    published: item.published,
                  });
                  setEditingId(item.id);
                }}
                aria-label={`Edit testimonial from ${item.name}`}
                className="border border-ink/15 p-2 text-ink/60 hover:border-ink/40"
              >
                <Pencil size={13} />
              </button>
              <button
                type="button"
                onClick={() => remove(item)}
                aria-label={`Delete testimonial from ${item.name}`}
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

export function MessagesManager({ initialMessages }: { initialMessages: ContactMessage[] }) {
  const [messages, setMessages] = useState(initialMessages);
  const [error, setError] = useState("");

  async function setStatus(message: ContactMessage, status: string) {
    try {
      const updated = await adminRequest<ContactMessage>(`/api/contact-messages/${message.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setMessages((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update the message.");
    }
  }

  async function remove(message: ContactMessage) {
    if (!window.confirm("Delete this message?")) return;
    try {
      await adminRequest(`/api/contact-messages/${message.id}`, { method: "DELETE" });
      setMessages((current) => current.filter((item) => item.id !== message.id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the message.");
    }
  }

  return (
    <div className="space-y-4">
      {error ? <Notice tone="error">{error}</Notice> : null}
      {messages.length === 0 ? (
        <div className="border border-dashed border-ink/20 bg-white px-6 py-12 text-center">
          <p className="display text-[1.5rem]">No messages yet.</p>
          <p className="mx-auto mt-2 max-w-md text-[0.8rem] text-ink/50">
            Studio notes subscriptions and short messages from the footer and contact page will be
            listed here.
          </p>
        </div>
      ) : null}
      {messages.map((message) => (
        <article key={message.id} className="border border-ink/12 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <StatusPill status={message.status} />
              <span className="text-[0.58rem] tracking-[0.16em] text-ink/40 uppercase">{message.kind}</span>
              <a href={`mailto:${message.email}`} className="text-[0.82rem] text-ink hover:text-teal-deep">
                {message.email}
              </a>
            </div>
            <span className="text-[0.66rem] text-ink/40">
              {new Date(message.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
          {message.subject ? <p className="mt-2 text-[0.84rem] text-ink">{message.subject}</p> : null}
          {message.message ? (
            <p className="mt-1 text-[0.8rem] leading-relaxed text-ink/60">{message.message}</p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setStatus(message, "read")}
              disabled={message.status === "read"}
              className="border border-ink/15 px-2.5 py-1 text-[0.58rem] tracking-[0.12em] uppercase hover:border-ink/40"
            >
              Mark read
            </button>
            <button
              type="button"
              onClick={() => setStatus(message, "archived")}
              disabled={message.status === "archived"}
              className="border border-ink/15 px-2.5 py-1 text-[0.58rem] tracking-[0.12em] uppercase hover:border-ink/40"
            >
              Archive
            </button>
            <button
              type="button"
              onClick={() => remove(message)}
              className="border border-red-200 px-2.5 py-1 text-[0.58rem] tracking-[0.12em] text-red-600 uppercase hover:border-red-400"
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
