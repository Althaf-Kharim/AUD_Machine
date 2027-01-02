import Link from "next/link";
import { getCurriculumStats, verifiedHighlights } from "@/lib/program-stats";

type ProgramDataStripProps = {
  tone?: "light" | "haze" | "navy" | "ivory";
  showCta?: boolean;
};

export default function ProgramDataStrip({
  tone = "haze",
  showCta = true,
}: ProgramDataStripProps) {
  const stats = getCurriculumStats();
  const isDark = tone === "navy";

  const wrapperClass =
    tone === "navy"
      ? "bg-navy text-white"
      : tone === "haze"
        ? "border-y border-navy/10 bg-haze"
        : tone === "ivory"
          ? "border-y border-navy/10 bg-ivory"
          : "border-y border-navy/10 bg-transparent";

  const cards = [
    {
      value: String(stats.gradeBandCount),
      label: "Grade bands",
      detail: "Structured Grades 1–10 progression",
    },
    ...verifiedHighlights.slice(0, 3),
    {
      value: String(stats.uniqueSdgs.length),
      label: "UN SDGs mapped",
      detail: "Connected across practical modules",
    },
    verifiedHighlights[3],
  ];

  return (
    <section className={wrapperClass}>
      <div className="aud-shell py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p
              className={`font-heading text-xs font-bold uppercase tracking-widest ${
                isDark ? "text-lime" : "text-steel"
              }`}
            >
              Programme snapshot · verified structure
            </p>
            <h2 className={`mt-2 text-2xl sm:text-3xl ${isDark ? "text-white" : ""}`}>
              What goes inside an AUD Machine programme
            </h2>
            <p className={`mt-2 text-base sm:text-lg ${isDark ? "text-white/80" : "text-ink"}`}>
              Grounded in published NEP 2020, NCF-SE 2023, and CBSE Composite
              Skill Lab frameworks—no inflated school or award counts.
            </p>
          </div>
          {showCta && (
            <Link
              href="/solutions"
              className={`btn shrink-0 ${isDark ? "btn-lime-on-dark" : "btn-outline"}`}
            >
              Explore lab models
            </Link>
          )}
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.label}
              className={`ios-gloss-card rounded-2xl border p-5 ${
                isDark
                  ? "border-white/15 bg-white/5"
                  : "border-navy/12 bg-white"
              }`}
            >
              <dt
                className={`font-heading text-sm font-semibold ${
                  isDark ? "text-white/80" : "text-steel"
                }`}
              >
                {c.label}
              </dt>
              <dd
                className={`mt-1 font-heading text-3xl font-extrabold sm:text-4xl ${
                  isDark ? "text-lime" : "text-navy"
                }`}
              >
                {c.value}
              </dd>
              <p
                className={`mt-1.5 text-sm ${
                  isDark ? "text-white/70" : "text-ink/85"
                }`}
              >
                {c.detail}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
