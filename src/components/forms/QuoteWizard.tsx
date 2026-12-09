"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Copy, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BUDGET_RANGES } from "@/lib/constants";

type ServiceOption = { title: string; tagline: string };

type Values = {
  service: string;
  projectDetails: string;
  location: string;
  budget: string;
  contactMethod: string;
  fullName: string;
  email: string;
  phone: string;
  companyWebsite: string;
};

const STEPS = [
  { n: "01", label: "Service" },
  { n: "02", label: "Project" },
  { n: "03", label: "Scope" },
  { n: "04", label: "Contact" },
  { n: "05", label: "Review" },
];

export function QuoteWizard({
  services,
  initialService,
}: {
  services: ServiceOption[];
  initialService?: string;
}) {
  const fallback = services.find((service) => service.title === initialService)?.title ?? services[0]?.title ?? "Interior Design";
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({
    service: fallback,
    projectDetails: "",
    location: "",
    budget: "",
    contactMethod: "Email",
    fullName: "",
    email: "",
    phone: "",
    companyWebsite: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function validateStep(index: number): boolean {
    const next: Record<string, string> = {};
    if (index === 0 && !values.service) next.service = "Please select the service you need.";
    if (index === 1 && values.projectDetails.trim().length < 20)
      next.projectDetails = "Tell us a little more (at least 20 characters).";
    if (index === 3) {
      if (values.fullName.trim().length < 2) next.fullName = "Please enter your name.";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email.trim())) next.email = "Enter a valid email.";
      if (!/^[+()\-\s0-9]{7,30}$/.test(values.phone.trim())) next.phone = "Enter a reachable phone number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function advance() {
    if (!validateStep(step)) return;
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  }

  async function submit() {
    if (!validateStep(1) || !validateStep(3)) {
      setStep(1);
      return;
    }
    setState("loading");
    setMessage("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          service: values.service,
          budget: values.budget,
          location: values.location,
          contactMethod: values.contactMethod,
          projectDetails: values.projectDetails,
          source: "quote",
          companyWebsite: values.companyWebsite,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "We could not submit your enquiry.");
      setReference(payload.data?.reference ?? "");
      setState("idle");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  if (reference) {
    return (
      <div className="border border-teal/30 bg-teal/5 p-8 sm:p-12">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white">
          <Check size={20} strokeWidth={2} />
        </span>
        <h2 className="display mt-6 text-[2rem] leading-tight sm:text-[2.6rem]">
          Your project brief is with the studio.
        </h2>
        <p className="mt-4 max-w-xl text-[0.9rem] leading-relaxed text-ink/60">
          Thank you, {values.fullName.split(" ")[0] || "there"}. We have saved your enquiry against a
          reference number and will reply by {values.contactMethod.toLowerCase()}.
        </p>
        <div className="mt-7 flex flex-col gap-3 border border-ink/15 bg-bone p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.58rem] tracking-[0.22em] text-ink/45 uppercase">Tracking reference</p>
            <p className="mt-1 font-mono text-[1.1rem] tracking-[0.12em] text-ink">{reference}</p>
          </div>
          <button type="button" onClick={copyReference} className="btn btn-ghost">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? "Copied" : "Copy reference"}
          </button>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="btn btn-dark">
            Explore the work <ArrowRight size={15} strokeWidth={1.5} />
          </Link>
          <Link href="/" className="btn btn-ghost">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-16">
      <aside>
        <p className="eyebrow text-teal-deep">Project planner</p>
        <ol className="mt-6 space-y-1">
          {STEPS.map((item, index) => {
            const active = index === step;
            const done = index < step;
            return (
              <li key={item.n}>
                <button
                  type="button"
                  onClick={() => index <= step && setStep(index)}
                  disabled={index > step}
                  className={`flex w-full items-center gap-3 border-l py-2.5 pl-4 text-left transition-colors ${
                    active
                      ? "border-teal text-ink"
                      : done
                        ? "border-ink/40 text-ink/60 hover:text-ink"
                        : "border-ink/12 text-ink/30"
                  }`}
                >
                  <span className="text-[0.6rem] tracking-[0.2em]">{item.n}</span>
                  <span className="text-[0.7rem] tracking-[0.18em] uppercase">{item.label}</span>
                  {done ? <Check size={12} className="ml-auto text-teal" /> : null}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 h-px w-full bg-ink/12">
          <div className="h-px bg-teal transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-4 text-[0.7rem] leading-relaxed text-ink/40">
          Step {step + 1} of {STEPS.length} · Your details are only used to respond to this enquiry.
        </p>
      </aside>

      <div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (step === STEPS.length - 1) void submit();
            else advance();
          }}
          noValidate
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 ? (
                <div>
                  <h2 className="display text-[1.9rem] leading-tight sm:text-[2.4rem]">
                    What do you need designed?
                  </h2>
                  <p className="mt-2 text-[0.86rem] text-ink/55">
                    Choose the closest discipline. We will confirm the right scope together.
                  </p>
                  <div className="mt-7 grid gap-2 sm:grid-cols-2">
                    {services.map((service) => {
                      const selected = values.service === service.title;
                      return (
                        <button
                          key={service.title}
                          type="button"
                          onClick={() => update("service", service.title)}
                          aria-pressed={selected}
                          className={`flex flex-col gap-1 border p-4 text-left transition-colors ${
                            selected
                              ? "border-teal bg-teal/8"
                              : "border-ink/15 hover:border-ink/40"
                          }`}
                        >
                          <span className="flex items-center justify-between text-[0.92rem] text-ink">
                            {service.title}
                            <span
                              className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${
                                selected ? "border-teal bg-teal text-white" : "border-ink/25"
                              }`}
                            >
                              {selected ? <Check size={10} strokeWidth={3} /> : null}
                            </span>
                          </span>
                          <span className="text-[0.72rem] leading-relaxed text-ink/50">{service.tagline}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.service ? <p className="mt-2 text-[0.7rem] text-red-600">{errors.service}</p> : null}
                </div>
              ) : null}

              {step === 1 ? (
                <div>
                  <h2 className="display text-[1.9rem] leading-tight sm:text-[2.4rem]">
                    Tell us about the project.
                  </h2>
                  <p className="mt-2 text-[0.86rem] text-ink/55">
                    The space, its current state, what should change, and when you would like to start.
                  </p>
                  <div className="mt-7">
                    <label htmlFor="details" className="label">Project details *</label>
                    <textarea
                      id="details"
                      className="field min-h-[12rem] resize-y"
                      value={values.projectDetails}
                      onChange={(event) => update("projectDetails", event.target.value)}
                      placeholder="A three-bedroom apartment, approximately 180 sqm. We would like a new kitchen, joinery throughout and a calmer material palette. Work should start after possession in March."
                      aria-invalid={Boolean(errors.projectDetails)}
                    />
                    <div className="mt-2 flex justify-between text-[0.68rem] text-ink/40">
                      <span>{errors.projectDetails ? <span className="text-red-600">{errors.projectDetails}</span> : "The more context, the better our first reply."}</span>
                      <span>{values.projectDetails.trim().length} chars</span>
                    </div>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div>
                  <h2 className="display text-[1.9rem] leading-tight sm:text-[2.4rem]">
                    Budget and location.
                  </h2>
                  <p className="mt-2 text-[0.86rem] text-ink/55">
                    Both help us respond usefully. Budget stays confidential and can be approximate.
                  </p>
                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="budget" className="label">Investment range</label>
                      <select
                        id="budget"
                        className="field"
                        value={values.budget}
                        onChange={(event) => update("budget", event.target.value)}
                      >
                        <option value="">Not decided yet</option>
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
                        placeholder="City, area or site name"
                      />
                    </div>
                  </div>
                  <div className="mt-8 border border-ink/12 bg-mist/40 p-5">
                    <p className="text-[0.72rem] leading-relaxed text-ink/55">
                      Not sure how to budget? Ask us for a typical range for your scope — we would
                      rather discuss it early than surprise you later.
                    </p>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div>
                  <h2 className="display text-[1.9rem] leading-tight sm:text-[2.4rem]">
                    How should we reply?
                  </h2>
                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="q-name" className="label">Full name *</label>
                      <input
                        id="q-name"
                        className="field"
                        value={values.fullName}
                        onChange={(event) => update("fullName", event.target.value)}
                        autoComplete="name"
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName ? <p className="mt-1 text-[0.7rem] text-red-600">{errors.fullName}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="q-email" className="label">Email *</label>
                      <input
                        id="q-email"
                        type="email"
                        className="field"
                        value={values.email}
                        onChange={(event) => update("email", event.target.value)}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email ? <p className="mt-1 text-[0.7rem] text-red-600">{errors.email}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="q-phone" className="label">Phone *</label>
                      <input
                        id="q-phone"
                        className="field"
                        value={values.phone}
                        onChange={(event) => update("phone", event.target.value)}
                        autoComplete="tel"
                        placeholder="+92 300 0000000"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone ? <p className="mt-1 text-[0.7rem] text-red-600">{errors.phone}</p> : null}
                    </div>
                    <div>
                      <span className="label">Preferred contact</span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {["Email", "Phone", "WhatsApp"].map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => update("contactMethod", method)}
                            aria-pressed={values.contactMethod === method}
                            className={`border px-4 py-2 text-[0.64rem] tracking-[0.18em] uppercase transition-colors ${
                              values.contactMethod === method
                                ? "border-ink bg-ink text-bone"
                                : "border-ink/20 text-ink/60 hover:border-ink/50"
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="q-website">Leave empty</label>
                    <input
                      id="q-website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.companyWebsite}
                      onChange={(event) => update("companyWebsite", event.target.value)}
                    />
                  </div>
                </div>
              ) : null}

              {step === 4 ? (
                <div>
                  <h2 className="display text-[1.9rem] leading-tight sm:text-[2.4rem]">
                    Review and submit.
                  </h2>
                  <p className="mt-2 text-[0.86rem] text-ink/55">
                    One final look. You can step back to edit anything.
                  </p>
                  <dl className="mt-7 divide-y divide-ink/12 border-y border-ink/12">
                    {[
                      { label: "Service", value: values.service },
                      { label: "Location", value: values.location || "Not specified" },
                      { label: "Budget", value: values.budget || "Not decided yet" },
                      { label: "Name", value: values.fullName },
                      { label: "Email", value: values.email },
                      { label: "Phone", value: values.phone },
                      { label: "Reply by", value: values.contactMethod },
                    ].map((row) => (
                      <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                        <dt className="text-[0.58rem] tracking-[0.22em] text-ink/40 uppercase">{row.label}</dt>
                        <dd className="text-[0.88rem] text-ink/80">{row.value || "—"}</dd>
                      </div>
                    ))}
                    <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                      <dt className="text-[0.58rem] tracking-[0.22em] text-ink/40 uppercase">Project</dt>
                      <dd className="text-[0.85rem] leading-relaxed whitespace-pre-line text-ink/70">
                        {values.projectDetails}
                      </dd>
                    </div>
                  </dl>
                  {state === "error" ? (
                    <p role="alert" className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-[0.8rem] text-red-700">
                      {message}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-6">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(current - 1, 0))}
              disabled={step === 0}
              className="inline-flex items-center gap-2 text-[0.66rem] tracking-[0.2em] text-ink/55 uppercase transition-colors hover:text-ink disabled:opacity-30"
            >
              <ArrowLeft size={14} strokeWidth={1.5} /> Back
            </button>
            <button type="submit" disabled={state === "loading"} className="btn btn-primary">
              {state === "loading" ? (
                <>
                  Submitting <Loader2 size={15} className="animate-spin" />
                </>
              ) : step === STEPS.length - 1 ? (
                <>
                  Submit enquiry <Check size={15} strokeWidth={2} />
                </>
              ) : (
                <>
                  Continue <ArrowRight size={15} strokeWidth={1.5} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
