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
  tone?: "light" | "haze" | "navy" | "ivory";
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
  const items: MediaItem[] = mediaIds
    .map((id) => mediaById[id])
    .filter((item): item is MediaItem => Boolean(item));

  if (items.length === 0) return null;

  const isDark = tone === "navy";
  const wrapperClass =
    tone === "navy"
      ? "bg-navy text-white"
      : tone === "haze"
        ? "border-y border-navy/10 bg-haze"
        : tone === "ivory"
          ? "border-y border-navy/8 bg-ivory"
          : "";

  // Single-image editorial split: balanced widescreen composition instead of an oversized narrow box
  if (items.length === 1) {
    const item = items[0];
    const isMissing = failed[item.src];
    return (
      <section className={wrapperClass}>
        <div className="aud-shell py-14 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div
                className={`ios-gloss-card relative aspect-[16/10] w-full overflow-hidden rounded-2xl border ${
                  isDark ? "border-white/15 bg-white/5" : "border-navy/12 bg-haze"
                }`}
              >
                {!isMissing ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    onError={() =>
                      setFailed((prev) => ({ ...prev, [item.src]: true }))
                    }
                    className="object-cover"
                  />
                ) : (
                  <div className="photo-placeholder flex h-full w-full items-center justify-center p-6">
                    <span className="rounded-full bg-navy px-4 py-1.5 text-xs font-semibold text-lime">
                      {item.title}
                    </span>
                  </div>
                )}
                <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-navy backdrop-blur-sm">
                  {item.visualNote}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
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
                <h2 className={`mt-2 text-2xl sm:text-3xl lg:text-4xl ${isDark ? "text-white" : ""}`}>
                  {heading}
                </h2>
              )}
              <p className={`mt-4 text-base leading-relaxed sm:text-lg ${isDark ? "text-white/80" : "text-ink/85"}`}>
                {caption ?? item.caption}
              </p>

              <div className={`mt-6 rounded-xl border p-4 ${isDark ? "border-white/15 bg-white/5" : "border-navy/10 bg-white/80"}`}>
                <p className={`font-heading text-sm font-semibold ${isDark ? "text-lime" : "text-navy"}`}>
                  {item.title}
                </p>
                <p className={`mt-1 text-sm ${isDark ? "text-white/75" : "text-ink/75"}`}>
                  {item.caption}
                </p>
              </div>

              {showGalleryLink && (
                <div className="mt-7">
                  <Link
                    href="/gallery"
                    className={`btn ${isDark ? "btn-outline-light" : "btn-outline"} rounded-full`}
                  >
                    Open full gallery
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const gridClass =
    items.length === 2 ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className={wrapperClass}>
      <div className="aud-shell py-14 lg:py-20">
        {(eyebrow || heading || caption) && (
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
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
                <p className={`mt-2 ${isDark ? "text-white/80" : "text-ink/85"}`}>
                  {caption}
                </p>
              )}
            </div>
            {showGalleryLink && (
              <Link
                href="/gallery"
                className={`btn shrink-0 rounded-full ${isDark ? "btn-outline-light" : "btn-outline"}`}
              >
                Open full gallery
              </Link>
            )}
          </div>
        )}

        <div className={`grid gap-7 ${gridClass}`}>
          {items.map((item) => {
            const aspectClass =
              item.aspect === "16:9" ? "aspect-[16/9]" : "aspect-[4/3]";
            const isMissing = failed[item.src];
            return (
              <figure
                key={item.id}
                className={`ios-gloss-card overflow-hidden rounded-2xl border ${
                  isDark ? "border-white/15 bg-white/5" : "border-navy/12 bg-white"
                }`}
              >
                <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                  {!isMissing ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={
                        items.length === 2
                          ? "(min-width: 768px) 46vw, 100vw"
                          : "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                      }
                      onError={() =>
                        setFailed((prev) => ({ ...prev, [item.src]: true }))
                      }
                      className="object-cover transition duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="photo-placeholder flex h-full w-full items-center justify-center p-4">
                      <span className="rounded-full bg-navy px-3 py-1 text-xs font-semibold text-lime">
                        {item.title}
                      </span>
                    </div>
                  )}
                  <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-navy backdrop-blur-sm">
                    {item.visualNote}
                  </span>
                </div>
                <figcaption className="p-5">
                  <p
                    className={`font-heading text-base font-bold ${
                      isDark ? "text-white" : "text-navy"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`mt-1 text-sm ${
                      isDark ? "text-white/75" : "text-ink/80"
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
