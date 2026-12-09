"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

export function StudioNotesForm({ dark = true }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("loading");
    setMessage("");
    try {
      const response = await fetch("/api/contact-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, kind: "subscription" }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Could not save your email.");
      setState("done");
      setEmail("");
      setMessage("Thank you — you are on the studio notes list.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className={`flex items-center gap-3 border-b pb-2 ${dark ? "border-white/30" : "border-ink/25"}`}>
        <label htmlFor="studio-notes-email" className="sr-only">
          Email address
        </label>
        <input
          id="studio-notes-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className={`w-full bg-transparent text-sm outline-none ${dark ? "text-bone placeholder:text-bone/45" : "text-ink placeholder:text-ink/40"}`}
        />
        <button
          type="submit"
          disabled={state === "loading"}
          aria-label="Subscribe to studio notes"
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
            dark ? "bg-bone/10 text-bone hover:bg-teal" : "bg-ink text-bone hover:bg-teal"
          }`}
        >
          {state === "loading" ? (
            <Loader2 size={15} className="animate-spin" />
          ) : state === "done" ? (
            <Check size={15} />
          ) : (
            <ArrowRight size={15} />
          )}
        </button>
      </div>
      <p
        aria-live="polite"
        className={`mt-3 text-[0.7rem] leading-relaxed ${
          state === "error" ? "text-red-300" : dark ? "text-bone/50" : "text-ink/55"
        }`}
      >
        {message || "Occasional project notes from the studio. No noise."}
      </p>
    </form>
  );
}
