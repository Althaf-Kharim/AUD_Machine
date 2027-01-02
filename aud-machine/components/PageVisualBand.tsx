"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { mediaById, type MediaItem } from "@/lib/media";

type PageVisualBandProps = {
  mediaIds: string[];
  eyebrow?: string;
  heading?: string;
  caption?: string;
  showGalleryLink?: boolean;
  tone?: "light" | "haze" | "navy";
};

export default function PageVisualBand({
  mediaIds,
  eyebrow,
  heading,
  caption,
  showGalleryLink = true,
  tone = "light",
}: PageVisualBandProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const items = mediaIds
    .map((id) => mediaById[id])
    .filter((item): item is MediaItem => Boolean(item));
  const isDark = tone === "navy";

  const wrapperClass =
    tone === "navy"
      ? "bg-navy text-white"
      : tone === "haze"
        ? "border-y-2 border-navy/10 bg-haze"
        : "";

  const gridClass =
    items.length === 1
      ? "grid-cols-1"
      : items.length === 2
        ? "md:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className={wrapperClass}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {(eyebrow || heading || caption) && (
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              {eyebrow && (
                <p
                  className={`font-heading text-xs font-bold uppercase tracking-widest ${
                    isDark ? "text-lime" : "text-steel"
                  }`}
                >
                  {eyebrow}
                </p>
              )}
              {heading && (
                <h2 className={`mt-1.5 text-2xl sm:text-3xl ${isDark ? "text-white" : ""}`}>
                  {heading}
                </h2>
              )}
              {caption && (
                <p className={`mt-2 ${isDark ? "text-white/80" : "text-ink"}`}>
                  {caption}
                </p>
              )}
            </div>
            {showGalleryLink && (
              <Link
                href="/gallery"
                className={`btn shrink-0 ${isDark ? "btn-outline-light" : "btn-outline"}`}
              >
                Open full gallery
              </Link>
            )}
          </div>
        )}

        <div className={`grid gap-6 ${gridClass}`}>
          {items.map((item) => {
            const aspectClass =
              item.aspect === "16:9" ? "aspect-[16/9]" : "aspect-[4/3]";
            const isMissing = failed[item.src];
            return (
              <figure
                key={item.id}
                className={`overflow-hidden rounded-xl border-2 ${
                  isDark ? "border-white/25 bg-white/5" : "border-navy bg-white"
                }`}
              >
                <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                  {!isMissing ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={
                        items.length === 1
                          ? "(min-width: 1024px) 1024px, 100vw"
                          : "(min-width: 768px) 48vw, 100vw"
                      }
                      onError={() =>
                        setFailed((prev) => ({ ...prev, [item.src]: true }))
                      }
                      className="object-cover transition duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="photo-placeholder flex h-full w-full items-center justify-center p-4">
                      <span className="rounded bg-navy px-3 py-1 text-xs font-bold text-lime">
                        {item.title}
                      </span>
                    </div>
                  )}
                  <span className="absolute bottom-2.5 right-2.5 rounded bg-navy/85 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                    {item.visualNote}
                  </span>
                </div>
                <figcaption className="p-4">
                  <p
                    className={`font-heading text-base font-bold ${
                      isDark ? "text-white" : "text-navy"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`mt-1 text-sm ${
                      isDark ? "text-white/75" : "text-ink"
                    }`}
                  >
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
