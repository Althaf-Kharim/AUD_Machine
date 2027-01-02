"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { heroSlides, type ShowcaseSlide } from "@/lib/showcase";
import { mediaById } from "@/lib/media";

const INTERVAL_MS = 5400;
const MOTIONS = ["zoom-in", "pan-right", "zoom-out", "pan-left"] as const;

type FlexibleSlide = Partial<ShowcaseSlide> & {
  id: string;
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  label?: string;
  caption?: string;
  category?: string;
  visualNote?: string;
  type?: "image" | "video";
  poster?: string;
  motion?: (typeof MOTIONS)[number];
};

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function getReducedMotionServerSnapshot() {
  return false;
}

export default function HeroShowcase({
  slides = heroSlides as FlexibleSlide[],
}: {
  slides?: FlexibleSlide[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const total = slides.length;
  const active = slides[index] ?? slides[0];
  const isRunning = !paused && !hovered && !reducedMotion && total > 1;

  const goNext = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const goPrev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(goNext, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isRunning, goNext, index]);

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const getTitle = (s: FlexibleSlide) => s.label ?? s.title ?? mediaById[s.id]?.title ?? "Lab Highlight";
  const getCaption = (s: FlexibleSlide) => s.caption ?? s.subtitle ?? mediaById[s.id]?.caption ?? "";
  const getCategory = (s: FlexibleSlide) => s.category ?? mediaById[s.id]?.category ?? "Lab Spaces";
  const getNote = (s: FlexibleSlide) => s.visualNote ?? mediaById[s.id]?.visualNote ?? "Enhanced lab view";

  const activeCategory = getCategory(active);
  const activeTitle = getTitle(active);
  const activeCaption = getCaption(active);
  const activeNote = getNote(active);

  return (
    <div
      className="vintage-frame mx-auto w-full max-w-[540px] rounded-[20px] p-2 sm:p-2.5 lg:ml-auto lg:mr-0 xl:max-w-[580px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="AUD Machine lab highlights slideshow"
    >
      {/* Subtle vintage drafting registration ticks on corners */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-navy/35" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-1.5 -top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-navy/35" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-navy/35" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-navy/35" />

      {/* Compact 16:10 photo stage — balanced proportion at 110% & 125% zoom */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[13px] border border-navy/12 bg-navy/95">
        {slides.map((slide, i) => {
          const isActive = i === index;
          const missing = failedSrcs[slide.src];
          const motion = slide.motion ?? MOTIONS[i % MOTIONS.length];

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
              }`}
            >
              {!missing && slide.type === "video" ? (
                <video
                  src={slide.src}
                  poster={slide.poster}
                  autoPlay={isActive && !reducedMotion}
                  muted
                  loop
                  playsInline
                  onError={() => markFailed(slide.src)}
                  className="h-full w-full object-cover"
                />
              ) : !missing ? (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1280px) 580px, (min-width: 1024px) 500px, 100vw"
                  onError={() => markFailed(slide.src)}
                  className={`object-cover ${
                    isActive && !reducedMotion ? `ken-burns-${motion}` : ""
                  }`}
                />
              ) : (
                <div className="photo-placeholder flex h-full w-full flex-col items-center justify-center p-5 text-center">
                  <span className="rounded-full bg-navy px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-lime">
                    {getCategory(slide)}
                  </span>
                  <p className="mt-2.5 rounded-lg bg-cream/95 px-3.5 py-1.5 font-heading text-sm font-bold text-navy">
                    {getTitle(slide)}
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient for clean text legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/82 via-navy/32 to-transparent"
              />
            </div>
          );
        })}

        {/* Top floating frosted pills */}
        <div className="absolute inset-x-2.5 top-2.5 z-20 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-lime/45 bg-navy/70 px-2.5 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-lime backdrop-blur-md">
              {activeCategory}
            </span>
            <span className="rounded-full border border-white/25 bg-cream/82 px-2.5 py-0.5 text-[10px] font-medium text-navy backdrop-blur-md">
              {activeNote}
            </span>
          </div>
          <span className="rounded-full border border-white/20 bg-navy/65 px-2.5 py-0.5 font-heading text-[10.5px] font-bold tabular-nums text-cream backdrop-blur-md">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Bottom caption overlay */}
        <div className="absolute inset-x-3.5 bottom-3 z-20 text-cream">
          <p className="truncate font-heading text-[15px] font-bold leading-snug">
            {activeTitle}
          </p>
          {activeCaption && (
            <p className="mt-0.5 line-clamp-1 text-[12px] text-cream/85">
              {activeCaption}
            </p>
          )}
        </div>
      </div>

      {/* Slim frosted vintage control rail underneath */}
      <div className="relative mt-2 flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-ivory/75 px-3 py-2 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="absolute inset-x-3 top-0 h-[2px] overflow-hidden rounded-full bg-navy/10"
        >
          <div
            key={`${index}-${isRunning ? "run" : "stop"}`}
            style={isRunning ? { animationDuration: `${INTERVAL_MS}ms` } : undefined}
            className={`h-full bg-gradient-to-r from-steel to-lime ${
              isRunning ? "slide-progress-anim" : "w-full opacity-35"
            }`}
          />
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose showcase slide">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${getTitle(s)}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-navy/88"
                  : "w-2 bg-navy/20 hover:bg-steel/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="glass-icon-btn"
          >
            <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12.5 5l-5 5 5 5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            aria-pressed={paused}
            className="glass-icon-btn"
          >
            {paused ? (
              <svg viewBox="0 0 20 20" width="11" height="11" fill="currentColor">
                <path d="M6.5 4.5l9 5.5-9 5.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" width="11" height="11" fill="currentColor">
                <rect x="5.2" y="4.2" width="3.2" height="11.6" rx="1" />
                <rect x="11.6" y="4.2" width="3.2" height="11.6" rx="1" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="glass-icon-btn"
          >
            <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.5 5l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
