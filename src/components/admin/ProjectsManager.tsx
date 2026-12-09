"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Loader2, Pencil, Plus, Save, Search, Star, Trash2, X } from "lucide-react";
import type { Project } from "@/db/schema";
import { adminRequest, Field, Notice, Select, TextArea, TextInput, Toggle } from "@/components/admin/AdminUI";
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from "@/lib/constants";

type FormState = {
  title: string;
  slug: string;
  category: string;
  projectType: string;
  location: string;
  status: string;
  year: string;
  area: string;
  clientName: string;
  summary: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  gallery: { url: string; alt: string }[];
  featured: boolean;
  published: boolean;
  isConcept: boolean;
  sortOrder: string;
};

const emptyForm: FormState = {
  title: "",
  slug: "",
  category: "Residential",
  projectType: "Interior Design",
  location: "",
  status: "Concept",
  year: "",
  area: "",
  clientName: "",
  summary: "",
  description: "",
  coverImage: "",
  coverAlt: "",
  gallery: [],
  featured: false,
  published: true,
  isConcept: true,
  sortOrder: "0",
};

function toForm(project: Project): FormState {
  return {
    title: project.title,
    slug: project.slug,
    category: project.category,
    projectType: project.projectType,
    location: project.location,
    status: project.status,
    year: project.year ? String(project.year) : "",
    area: project.area,
    clientName: project.clientName,
    summary: project.summary,
    description: project.description,
    coverImage: project.coverImage,
    coverAlt: project.coverAlt,
    gallery: project.gallery,
    featured: project.featured,
    published: project.published,
    isConcept: project.isConcept,
    sortOrder: String(project.sortOrder),
  };
}

function toPayload(form: FormState) {
  return {
    title: form.title,
    slug: form.slug || undefined,
    category: form.category,
    projectType: form.projectType,
    location: form.location,
    status: form.status,
    year: form.year ? Number(form.year) : null,
    area: form.area,
    clientName: form.clientName,
    summary: form.summary,
    description: form.description,
    coverImage: form.coverImage,
    coverAlt: form.coverAlt,
    gallery: form.gallery.filter((image) => image.url.trim() !== ""),
    featured: form.featured,
    published: form.published,
    isConcept: form.isConcept,
    sortOrder: Number(form.sortOrder) || 0,
  };
}

export function ProjectsManager({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return projects;
    return projects.filter((project) =>
      [project.title, project.category, project.projectType, project.status, project.location]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [projects, query]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function openNew() {
    setForm(emptyForm);
    setEditingId("new");
    setError("");
    setFlash("");
  }

  function openEdit(project: Project) {
    setForm(toForm(project));
    setEditingId(project.id);
    setError("");
    setFlash("");
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFlash("");
    try {
      if (editingId === "new") {
        const created = await adminRequest<Project>("/api/projects", {
          method: "POST",
          body: JSON.stringify(toPayload(form)),
        });
        setProjects((current) => [...current, created]);
        setFlash(`“${created.title}” created.`);
      } else if (typeof editingId === "number") {
        const updated = await adminRequest<Project>(`/api/projects/${editingId}`, {
          method: "PATCH",
          body: JSON.stringify(toPayload(form)),
        });
        setProjects((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        setFlash(`“${updated.title}” updated.`);
      }
      setEditingId(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the project.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(project: Project) {
    if (!window.confirm(`Delete “${project.title}”? This cannot be undone.`)) return;
    setBusyId(project.id);
    setError("");
    try {
      await adminRequest(`/api/projects/${project.id}`, { method: "DELETE" });
      setProjects((current) => current.filter((item) => item.id !== project.id));
      if (editingId === project.id) setEditingId(null);
      setFlash(`“${project.title}” deleted.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the project.");
    } finally {
      setBusyId(null);
    }
  }

  async function togglePublished(project: Project) {
    setBusyId(project.id);
    try {
      const payload = { ...toPayload(toForm(project)), published: !project.published };
      const updated = await adminRequest<Project>(`/api/projects/${project.id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      setProjects((current) => current.map((item) => (item.id === updated.id ? updated : item)));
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 border border-ink/15 bg-white px-3 py-2">
          <Search size={14} className="text-ink/40" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            className="w-56 bg-transparent text-[0.82rem] outline-none placeholder:text-ink/35"
            aria-label="Search projects"
          />
        </div>
        <button type="button" onClick={openNew} className="btn btn-primary">
          <Plus size={15} strokeWidth={1.6} /> New project
        </button>
      </div>

      {editingId !== null ? (
        <form onSubmit={save} className="border border-ink/15 bg-white">
          <header className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
            <h2 className="text-[0.7rem] tracking-[0.2em] uppercase">
              {editingId === "new" ? "New project" : "Edit project"}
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
            <Field label="Category" hint="Type a new category or reuse an existing one.">
              <input
                list="project-categories"
                value={form.category}
                onChange={(event) => set("category", event.target.value)}
                className="w-full border border-ink/15 bg-white px-3 py-2.5 text-[0.85rem] outline-none focus:border-teal"
              />
              <datalist id="project-categories">
                {PROJECT_CATEGORIES.map((category) => (
                  <option key={category} value={category} />
                ))}
              </datalist>
            </Field>
            <Field label="Discipline / project type">
              <TextInput value={form.projectType} onChange={(value) => set("projectType", value)} />
            </Field>
            <Field label="Status">
              <Select value={form.status} onChange={(value) => set("status", value)} options={[...PROJECT_STATUSES]} />
            </Field>
            <Field label="Location">
              <TextInput value={form.location} onChange={(value) => set("location", value)} />
            </Field>
            <Field label="Year">
              <TextInput value={form.year} onChange={(value) => set("year", value)} type="number" />
            </Field>
            <Field label="Area / size">
              <TextInput value={form.area} onChange={(value) => set("area", value)} />
            </Field>
            <Field label="Client name" hint="Only add with the client's permission.">
              <TextInput value={form.clientName} onChange={(value) => set("clientName", value)} />
            </Field>
            <Field label="Sort order">
              <TextInput value={form.sortOrder} onChange={(value) => set("sortOrder", value)} type="number" />
            </Field>
            <Field label="Summary *" className="sm:col-span-2">
              <TextArea value={form.summary} onChange={(value) => set("summary", value)} rows={2} />
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <TextArea value={form.description} onChange={(value) => set("description", value)} rows={6} />
            </Field>
            <Field label="Cover image URL *">
              <TextInput value={form.coverImage} onChange={(value) => set("coverImage", value)} placeholder="https://…" />
            </Field>
            <Field label="Cover alt text">
              <TextInput value={form.coverAlt} onChange={(value) => set("coverAlt", value)} />
            </Field>

            <div className="sm:col-span-2">
              <p className="mb-2 text-[0.6rem] tracking-[0.2em] text-ink/45 uppercase">Gallery images</p>
              <div className="space-y-2">
                {form.gallery.map((image, index) => (
                  <div key={index} className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={image.url}
                      onChange={(event) => {
                        const next = [...form.gallery];
                        next[index] = { ...next[index]!, url: event.target.value };
                        set("gallery", next);
                      }}
                      placeholder="Image URL"
                      className="w-full border border-ink/15 px-3 py-2 text-[0.8rem] outline-none focus:border-teal"
                    />
                    <input
                      value={image.alt}
                      onChange={(event) => {
                        const next = [...form.gallery];
                        next[index] = { ...next[index]!, alt: event.target.value };
                        set("gallery", next);
                      }}
                      placeholder="Alt text"
                      className="w-full border border-ink/15 px-3 py-2 text-[0.8rem] outline-none focus:border-teal sm:w-52"
                    />
                    <button
                      type="button"
                      onClick={() => set("gallery", form.gallery.filter((_, i) => i !== index))}
                      className="border border-ink/15 px-3 py-2 text-[0.7rem] text-red-600 hover:border-red-300"
                      aria-label="Remove gallery image"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => set("gallery", [...form.gallery, { url: "", alt: "" }])}
                  className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-1.5 text-[0.68rem] tracking-[0.12em] uppercase hover:border-ink/50"
                >
                  <Plus size={12} /> Add image
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-5 border-t border-ink/10 pt-4 sm:col-span-2">
              <Toggle checked={form.published} onChange={(value) => set("published", value)} label="Published" />
              <Toggle checked={form.featured} onChange={(value) => set("featured", value)} label="Featured" />
              <Toggle checked={form.isConcept} onChange={(value) => set("isConcept", value)} label="Concept study (not commissioned)" />
            </div>
          </div>
          <footer className="flex items-center justify-between gap-3 border-t border-ink/10 px-5 py-4">
            <button type="button" onClick={() => setEditingId(null)} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} strokeWidth={1.6} />}
              {saving ? "Saving" : "Save project"}
            </button>
          </footer>
        </form>
      ) : null}

      <div className="overflow-x-auto border border-ink/12 bg-white">
        <table className="w-full min-w-[46rem] text-left">
          <thead>
            <tr className="border-b border-ink/10 text-[0.58rem] tracking-[0.18em] text-ink/45 uppercase">
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Flags</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-[0.82rem] text-ink/45">
                  No projects match.
                </td>
              </tr>
            ) : null}
            {filtered.map((project) => (
              <tr key={project.id} className="border-b border-ink/8 last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.coverImage || "/images/placeholder.svg"}
                      alt=""
                      className="h-11 w-16 border border-ink/10 object-cover"
                    />
                    <div>
                      <p className="text-[0.85rem] text-ink">{project.title}</p>
                      <p className="text-[0.66rem] text-ink/40">{project.projectType} · order {project.sortOrder}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-[0.76rem] text-ink/60">{project.category}</td>
                <td className="px-4 py-3 text-[0.76rem] text-ink/60">{project.status}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2 text-[0.6rem] tracking-[0.12em] uppercase">
                    <span className={project.published ? "text-emerald-700" : "text-ink/35"}>
                      {project.published ? "Live" : "Draft"}
                    </span>
                    {project.featured ? <Star size={12} className="fill-teal text-teal" /> : null}
                    {project.isConcept ? <span className="text-ink/40">Concept</span> : null}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <a
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title}`}
                      className="border border-ink/15 p-2 text-ink/50 hover:border-ink/40 hover:text-ink"
                    >
                      <ArrowUpRight size={13} />
                    </a>
                    <button
                      type="button"
                      onClick={() => togglePublished(project)}
                      disabled={busyId === project.id}
                      className="border border-ink/15 px-2 py-1 text-[0.6rem] tracking-[0.1em] uppercase hover:border-ink/40"
                    >
                      {project.published ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(project)}
                      aria-label={`Edit ${project.title}`}
                      className="border border-ink/15 p-2 text-ink/60 hover:border-ink/40 hover:text-ink"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(project)}
                      disabled={busyId === project.id}
                      aria-label={`Delete ${project.title}`}
                      className="border border-ink/15 p-2 text-red-600 hover:border-red-300"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[0.7rem] text-ink/40">
        {projects.length} projects · {projects.filter((project) => project.published).length} published ·{" "}
        {projects.filter((project) => project.isConcept).length} concept studies
      </p>
    </div>
  );
}
