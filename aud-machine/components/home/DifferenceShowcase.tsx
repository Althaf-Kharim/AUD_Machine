"use client";

import Link from "next/link";
import { useState } from "react";
import { comparisonRows } from "@/lib/showcase";

export default function DifferenceShowcase() {
  const [split, setSplit] = useState(58); // % width revealing AUD Machine side

  return (
    <section className="overflow-hidden border-y-2 border-navy/15">
      <div className="aud-shell py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
              Beyond kits · Building thinkers, makers &amp; innovators
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl">
              How AUD Machine works differently
            </h2>
            <p className="mt-4 text-lg">
              Drag the comparison slider to contrast a typical kit vendor against a
              full-year school STEM partner.
            </p>
          </div>
          <Link href="/curriculum" className="btn btn-outline shrink-0">
            See all 90 projects
          </Link>
        </div>

        {/* Interactive Reveal Slider — Typical Kit Vendor vs AUD Machine */}
        <div className="mt-10 rounded-2xl border border-navy/15 bg-haze/70 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex flex-wrap items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider">
              <span className="rounded-md border border-navy/30 bg-white px-2.5 py-1 text-navy/70">
                Typical kit vendor
              </span>
              <span aria-hidden="true" className="text-steel">⇄</span>
              <span className="rounded-full border border-navy/15 bg-lime/20 px-2.5 py-1 text-navy">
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
                className="shrink-0 whitespace-nowrap rounded-full border border-navy/20 bg-white px-3 py-1 text-xs font-semibold text-navy transition hover:bg-lime/20"
              >
                {split >= 85 ? "Show typical" : "Show AUD"}
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-navy/15 bg-white shadow-[0_14px_34px_-22px_rgba(1,25,88,0.2)]">
            {/* Base layer: Typical Kit Vendor */}
            <div className="grid divide-y-2 divide-navy/10 p-5 sm:p-7">
              {comparisonRows.map((row) => (
                <div
                  key={`typ-${row.dimension}`}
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
                    key={`aud-${row.dimension}`}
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

            {/* Divider line visual marker */}
            <div
              aria-hidden="true"
              style={{ left: `${split}%` }}
              className="pointer-events-none absolute inset-y-0 z-20 -ml-[2px] w-1 bg-lime shadow-[0_0_0_1px_var(--color-navy)]"
            >
              <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-navy/25 bg-white font-heading text-sm font-bold text-navy shadow-md">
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
      </div>
    </section>
  );
}
