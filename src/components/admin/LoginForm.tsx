"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Loader2, LockKeyhole } from "lucide-react";

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Sign in failed.");
      router.replace(next && next.startsWith("/admin") ? next : "/admin");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign in failed.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="w-full max-w-sm">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal/10 text-teal-deep">
        <LockKeyhole size={18} strokeWidth={1.5} />
      </span>
      <h1 className="display mt-6 text-[2.2rem] leading-tight">Studio access</h1>
      <p className="mt-2 text-[0.82rem] leading-relaxed text-ink/50">
        Private area for the Ornate Designs team. Sessions are signed, http-only and expire after
        eight hours.
      </p>

      <div className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-1 block text-[0.6rem] tracking-[0.2em] text-ink/45 uppercase">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="username"
            className="w-full border border-ink/15 bg-white px-3 py-3 text-[0.88rem] outline-none focus:border-teal"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-[0.6rem] tracking-[0.2em] text-ink/45 uppercase">Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            className="w-full border border-ink/15 bg-white px-3 py-3 text-[0.88rem] outline-none focus:border-teal"
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="mt-4 border border-red-300 bg-red-50 px-3 py-2.5 text-[0.78rem] text-red-700">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={loading} className="btn btn-primary mt-6 w-full">
        {loading ? (
          <>
            Signing in <Loader2 size={15} className="animate-spin" />
          </>
        ) : (
          <>
            Enter dashboard <ArrowRight size={15} strokeWidth={1.5} />
          </>
        )}
      </button>

      <p className="mt-5 text-[0.68rem] leading-relaxed text-ink/40">
        Credentials are configured with the ADMIN_EMAIL and ADMIN_PASSWORD environment variables.
        There is no public registration.
      </p>
    </form>
  );
}
