"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Img } from "@/components/ui/Img";

type GalleryImage = { url: string; alt: string };

export function GalleryLightbox({ images, title }: { images: GalleryImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((value) => (value === null ? null : (value + 1) % images.length)),
    [images.length],
  );
  const previous = useCallback(
    () => setIndex((value) => (value === null ? null : (value - 1 + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, next, previous]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((image, imageIndex) => (
          <button
            key={`${image.url}-${imageIndex}`}
            type="button"
            onClick={() => setIndex(imageIndex)}
            aria-label={`Open image ${imageIndex + 1} of ${images.length}`}
            className={`image-zoom group relative block overflow-hidden bg-mist ${
              imageIndex === 0 ? "aspect-[4/3] sm:col-span-2 sm:aspect-[16/9]" : "aspect-[4/3]"
            }`}
          >
            <Img src={image.url} alt={image.alt || `${title} image ${imageIndex + 1}`} />
            <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
            <span className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-ink/25 text-white backdrop-blur transition-transform duration-500 group-hover:scale-105">
              <Expand size={15} strokeWidth={1.5} />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} gallery`}
            className="fixed inset-0 z-[95] flex flex-col bg-ink/96 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between px-5 py-4 text-bone/70 sm:px-8">
              <span className="text-[0.62rem] tracking-[0.22em] uppercase">
                {title} · {(index ?? 0) + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/25 transition-colors hover:bg-white/10"
              >
                <X size={18} strokeWidth={1.4} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-6">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous image"
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white/10 sm:left-6"
              >
                <ArrowLeft size={18} strokeWidth={1.4} />
              </button>
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="max-h-full w-full max-w-6xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[index ?? 0]!.url}
                  alt={images[index ?? 0]!.alt || title}
                  className="mx-auto max-h-[78vh] w-auto max-w-full object-contain"
                />
                {images[index ?? 0]!.alt ? (
                  <p className="mt-4 text-center text-[0.72rem] tracking-wide text-bone/55">
                    {images[index ?? 0]!.alt}
                  </p>
                ) : null}
              </motion.div>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white/10 sm:right-6"
              >
                <ArrowRight size={18} strokeWidth={1.4} />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
