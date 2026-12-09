"use client";

import { useState } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import type { TeamMember, WebsiteSettings } from "@/db/schema";
import { adminRequest, Field, Notice, Panel, TextArea, TextInput } from "@/components/admin/AdminUI";

type Stats = { value: string; label: string };

export function SettingsForm({ initialSettings }: { initialSettings: WebsiteSettings }) {
  const [form, setForm] = useState({
    studioName: initialSettings.studioName,
    tagline: initialSettings.tagline,
    heroEyebrow: initialSettings.heroEyebrow,
    heroHeadline: initialSettings.heroHeadline,
    heroSubline: initialSettings.heroSubline,
    heroImage: initialSettings.heroImage,
    heroVideoUrl: initialSettings.heroVideoUrl,
    announcement: initialSettings.announcement,
    introTitle: initialSettings.introTitle,
    introBody: initialSettings.introBody,
    aboutStory: initialSettings.aboutStory,
    philosophy: initialSettings.philosophy,
    vision: initialSettings.vision,
    mission: initialSettings.mission,
    approach: initialSettings.approach,
    email: initialSettings.email,
    phone: initialSettings.phone,
    whatsapp: initialSettings.whatsapp,
    address: initialSettings.address,
    studioHours: initialSettings.studioHours,
    instagram: initialSettings.instagram,
    tiktok: initialSettings.tiktok,
    facebook: initialSettings.facebook,
    seoTitle: initialSettings.seoTitle,
    seoDescription: initialSettings.seoDescription,
    ogImage: initialSettings.ogImage,
  });
  const [stats, setStats] = useState<Stats[]>(initialSettings.stats ?? []);
  const [team, setTeam] = useState<TeamMember[]>(initialSettings.team ?? []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setFlash("");
    try {
      await adminRequest<WebsiteSettings>("/api/settings", {
        method: "PUT",
        body: JSON.stringify({ ...form, stats, team }),
      });
      setFlash("Website content saved. The public pages now use these details.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-5">
      {flash ? <Notice tone="success">{flash}</Notice> : null}
      {error ? <Notice tone="error">{error}</Notice> : null}

      <Panel title="Brand & hero" description="The first screen visitors see on the homepage.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Studio name *">
            <TextInput value={form.studioName} onChange={(value) => set("studioName", value)} required />
          </Field>
          <Field label="Tagline">
            <TextInput value={form.tagline} onChange={(value) => set("tagline", value)} />
          </Field>
          <Field label="Hero eyebrow">
            <TextInput value={form.heroEyebrow} onChange={(value) => set("heroEyebrow", value)} />
          </Field>
          <Field label="Announcement bar" hint="Leave empty to hide the bar.">
            <TextInput value={form.announcement} onChange={(value) => set("announcement", value)} />
          </Field>
          <Field label="Hero headline *" className="sm:col-span-2">
            <TextInput value={form.heroHeadline} onChange={(value) => set("heroHeadline", value)} />
          </Field>
          <Field label="Hero subline" className="sm:col-span-2">
            <TextArea value={form.heroSubline} onChange={(value) => set("heroSubline", value)} rows={2} />
          </Field>
          <Field label="Hero image URL *" hint="Use a wide, high-resolution architectural image.">
            <TextInput value={form.heroImage} onChange={(value) => set("heroImage", value)} />
          </Field>
          <Field label="Hero video URL (optional)" hint="MP4 loop; the image remains the poster.">
            <TextInput value={form.heroVideoUrl} onChange={(value) => set("heroVideoUrl", value)} />
          </Field>
        </div>
      </Panel>

      <Panel title="Homepage & studio story" description="Editorial copy used across the site.">
        <div className="grid gap-4">
          <Field label="Introduction title">
            <TextInput value={form.introTitle} onChange={(value) => set("introTitle", value)} />
          </Field>
          <Field label="Introduction body" hint="New lines become separate paragraphs.">
            <TextArea value={form.introBody} onChange={(value) => set("introBody", value)} rows={4} />
          </Field>
          <Field label="About story" hint="New lines become separate paragraphs.">
            <TextArea value={form.aboutStory} onChange={(value) => set("aboutStory", value)} rows={6} />
          </Field>
          <Field label="Design philosophy">
            <TextArea value={form.philosophy} onChange={(value) => set("philosophy", value)} rows={3} />
          </Field>
        </div>
      </Panel>

      <Panel title="Vision, mission & approach">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Vision">
            <TextArea value={form.vision} onChange={(value) => set("vision", value)} rows={4} />
          </Field>
          <Field label="Mission">
            <TextArea value={form.mission} onChange={(value) => set("mission", value)} rows={4} />
          </Field>
          <Field label="Approach" className="sm:col-span-2">
            <TextArea value={form.approach} onChange={(value) => set("approach", value)} rows={4} />
          </Field>
        </div>
      </Panel>

      <Panel title="Contact & social profiles" description="Official channels only.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Public email *">
            <TextInput value={form.email} onChange={(value) => set("email", value)} type="email" />
          </Field>
          <Field label="Phone" hint="Replace the placeholder with the verified studio number.">
            <TextInput value={form.phone} onChange={(value) => set("phone", value)} />
          </Field>
          <Field label="WhatsApp" hint="Include the country code.">
            <TextInput value={form.whatsapp} onChange={(value) => set("whatsapp", value)} />
          </Field>
          <Field label="Studio hours">
            <TextInput value={form.studioHours} onChange={(value) => set("studioHours", value)} />
          </Field>
          <Field label="Address / visits" className="sm:col-span-2">
            <TextInput value={form.address} onChange={(value) => set("address", value)} />
          </Field>
          <Field label="Instagram URL">
            <TextInput value={form.instagram} onChange={(value) => set("instagram", value)} />
          </Field>
          <Field label="TikTok URL">
            <TextInput value={form.tiktok} onChange={(value) => set("tiktok", value)} />
          </Field>
          <Field label="Facebook URL">
            <TextInput value={form.facebook} onChange={(value) => set("facebook", value)} />
          </Field>
        </div>
      </Panel>

      <Panel title="Studio facts" description="Shown on the hero when provided. Use verified figures only.">
        <div className="space-y-2">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col gap-2 sm:flex-row">
              <input
                value={stat.value}
                onChange={(event) => {
                  const next = [...stats];
                  next[index] = { ...next[index]!, value: event.target.value };
                  setStats(next);
                }}
                placeholder="Value e.g. 08"
                className="w-full border border-ink/15 px-3 py-2 text-[0.82rem] outline-none focus:border-teal sm:w-28"
              />
              <input
                value={stat.label}
                onChange={(event) => {
                  const next = [...stats];
                  next[index] = { ...next[index]!, label: event.target.value };
                  setStats(next);
                }}
                placeholder="Label e.g. Design disciplines"
                className="w-full border border-ink/15 px-3 py-2 text-[0.82rem] outline-none focus:border-teal"
              />
              <button
                type="button"
                onClick={() => setStats(stats.filter((_, i) => i !== index))}
                className="border border-ink/15 px-3 py-2 text-red-600 hover:border-red-300"
                aria-label="Remove stat"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setStats([...stats, { value: "", label: "" }])}
            className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-1.5 text-[0.68rem] tracking-[0.12em] uppercase hover:border-ink/50"
          >
            <Plus size={12} /> Add fact
          </button>
          <p className="text-[0.7rem] leading-relaxed text-ink/40">
            Leave empty to show counts derived from your live services and projects instead.
          </p>
        </div>
      </Panel>

      <Panel title="Team" description="Profiles appear on the studio page once added.">
        <div className="space-y-3">
          {team.map((member, index) => (
            <div key={index} className="grid gap-2 border border-ink/10 p-3 sm:grid-cols-2">
              <input
                value={member.name}
                onChange={(event) => {
                  const next = [...team];
                  next[index] = { ...next[index]!, name: event.target.value };
                  setTeam(next);
                }}
                placeholder="Name"
                className="border border-ink/15 px-3 py-2 text-[0.82rem] outline-none focus:border-teal"
              />
              <input
                value={member.role}
                onChange={(event) => {
                  const next = [...team];
                  next[index] = { ...next[index]!, role: event.target.value };
                  setTeam(next);
                }}
                placeholder="Role"
                className="border border-ink/15 px-3 py-2 text-[0.82rem] outline-none focus:border-teal"
              />
              <input
                value={member.imageUrl}
                onChange={(event) => {
                  const next = [...team];
                  next[index] = { ...next[index]!, imageUrl: event.target.value };
                  setTeam(next);
                }}
                placeholder="Portrait URL"
                className="border border-ink/15 px-3 py-2 text-[0.82rem] outline-none focus:border-teal"
              />
              <div className="flex gap-2">
                <input
                  value={member.bio}
                  onChange={(event) => {
                    const next = [...team];
                    next[index] = { ...next[index]!, bio: event.target.value };
                    setTeam(next);
                  }}
                  placeholder="Short bio"
                  className="w-full border border-ink/15 px-3 py-2 text-[0.82rem] outline-none focus:border-teal"
                />
                <button
                  type="button"
                  onClick={() => setTeam(team.filter((_, i) => i !== index))}
                  className="border border-ink/15 px-3 py-2 text-red-600 hover:border-red-300"
                  aria-label="Remove team member"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setTeam([...team, { name: "", role: "", bio: "", imageUrl: "" }])}
            className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-1.5 text-[0.68rem] tracking-[0.12em] uppercase hover:border-ink/50"
          >
            <Plus size={12} /> Add team member
          </button>
        </div>
      </Panel>

      <Panel title="SEO & sharing" description="Titles and descriptions used by search engines and social previews.">
        <div className="grid gap-4">
          <Field label="SEO title">
            <TextInput value={form.seoTitle} onChange={(value) => set("seoTitle", value)} />
          </Field>
          <Field label="SEO description">
            <TextArea value={form.seoDescription} onChange={(value) => set("seoDescription", value)} rows={3} />
          </Field>
          <Field label="Open Graph image URL">
            <TextInput value={form.ogImage} onChange={(value) => set("ogImage", value)} />
          </Field>
        </div>
      </Panel>

      <div className="sticky bottom-4 flex items-center justify-between gap-3 border border-ink/15 bg-white px-4 py-3">
        <p className="text-[0.7rem] text-ink/45">Changes are published immediately.</p>
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          {saving ? "Saving" : "Save content"}
        </button>
      </div>
    </form>
  );
}
