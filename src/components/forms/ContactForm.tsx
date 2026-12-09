"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { BUDGET_RANGES } from "@/lib/constants";

type FieldErrors = Record<string, string>;

const CONTACT_METHODS = ["Email", "Phone", "WhatsApp"] as const;

export function ContactForm({ services }: { services: string[] }) {
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: services[0] ?? "Interior Design",
    budget: "",
    location: "",
    contactMethod: "Email" as (typeof CONTACT_METHODS)[number],
    projectDetails: "",
    companyWebsite: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  function update<K extends keyof typeof values>(key: K, value: (typeof values)[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function validate(): boolean {
    const next: FieldErrors = {};
    if (values.fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email.trim())) next.email = "Enter a valid email.";
    if (!/^[+()\-\s0-9]{7,30}$/.test(values.phone.trim())) next.phone = "Enter a reachable phone number.";
    if (values.projectDetails.trim().length < 20) next.projectDetails = "A little more detail, please (20+ characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!validate()) return;
    setState("loading");
    setMessage("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "contact" }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "We could not send your enquiry.");
      setReference(payload.data?.reference ?? "");
      setState("success");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "success") {
    return (
      <div className="border border-teal/30 bg-teal/5 p-8 sm:p-12">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white">
          <Check size={20} strokeWidth={2} />
        </span>
        <h2 className="display mt-6 text-[2rem] leading-tight sm:text-[2.4rem]">
          Thank you — your enquiry is with the studio.
        </h2>
        <p className="mt-4 max-w-lg text-[0.9rem] leading-relaxed text-ink/60">
          Your message has been recorded securely. A member of the studio will reply using your
          preferred contact method, usually within two working days.
        </p>
        {reference ? (
          <div className="mt-6 border border-ink/15 bg-bone px-5 py-4">
            <p className="text-[0.58rem] tracking-[0.22em] text-ink/45 uppercase">Your reference</p>
            <p className="mt-1 font-mono text-[1.05rem] tracking-[0.12em] text-ink">{reference}</p>
            <p className="mt-1 text-[0.7rem] text-ink/45">Quote this reference in any follow-up.</p>
          </div>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="btn btn-dark">
            Explore the work <ArrowUpRight size={15} strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            onClick={() => {
              setState("idle");
              setValues((current) => ({ ...current, projectDetails: "" }));
            }}
            className="btn btn-ghost"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="label">Full name *</label>
          <input
            id="fullName"
            className="field"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            autoComplete="name"
            required
          />
          {errors.fullName ? <p className="mt-1 text-[0.7rem] text-red-600">{errors.fullName}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="label">Email *</label>
          <input
            id="email"
            type="email"
            className="field"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            required
          />
          {errors.email ? <p className="mt-1 text-[0.7rem] text-red-600">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone *</label>
          <input
            id="phone"
            className="field"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            autoComplete="tel"
            placeholder="+92 300 0000000"
            required
          />
          {errors.phone ? <p className="mt-1 text-[0.7rem] text-red-600">{errors.phone}</p> : null}
        </div>
        <div>
          <label htmlFor="service" className="label">Service required *</label>
          <select
            id="service"
            className="field"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
          >
            {services.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="label">Project budget (optional)</label>
          <select
            id="budget"
            className="field"
            value={values.budget}
            onChange={(event) => update("budget", event.target.value)}
          >
            <option value="">Prefer not to say</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>{range}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="location" className="label">Project location</label>
          <input
            id="location"
            className="field"
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
            placeholder="City / area"
          />
        </div>
      </div>

      <fieldset>
        <legend className="label">Preferred contact method</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {CONTACT_METHODS.map((method) => (
            <label
              key={method}
              className={`cursor-pointer border px-4 py-2 text-[0.66rem] tracking-[0.18em] uppercase transition-colors ${
                values.contactMethod === method
                  ? "border-ink bg-ink text-bone"
                  : "border-ink/20 text-ink/60 hover:border-ink/50"
              }`}
            >
              <input
                type="radio"
                name="contactMethod"
                value={method}
                checked={values.contactMethod === method}
                onChange={() => update("contactMethod", method)}
                className="sr-only"
              />
              {method}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="projectDetails" className="label">Project details *</label>
        <textarea
          id="projectDetails"
          className="field min-h-[8rem] resize-y"
          value={values.projectDetails}
          onChange={(event) => update("projectDetails", event.target.value)}
          aria-invalid={Boolean(errors.projectDetails)}
          placeholder="The space, its size, what you would like to change, and your timeline."
          required
        />
        {errors.projectDetails ? <p className="mt-1 text-[0.7rem] text-red-600">{errors.projectDetails}</p> : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input
          id="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(event) => update("companyWebsite", event.target.value)}
        />
      </div>

      {state === "error" ? (
        <p role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-[0.8rem] text-red-700">
          {message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" disabled={state === "loading"} className="btn btn-primary">
          {state === "loading" ? (
            <>
              Sending <Loader2 size={15} className="animate-spin" />
            </>
          ) : (
            <>
              Send enquiry <ArrowUpRight size={15} strokeWidth={1.5} />
            </>
          )}
        </button>
        <p className="text-[0.7rem] text-ink/45">
          Saved securely with a tracking reference. No newsletters unless you ask.
        </p>
      </div>
    </form>
  );
}
