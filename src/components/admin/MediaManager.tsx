"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import type { MediaItem } from "@/db/schema";
import { adminRequest, Field, Notice, Panel, TextInput } from "@/components/admin/AdminUI";

type UploadConfig = { configured: boolean; cloudName: string | null; maxBytes: number };

export function MediaManager({ initialMedia }: { initialMedia: MediaItem[] }) {
  const [items, setItems] = useState(initialMedia);
  const [config, setConfig] = useState<UploadConfig | null>(null);
  const [alt, setAlt] = useState("");
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/upload")
      .then((response) => response.json())
      .then((payload) => {
        if (payload?.data) setConfig(payload.data as UploadConfig);
      })
      .catch(() => setConfig({ configured: false, cloudName: null, maxBytes: 0 }));
  }, []);

  async function upload(event: React.FormEvent) {
    event.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setError("Choose a file first.");
      return;
    }
    setBusy(true);
    setError("");
    setFlash("");
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("alt", alt);
      const response = await fetch("/api/upload", { method: "POST", body });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Upload failed.");
      setItems((current) => [payload.data as MediaItem, ...current]);
      setAlt("");
      if (fileRef.current) fileRef.current.value = "";
      setFlash("File uploaded to Cloudinary and registered.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  async function registerUrl(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const created = await adminRequest<MediaItem>("/api/media", {
        method: "POST",
        body: JSON.stringify({ url, alt, resourceType: "image" }),
      });
      setItems((current) => [created, ...current]);
      setUrl("");
      setAlt("");
      setFlash("External media registered.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not register the URL.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(item: MediaItem) {
    if (!window.confirm("Delete this media reference? Cloudinary assets are removed when configured.")) return;
    try {
      const result = await adminRequest<{ remoteDeleted: boolean }>(`/api/media/${item.id}`, {
        method: "DELETE",
      });
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setFlash(result.remoteDeleted ? "Deleted from Cloudinary and the library." : "Removed from the library.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete the media.");
    }
  }

  return (
    <div className="space-y-5">
      {flash ? <Notice tone="success">{flash}</Notice> : null}
      {error ? <Notice tone="error">{error}</Notice> : null}

      {config && !config.configured ? (
        <Notice tone="info">
          Cloudinary credentials are not set in this environment. Add{" "}
          <code className="text-[0.72rem]">CLOUDINARY_CLOUD_NAME</code>,{" "}
          <code className="text-[0.72rem]">CLOUDINARY_API_KEY</code> and{" "}
          <code className="text-[0.72rem]">CLOUDINARY_API_SECRET</code> to enable direct uploads.
          Until then, register externally hosted image URLs below — nothing is faked.
        </Notice>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Upload" description="JPG, PNG, WEBP, AVIF, MP4 or WEBM · up to 12 MB.">
          <form onSubmit={upload} className="space-y-4">
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm"
              className="w-full border border-dashed border-ink/25 px-3 py-6 text-[0.78rem] text-ink/60"
              aria-label="Choose a file to upload"
            />
            <Field label="Alt text">
              <TextInput value={alt} onChange={setAlt} placeholder="Describe the image for accessibility" />
            </Field>
            <button type="submit" disabled={busy} className="btn btn-primary w-full">
              {busy ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />} Upload to Cloudinary
            </button>
          </form>
        </Panel>

        <Panel title="Register a hosted file" description="Cloudinary URLs, Pexels, or studio assets already online.">
          <form onSubmit={registerUrl} className="space-y-4">
            <Field label="Media URL *">
              <TextInput value={url} onChange={setUrl} placeholder="https://res.cloudinary.com/…" />
            </Field>
            <Field label="Alt text">
              <TextInput value={alt} onChange={setAlt} />
            </Field>
            <button type="submit" disabled={busy || !url} className="btn btn-ghost w-full">
              <Plus size={15} /> Register URL
            </button>
          </form>
        </Panel>
      </div>

      <Panel title="Library" description={`${items.length} registered files`}>
        {items.length === 0 ? (
          <p className="py-8 text-center text-[0.8rem] text-ink/45">
            Nothing registered yet. Upload a file or register a URL to build the studio library.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <figure key={item.id} className="border border-ink/12">
                <div className="flex h-32 items-center justify-center overflow-hidden bg-ink/5">
                  {item.resourceType === "video" ? (
                    <video src={item.url} controls className="h-full w-full object-cover" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.url} alt={item.alt} className="h-full w-full object-cover" />
                  )}
                </div>
                <figcaption className="space-y-1 p-3">
                  <p className="truncate text-[0.72rem] text-ink/70">{item.alt || item.publicId || "Untitled media"}</p>
                  <p className="text-[0.6rem] tracking-[0.12em] text-ink/35 uppercase">
                    {item.resourceType} {item.format ? `· ${item.format}` : ""}
                  </p>
                  <button
                    type="button"
                    onClick={() => remove(item)}
                    className="inline-flex items-center gap-1.5 border border-red-200 px-2 py-1 text-[0.58rem] tracking-[0.12em] text-red-600 uppercase hover:border-red-400"
                  >
                    <Trash2 size={11} /> Delete
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
