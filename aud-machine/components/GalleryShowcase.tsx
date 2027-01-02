"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  allMedia,
  galleryCategories,
  optionalClip,
  type MediaCategory,
} from "@/lib/media";

export default function GalleryShowcase() {
  const [selected, setSelected] = useState<"All" | MediaCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const visible =
    selected === "All"
      ? allMedia
      : allMedia.filter((item) => item.category === selected);

  const close = useCallback(() => setLightboxIdx(null), []);
  const next = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
  }, [visible.length]);
  const prev = useCallback(() => {
    setLightboxIdx((i) =>
      i === null ? null : (i - 1 + visible.length) % visible.length,
    );
  }, [visible.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, close, next, prev]);

  const active = lightboxIdx !== null ? visible[lightboxIdx] : null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Filter bar */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
            Visual archive · unbranded views
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl">
            Browse lab spaces, builds &amp; sessions
          </h2>
          <p aria-live="polite" className="mt-1.5 text-sm text-ink/80">
            Showing {visible.length} of {allMedia.length} visuals
            {selected !== "All" ? ` in ${selected}` : ""}. Click any card to view full screen.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter gallery by zone or activity"
          className="flex flex-wrap gap-2"
        >
          {galleryCategories.map((cat) => {
            const activeBtn = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={activeBtn}
                onClick={() => {
                  setSelected(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition ${
                  activeBtn
                    ? "border-navy bg-lime text-navy shadow-[2px_2px_0_0_var(--color-navy)]"
                    : "border-navy/25 bg-white text-navy hover:border-navy"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive masonry-feel grid: wide 16:9 lab shots span 2 columns on desktop when viewing All */}
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, idx) => {
          const isWideHero = selected === "All" && (idx === 0 || idx === 1) && item.aspect === "16:9";
          const isMissing = failed[item.src];
          return (
            <li
              key={item.id}
              className={isWideHero ? "lg:col-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-xl border-2 border-navy bg-white text-left transition duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0_0_var(--color-navy)]"
              >
                <div
                  className={`relative w-full overflow-hidden bg-haze ${
                    isWideHero ? "aspect-[16/9]" : item.aspect === "16:9" ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  {!isMissing ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={
                        isWideHero
                          ? "(min-width: 1024px) 62vw, 100vw"
                          : "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                      }
                      onError={() =>
                        setFailed((prev) => ({ ...prev, [item.src]: true }))
                      }
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="photo-placeholder flex h-full w-full items-center justify-center p-4">
                      <span className="rounded bg-navy px-3 py-1 text-xs font-bold text-lime">
                        {item.title}
                      </span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded bg-navy/90 px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-lime">
                    {item.category}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded bg-white/95 px-2 py-0.5 text-[11px] font-medium text-navy">
                    {item.visualNote}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="text-lg text-navy group-hover:text-steel">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink">{item.caption}</p>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-steel">
                    Assigned to: {item.assignedPage}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Optional vertical clip card — stays hidden unless enabled in lib/media.ts */}
      {optionalClip.enabled && (
        <div className="mt-14 grid items-center gap-8 rounded-xl border-2 border-navy bg-navy p-6 text-white sm:p-10 md:grid-cols-[260px_1fr]">
          <div className="mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-xl border-2 border-lime bg-black">
            <video
              src={optionalClip.src}
              poster={optionalClip.poster}
              controls
              playsInline
              muted
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-lime">
              Session clip
            </p>
            <h3 className="mt-2 text-2xl text-white sm:text-3xl">
              {optionalClip.title}
            </h3>
            <p className="mt-3 max-w-xl text-white/80">{optionalClip.caption}</p>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {active && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={close}
          className="stage-fade-in fixed inset-0 z-50 flex items-center justify-center bg-navy/92 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-xl border-2 border-lime bg-navy shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="92vw"
                className="object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 p-4 sm:p-5">
              <div className="max-w-2xl">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-lime">
                  {active.category} · {active.visualNote} · {lightboxIdx + 1} / {visible.length}
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-white">
                  {active.title}
                </p>
                <p className="text-sm text-white/80">{active.caption}</p>
                <Link
                  href={active.assignedHref}
                  onClick={close}
                  className="mt-2 inline-block text-xs font-semibold text-lime underline"
                >
                  Open assigned page: {active.assignedPage} →
                </Link>
              </div>
              <div className="flex items-center gap-2">
                {visible.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous visual"
                      className="btn btn-outline-light px-3 py-1.5 text-sm"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next visual"
                      className="btn btn-outline-light px-3 py-1.5 text-sm"
                    >
                      Next
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close viewer"
                  className="btn btn-lime-on-dark px-3 py-1.5 text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
