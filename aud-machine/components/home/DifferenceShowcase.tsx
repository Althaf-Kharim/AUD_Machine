"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { comparisonRows, buildStages } from "@/lib/showcase";

export default function DifferenceShowcase() {
  const [split, setSplit] = useState(58); // % width revealing AUD Machine side
  const [activeStage, setActiveStage] = useState(0);
  const [failedStageImgs, setFailedStageImgs] = useState<Record<string, boolean>>({});

  const stage = buildStages[activeStage] ?? buildStages[0];
  const progressPct = ((activeStage + 1) / buildStages.length) * 100;

  return (
    <section className="overflow-hidden border-y-2 border-navy/15 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
            Beyond kits · Building thinkers, makers &amp; innovators
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl">
            How AUD Machine works differently
          </h2>
          <p className="mt-4 text-lg">
            Drag the comparison slider to contrast a typical kit vendor against a
            full-year school STEM partner—then explore how one lesson moves from
            curiosity to working hardware.
          </p>
        </div>

        {/* Part A: Interactive Reveal Slider — Typical Kit Vendor vs AUD Machine */}
        <div className="mt-10 rounded-xl border-2 border-navy bg-haze p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider">
              <span className="rounded-md border border-navy/30 bg-white px-2.5 py-1 text-navy/70">
                Typical kit vendor
              </span>
              <span aria-hidden="true" className="text-steel">⇄</span>
              <span className="rounded-md border border-navy bg-lime px-2.5 py-1 text-navy">
                AUD Machine partner
              </span>
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="aud-compare-slider" className="text-xs font-semibold text-navy">
                Compare view
              </label>
              <input
                id="aud-compare-slider"
                type="range"
                min={0}
                max={100}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                className="aud-range w-32 sm:w-44"
                aria-label="Slide to compare typical kit vendors with AUD Machine"
              />
              <button
                type="button"
                onClick={() => setSplit(split >= 85 ? 12 : 100)}
                className="rounded-md border-2 border-navy bg-white px-2.5 py-1 text-xs font-semibold text-navy transition hover:bg-lime"
              >
                {split >= 85 ? "Show typical" : "Show AUD"}
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border-2 border-navy bg-white">
            {/* Base layer: Typical Kit Vendor */}
            <div className="grid divide-y-2 divide-navy/10 p-5 sm:p-7">
              {comparisonRows.map((row) => (
                <div
                  key={`typ-${row.id}`}
                  className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6"
                >
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-navy/55">
                    {row.dimension}
                  </p>
                  <p className="text-base text-ink/75 sm:text-lg">
                    <span className="mr-2 inline-block rounded bg-coral/15 px-2 py-0.5 text-xs font-bold text-coral">
                      Typical
                    </span>
                    {row.typical}
                  </p>
                </div>
              ))}
            </div>

            {/* Revealed overlay: AUD Machine Partner (clipped smoothly left→right) */}
            <div
              aria-hidden={split < 15}
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              className="pointer-events-none absolute inset-0 bg-navy p-5 text-white transition-[clip-path] duration-100 ease-out sm:p-7"
            >
              <div className="grid divide-y-2 divide-white/15">
                {comparisonRows.map((row) => (
                  <div
                    key={`aud-${row.id}`}
                    className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6"
                  >
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-lime">
                      {row.dimension}
                    </p>
                    <p className="text-base text-white sm:text-lg">
                      <span className="mr-2 inline-block rounded bg-lime px-2 py-0.5 text-xs font-bold text-navy">
                        AUD
                      </span>
                      {row.aud}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Draggable divider line visual marker */}
            <div
              aria-hidden="true"
              style={{ left: `${split}%` }}
              className="pointer-events-none absolute inset-y-0 z-20 -ml-[2px] w-1 bg-lime shadow-[0_0_0_1px_var(--color-navy)]"
            >
              <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-navy bg-lime font-heading text-sm font-bold text-navy shadow-[2px_2px_0_0_var(--color-navy)]">
                ⇄
              </span>
            </div>
          </div>

          <p className="mt-3 text-xs text-ink/75">
            Tip: drag the range slider above (or tap{" "}
            <strong className="text-navy">Show typical / Show AUD</strong>) to inspect
            every row clearly on mobile and desktop.
          </p>
        </div>

        {/* Part B: Interactive 5E Circuit Pipeline */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl">Inside one 5E lab session</h3>
              <p className="mt-2 max-w-2xl text-base text-ink/85">
                Click any stage along the circuit rail to see how students move from
                a question to a working build.
              </p>
            </div>
            <Link href="/curriculum" className="btn btn-outline">
              See all 90 projects
            </Link>
          </div>

          {/* Interactive Circuit Rail */}
          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="absolute left-6 right-6 top-6 hidden h-3 rounded-full bg-haze border border-navy/20 md:block"
            >
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full rounded-full bg-lime transition-all duration-500 ease-out"
              />
            </div>

            <div
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5"
              role="tablist"
              aria-label="5E lesson stages"
            >
              {buildStages.map((s, i) => {
                const isSelected = i === activeStage;
                const isDone = i <= activeStage;
                return (
                  <button
                    key={s.label}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStage(i)}
                    className={`group relative z-10 flex flex-col items-start rounded-xl border-2 p-3 text-left transition md:items-center md:text-center ${
                      isSelected
                        ? "border-navy bg-navy text-white shadow-[4px_4px_0_0_var(--color-lime)]"
                        : "border-navy/20 bg-white text-navy hover:border-navy hover:bg-haze"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-heading text-sm font-bold transition ${
                        isSelected
                          ? "border-lime bg-lime text-navy"
                          : isDone
                            ? "border-navy bg-lime/40 text-navy"
                            : "border-navy/40 bg-white text-navy"
                      }`}
                    >
                      {s.step}
                    </span>
                    <span
                      className={`mt-2.5 font-heading text-base font-bold ${
                        isSelected ? "text-lime" : "text-navy"
                      }`}
                    >
                      {s.label}
                    </span>
                    <span
                      className={`text-xs ${
                        isSelected ? "text-white/80" : "text-ink/70"
                      }`}
                    >
                      {s.phase}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Detail Card */}
          <div
            key={stage.step}
            className="stage-fade-in mt-6 grid gap-6 overflow-hidden rounded-xl border-2 border-navy bg-haze p-5 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md bg-navy px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-lime">
                Stage {stage.step} · {stage.label}
              </span>
              <h4 className="mt-3 text-2xl sm:text-3xl">{stage.headline}</h4>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border-2 border-navy/15 bg-white p-4">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-steel">
                    What students do
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {stage.studentAction}
                  </p>
                </div>
                <div className="rounded-lg border-2 border-navy/15 bg-white p-4">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-steel">
                    How teachers guide
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {stage.teacherRole}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border-2 border-navy bg-mist">
                {!failedStageImgs[stage.imageSrc] ? (
                  <Image
                    src={stage.imageSrc}
                    alt={stage.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 36vw, 100vw"
                    onError={() =>
                      setFailedStageImgs((prev) => ({
                        ...prev,
                        [stage.imageSrc]: true,
                      }))
                    }
                    className="object-cover"
                  />
                ) : (
                  <div className="photo-placeholder flex h-full w-full items-end p-3">
                    <span className="rounded bg-white px-2.5 py-1 text-xs font-semibold text-navy">
                      {stage.label}: {stage.phase}
                    </span>
                  </div>
                )}
                <span className="absolute bottom-2.5 right-2.5 rounded bg-navy/85 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  {stage.visualNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
