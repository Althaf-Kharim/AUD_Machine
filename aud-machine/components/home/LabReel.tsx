"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { mediaLibrary, type MediaItem } from "@/lib/media";

// Curated 6-item teaser on the homepage so visuals stay spread cleanly across pages.
// Visitors can explore all 14 unbranded visuals + verified data on /gallery.
const homeReelIds = [
  "stem-lab-hero-angle",
  "robotics-sensor-build",
  "block-city-build",
  "instructor-4wd-bench",
  "modular-rover-kit",
  "drone-controller-build",
];

const teaserCategories = [
  "All",
  "Lab Spaces",
  "Robotics & Sensors",
  "Early STEM & Blocks",
  "Prototypes",
  "Drone Club",
  "Teacher Prep",
] as const;

type TeaserCategory = (typeof teaserCategories)[number];

export default function LabReel({
  items = homeReelIds
    .map((id) => mediaLibrary.find((m) => m.id === id))
    .filter((m): m is MediaItem => Boolean(m)),
}: {
  items?: MediaItem[];
}) {
  const [category, setCategory] = useState<TeaserCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const visible =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const nextLightbox = useCallback(() => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
  }, [visible.length]);
  const prevLightbox = useCallback(() => {
    setLightboxIdx((i) =>
      i === null ? null : (i - 1 + visible.length) % visible.length,
    );
  }, [visible.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, closeLightbox, nextLightbox, prevLightbox]);

  const activeItem = lightboxIdx !== null ? visible[lightboxIdx] : null;

  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-lime">
              Inside the workbench
            </p>
            <h2 className="mt-2 text-3xl text-white sm:text-4xl">
              Labs, builds &amp; sessions across every grade
            </h2>
            <p className="mt-3 text-lg text-white/80">
              Unbranded highlights from our lab zones, foundational activities,
              robotics prototypes, drone builds, and educator prep.
            </p>
          </div>

          <Link href="/gallery" className="btn btn-lime-on-dark shrink-0">
            View all {mediaLibrary.length} visuals &amp; data
          </Link>
        </div>

        <div
          role="group"
          aria-label="Filter homepage highlights"
          className="mt-7 flex flex-wrap gap-2"
        >
          {teaserCategories.map((cat) => {
            const selected = cat === category;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-lg border-2 px-3 py-1.5 text-sm font-semibold transition ${
                  selected
                    ? "border-lime bg-lime text-navy"
                    : "border-white/30 bg-transparent text-white hover:border-lime hover:text-lime"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="mt-4 text-xs text-white/70">
          Showing {visible.length} {visible.length === 1 ? "highlight" : "highlights"}
          {category !== "All" ? ` in ${category}` : ""} · Full archive on{" "}
          <Link href="/gallery" className="underline hover:text-lime">
            /gallery
          </Link>
        </p>

        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, i) => {
            const missing = failedSrcs[item.src];
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  className="group block w-full overflow-hidden rounded-xl border-2 border-white/20 bg-white/5 text-left transition duration-300 hover:-translate-y-1 hover:border-lime hover:shadow-[0_10px_28px_rgb(0_0_0/0.35)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                    {!missing ? (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        onError={() =>
                          setFailedSrcs((prev) => ({ ...prev, [item.src]: true }))
                        }
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="photo-placeholder flex h-full w-full items-center justify-center p-4 text-center">
                        <span className="rounded bg-navy px-3 py-1 text-xs font-bold text-lime">
                          {item.category}
                        </span>
                      </div>
                    )}
                    <span className="absolute left-2.5 top-2.5 rounded bg-navy/85 px-2 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-lime backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 rounded bg-white/90 px-2 py-0.5 text-[11px] font-medium text-navy">
                      {item.visualNote}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg text-white group-hover:text-lime">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-white/75">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="stage-fade-in fixed inset-0 z-50 flex items-center justify-center bg-navy/92 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border-2 border-lime bg-navy shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 p-4 sm:p-5">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-lime">
                  {activeItem.category} · {activeItem.visualNote}
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-white">
                  {activeItem.title}
                </p>
                <p className="text-sm text-white/80">{activeItem.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                {visible.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevLightbox}
                      aria-label="Previous item"
                      className="btn btn-outline-light px-3 py-1.5 text-sm"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={nextLightbox}
                      aria-label="Next item"
                      className="btn btn-outline-light px-3 py-1.5 text-sm"
                    >
                      Next
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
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
