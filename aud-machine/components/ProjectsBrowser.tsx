"use client";

import Link from "next/link";
import { useState } from "react";
import { bands } from "@/lib/curriculum";

const SUBJECTS = ["All", "Science", "Technology", "Engineering", "Mathematics"] as const;

export default function ProjectsBrowser() {
  const [selectedBand, setSelectedBand] = useState<string>("all");
  const [selectedSubject, setSelectedSubject] = useState<string>("All");

  const visibleBands = bands
    .filter((band) => selectedBand === "all" || band.id === selectedBand)
    .map((band) => ({
      ...band,
      projects: band.projects.filter(
        (p) => selectedSubject === "All" || p.stem.includes(selectedSubject),
      ),
    }))
    .filter((band) => band.projects.length > 0);

  const visibleCount = visibleBands.reduce(
    (total, band) => total + band.projects.length,
    0,
  );

  return (
    <div className="space-y-10">
      <div className="space-y-5 rounded-xl border-2 border-navy/15 bg-haze p-5 sm:p-6">
        <div>
          <p
            id="filter-grade-label"
            className="text-sm font-semibold text-navy"
          >
            Filter by grade band
          </p>
          <div
            role="group"
            aria-labelledby="filter-grade-label"
            className="mt-2 flex flex-wrap gap-2"
          >
            <button
              type="button"
              aria-pressed={selectedBand === "all"}
              onClick={() => setSelectedBand("all")}
              className={`btn cursor-pointer px-3 py-1.5 text-sm ${
                selectedBand === "all" ? "btn-primary" : "btn-outline bg-white"
              }`}
            >
              All grades
            </button>
            {bands.map((band) => (
              <button
                key={band.id}
                type="button"
                aria-pressed={selectedBand === band.id}
                onClick={() => setSelectedBand(band.id)}
                className={`btn cursor-pointer px-3 py-1.5 text-sm ${
                  selectedBand === band.id
                    ? "btn-primary"
                    : "btn-outline bg-white"
                }`}
              >
                {band.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p
            id="filter-subject-label"
            className="text-sm font-semibold text-navy"
          >
            Filter by STEM subject
          </p>
          <div
            role="group"
            aria-labelledby="filter-subject-label"
            className="mt-2 flex flex-wrap gap-2"
          >
            {SUBJECTS.map((subject) => (
              <button
                key={subject}
                type="button"
                aria-pressed={selectedSubject === subject}
                onClick={() => setSelectedSubject(subject)}
                className={`btn cursor-pointer px-3 py-1.5 text-sm ${
                  selectedSubject === subject
                    ? "btn-dark"
                    : "btn-outline bg-white"
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        <p aria-live="polite" className="text-sm font-medium text-navy/80">
          Showing {visibleCount} project{visibleCount === 1 ? "" : "s"} from the
          AY 2027–28 curriculum.
        </p>
      </div>

      {visibleBands.length === 0 ? (
        <p className="rounded-xl border-2 border-navy/15 p-8 text-center">
          No projects match that filter combination.
        </p>
      ) : (
        <div className="space-y-12">
          {visibleBands.map((band) => (
            <section key={band.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-navy pb-3">
                <h2 className="text-2xl sm:text-3xl">
                  {band.label}: {band.name}
                </h2>
                <Link
                  href={`/curriculum#${band.id}`}
                  className="text-sm font-semibold text-navy underline"
                >
                  Open in curriculum
                </Link>
              </div>
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {band.projects.map((project) => (
                  <li
                    key={`${band.id}-${project.n}`}
                    className="flex flex-col justify-between rounded-xl border-2 border-navy/15 bg-white p-5"
                  >
                    <div>
                      <p className="font-heading text-sm font-bold text-steel">
                        {band.label} · Project {project.n}
                      </p>
                      <h3 className="mt-1 text-lg">{project.title}</h3>
                      <p className="mt-2">{project.outcome}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium">
                      {project.stem.map((s) => (
                        <span
                          key={s}
                          className="rounded bg-haze px-2 py-0.5 text-navy"
                        >
                          {s}
                        </span>
                      ))}
                      <span className="text-ink/80">{project.goals}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

