"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { heroSlides, type ShowcaseSlide } from "@/lib/showcase";

const INTERVAL_MS = 5200;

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
  slides = heroSlides,
}: {
  slides?: ShowcaseSlide[];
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

  return (
    <div
      className="relative overflow-hidden rounded-xl border-2 border-navy bg-navy shadow-[6px_6px_0_0_var(--color-navy)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="AUD Machine lab highlights slideshow"
    >
      {/* Fixed 4:3 stage prevents layout shift */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy">
        {slides.map((slide, i) => {
          const isActive = i === index;
          const missing = failedSrcs[slide.src];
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
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  onError={() => markFailed(slide.src)}
                  className={`object-cover ${
                    isActive && !reducedMotion ? `ken-burns-${slide.motion}` : ""
                  }`}
                />
              ) : (
                <div className="photo-placeholder flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="rounded-md bg-navy px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-lime">
                    {slide.category}
                  </span>
                  <p className="mt-3 max-w-xs rounded-lg bg-white/95 px-4 py-2 font-heading text-base font-bold text-navy">
                    {slide.title}
                  </p>
                </div>
              )}

              {/* Subtle gradient scrim for crisp white caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/90 via-navy/45 to-transparent"
              />
            </div>
          );
        })}

        {/* Top bar: Category pill + honest visual tag + counter */}
        <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md border border-lime/60 bg-navy/85 px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-lime backdrop-blur-sm">
              {active.category}
            </span>
            <span className="rounded-md bg-white/90 px-2 py-1 text-[11px] font-medium text-navy backdrop-blur-sm">
              {active.visualNote}
            </span>
          </div>
          <span className="rounded-md bg-navy/80 px-2.5 py-1 font-heading text-xs font-bold tabular-nums text-white backdrop-blur-sm">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Bottom caption */}
        <div className="absolute inset-x-4 bottom-4 z-20 flex items-end justify-between gap-3">
          <div className="min-w-0 text-white">
            <p className="truncate font-heading text-base font-bold leading-snug sm:text-lg">
              {active.title}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs text-white/85 sm:text-sm">
              {active.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Controls & live lime progress rail */}
      <div className="relative flex items-center justify-between gap-3 border-t-2 border-navy bg-white px-3 py-2.5">
        {/* Progress bar at top edge of control strip */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-haze"
        >
          <div
            key={`${index}-${isRunning ? "run" : "stop"}`}
            style={
              isRunning
                ? { animationDuration: `${INTERVAL_MS}ms` }
                : undefined
            }
            className={`h-full bg-lime ${
              isRunning ? "slide-progress-anim" : "w-full opacity-40"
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
              aria-label={`Slide ${i + 1}: ${s.title}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-7 bg-navy"
                  : "w-2.5 bg-mist hover:bg-steel"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-navy/25 text-navy transition hover:border-navy hover:bg-haze"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12.5 5l-5 5 5 5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            aria-pressed={paused}
            className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-navy/25 text-navy transition hover:border-navy hover:bg-haze"
          >
            {paused ? (
              <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor">
                <path d="M6 4.5l9 5.5-9 5.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor">
                <rect x="5" y="4" width="3.5" height="12" rx="1" />
                <rect x="11.5" y="4" width="3.5" height="12" rx="1" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-navy/25 text-navy transition hover:border-navy hover:bg-haze"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.5 5l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
