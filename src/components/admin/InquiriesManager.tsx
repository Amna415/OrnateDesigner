"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Mail, Phone, Search, Trash2 } from "lucide-react";
import type { Inquiry } from "@/db/schema";
import { adminRequest, Notice, StatusPill } from "@/components/admin/AdminUI";

const STATUSES = ["all", "new", "pending", "contacted", "approved", "completed"];

function formatDate(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function InquiriesManager({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<number | null>(initialInquiries[0]?.id ?? null);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return inquiries.filter((inquiry) => {
      if (status !== "all" && inquiry.status !== status) return false;
      if (!term) return true;
      return [inquiry.fullName, inquiry.email, inquiry.reference, inquiry.service, inquiry.location]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [inquiries, status, query]);

  async function updateStatus(inquiry: Inquiry, nextStatus: string) {
    setBusyId(inquiry.id);
    setError("");
    try {
      const updated = await adminRequest<Inquiry>(`/api/inquiries/${inquiry.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      setInquiries((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      setFlash(`${inquiry.reference} marked ${nextStatus}.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update the inquiry.");
    } finally {
      setBusyId(null);
    }
  }

  async function saveNotes(inquiry: Inquiry) {
    setBusyId(inquiry.id);
    setError("");
    try {
      const updated = await adminRequest<Inquiry>(`/api/inquiries/${inquiry.id}`, {
        method: "PATCH",
        body: JSON.stringify({ notes: notes[inquiry.id] ?? inquiry.notes }),
      });
      setInquiries((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      setFlash("Studio notes saved.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save notes.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(inquiry: Inquiry) {
    if (!window.confirm(`Delete inquiry ${inquiry.reference}?`)) return;
    setBusyId(inquiry.id);
    try {
      await adminRequest(`/api/inquiries/${inquiry.id}`, { method: "DELETE" });
      setInquiries((current) => current.filter((item) => item.id !== inquiry.id));
      setFlash(`Inquiry ${inquiry.reference} deleted.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the inquiry.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      {flash ? <Notice tone="success">{flash}</Notice> : null}
      {error ? <Notice tone="error">{error}</Notice> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setStatus(item)}
              className={`border px-3 py-1.5 text-[0.6rem] tracking-[0.16em] uppercase transition-colors ${
                status === item ? "border-ink bg-ink text-bone" : "border-ink/15 text-ink/55 hover:border-ink/40"
              }`}
            >
              {item}
              {item !== "all" ? (
                <span className="ml-1.5 opacity-50">
                  {inquiries.filter((inquiry) => inquiry.status === item).length}
                </span>
              ) : null}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 border border-ink/15 bg-white px-3 py-2">
          <Search size={14} className="text-ink/40" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, email, reference"
            aria-label="Search inquiries"
            className="w-56 bg-transparent text-[0.82rem] outline-none placeholder:text-ink/35"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-dashed border-ink/20 bg-white px-6 py-14 text-center">
          <p className="display text-[1.5rem]">No inquiries here yet.</p>
          <p className="mx-auto mt-2 max-w-md text-[0.8rem] text-ink/50">
            Submissions from the contact form and project planner appear in this list instantly,
            ready to be marked as contacted, approved or completed.
          </p>
        </div>
      ) : null}

      <div className="space-y-2">
        {filtered.map((inquiry) => {
          const open = openId === inquiry.id;
          return (
            <article key={inquiry.id} className="border border-ink/12 bg-white">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : inquiry.id)}
                aria-expanded={open}
                className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <StatusPill status={inquiry.status} />
                  <div>
                    <p className="text-[0.86rem] text-ink">{inquiry.fullName}</p>
                    <p className="text-[0.68rem] text-ink/45">
                      {inquiry.reference} · {inquiry.service} · {formatDate(inquiry.createdAt)} ·{" "}
                      {inquiry.source === "quote" ? "Planner" : "Contact"}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  size={16}
                  className={`text-ink/40 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>

              {open ? (
                <div className="grid gap-5 border-t border-ink/10 px-4 py-5 lg:grid-cols-[1.3fr_0.7fr]">
                  <div>
                    <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {[
                        { label: "Email", value: inquiry.email },
                        { label: "Phone", value: inquiry.phone },
                        { label: "Preferred contact", value: inquiry.contactMethod },
                        { label: "Budget", value: inquiry.budget || "Not specified" },
                        { label: "Location", value: inquiry.location || "Not specified" },
                        { label: "Received", value: formatDate(inquiry.createdAt) },
                      ].map((row) => (
                        <div key={row.label}>
                          <dt className="text-[0.56rem] tracking-[0.18em] text-ink/40 uppercase">{row.label}</dt>
                          <dd className="mt-0.5 text-[0.82rem] text-ink/75">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-5 border-t border-ink/10 pt-4">
                      <p className="text-[0.56rem] tracking-[0.18em] text-ink/40 uppercase">Project details</p>
                      <p className="mt-1.5 text-[0.84rem] leading-relaxed whitespace-pre-line text-ink/70">
                        {inquiry.projectDetails}
                      </p>
                    </div>
                    <div className="mt-5">
                      <label
                        htmlFor={`notes-${inquiry.id}`}
                        className="text-[0.56rem] tracking-[0.18em] text-ink/40 uppercase"
                      >
                        Studio notes (internal)
                      </label>
                      <textarea
                        id={`notes-${inquiry.id}`}
                        rows={3}
                        value={notes[inquiry.id] ?? inquiry.notes}
                        onChange={(event) =>
                          setNotes((current) => ({ ...current, [inquiry.id]: event.target.value }))
                        }
                        className="mt-1.5 w-full border border-ink/15 px-3 py-2 text-[0.82rem] outline-none focus:border-teal"
                        placeholder="Call scheduled, site visit booked, scope agreed…"
                      />
                      <button
                        type="button"
                        onClick={() => saveNotes(inquiry)}
                        disabled={busyId === inquiry.id}
                        className="btn btn-ghost mt-2"
                      >
                        Save notes
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-ink/10 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                    <div>
                      <p className="text-[0.56rem] tracking-[0.18em] text-ink/40 uppercase">Update status</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {STATUSES.filter((item) => item !== "all").map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => updateStatus(inquiry, item)}
                            disabled={busyId === inquiry.id || inquiry.status === item}
                            className={`border px-2.5 py-1 text-[0.58rem] tracking-[0.12em] uppercase transition-colors ${
                              inquiry.status === item
                                ? "border-teal bg-teal/10 text-teal-deep"
                                : "border-ink/15 text-ink/55 hover:border-ink/40"
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a
                        href={`mailto:${inquiry.email}?subject=Your%20Ornate%20Designs%20enquiry%20${inquiry.reference}`}
                        className="inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-[0.72rem] text-ink/70 hover:border-ink/40"
                      >
                        <Mail size={13} /> Reply by email
                      </a>
                      <a
                        href={`tel:${inquiry.phone.replace(/\s/g, "")}`}
                        className="inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-[0.72rem] text-ink/70 hover:border-ink/40"
                      >
                        <Phone size={13} /> Call {inquiry.phone}
                      </a>
                      <button
                        type="button"
                        onClick={() => remove(inquiry)}
                        disabled={busyId === inquiry.id}
                        className="inline-flex items-center gap-2 border border-red-200 px-3 py-2 text-[0.72rem] text-red-600 hover:border-red-400"
                      >
                        <Trash2 size={13} /> Delete inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
