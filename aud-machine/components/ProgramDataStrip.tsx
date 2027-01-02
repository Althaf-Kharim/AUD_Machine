import Link from "next/link";
import { getCurriculumStats, verifiedHighlights } from "@/lib/program-stats";

type ProgramDataStripProps = {
  tone?: "light" | "haze" | "navy";
  showBreakdown?: boolean;
  showCta?: boolean;
};

export default function ProgramDataStrip({
  tone = "haze",
  showBreakdown = false,
  showCta = true,
}: ProgramDataStripProps) {
  const stats = getCurriculumStats();
  const isDark = tone === "navy";

  const wrapperClass =
    tone === "navy"
      ? "bg-navy text-white"
      : tone === "haze"
        ? "border-y-2 border-navy/15 bg-haze"
        : "border-y-2 border-navy/10 bg-white";

  const cards = [
    {
      value: String(stats.totalProjects),
      label: "Hands-on projects",
      detail: `Grades 1–10 (AY 2027–28 PDF)`,
    },
    {
      value: String(stats.gradeBandCount),
      label: "Grade bands",
      detail: "Structured year-on-year progression",
    },
    ...verifiedHighlights.slice(0, 2),
    {
      value: String(stats.uniqueSdgs.length),
      label: "UN SDGs mapped",
      detail: `Plus ${stats.cgProjectCount} competency-goal projects`,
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
              Programme snapshot · verified curriculum data
            </p>
            <h2 className={`mt-2 text-2xl sm:text-3xl ${isDark ? "text-white" : ""}`}>
              What goes inside an AUD Machine programme
            </h2>
            <p className={`mt-2 text-base sm:text-lg ${isDark ? "text-white/80" : "text-ink"}`}>
              Every figure below comes directly from our AY 2027–28 curriculum
              library and published CBSE Composite Skill Lab guidelines—no
              inflated school or award counts.
            </p>
          </div>
          {showCta && (
            <Link
              href="/gallery"
              className={`btn shrink-0 ${isDark ? "btn-lime-on-dark" : "btn-outline"}`}
            >
              See gallery &amp; data
            </Link>
          )}
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.label}
              className={`rounded-xl border p-5 ${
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

        {showBreakdown && (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Projects by grade band bar chart */}
            <div
              className={`rounded-xl border p-6 ${
                isDark ? "border-white/15 bg-white/5" : "border-navy/12 bg-white"
              }`}
            >
              <h3 className={`text-xl ${isDark ? "text-white" : ""}`}>
                Projects per grade band ({stats.totalProjects} total)
              </h3>
              <p className={`mt-1 text-sm ${isDark ? "text-white/75" : "text-ink/80"}`}>
                Counted directly from our Grades 1–10 curriculum registry.
              </p>
              <ul className="mt-6 space-y-4">
                {stats.bandStats.map((b) => {
                  const widthPct = Math.round((b.projectCount / stats.maxBandProjects) * 100);
                  return (
                    <li key={b.id}>
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className={`font-semibold ${isDark ? "text-white" : "text-navy"}`}>
                          {b.label}:{" "}
                          <span className={`font-normal ${isDark ? "text-white/75" : "text-ink"}`}>
                            {b.name}
                          </span>
                        </span>
                        <span className={`shrink-0 font-heading font-bold ${isDark ? "text-lime" : "text-navy"}`}>
                          {b.projectCount}
                        </span>
                      </div>
                      <div
                        className={`mt-1.5 h-3 w-full overflow-hidden rounded-full ${
                          isDark ? "bg-white/15" : "bg-haze"
                        }`}
                      >
                        <div
                          className={`h-full rounded-full ${isDark ? "bg-lime" : "bg-navy"}`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* STEM subject integration bar chart */}
            <div
              className={`rounded-xl border p-6 ${
                isDark ? "border-white/15 bg-white/5" : "border-navy/12 bg-white"
              }`}
            >
              <h3 className={`text-xl ${isDark ? "text-white" : ""}`}>
                STEM subject links across {stats.totalProjects} projects
              </h3>
              <p className={`mt-1 text-sm ${isDark ? "text-white/75" : "text-ink/80"}`}>
                Projects connect multiple subjects, so percentages exceed 100%.
              </p>
              <ul className="mt-6 space-y-4">
                {stats.subjects.map((s) => (
                  <li key={s.subject}>
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className={`font-semibold ${isDark ? "text-white" : "text-navy"}`}>
                        {s.subject}
                      </span>
                      <span className={`shrink-0 font-heading font-bold ${isDark ? "text-lime" : "text-navy"}`}>
                        {s.count} projects ({s.percent}%)
                      </span>
                    </div>
                    <div
                      className={`mt-1.5 h-3 w-full overflow-hidden rounded-full ${
                        isDark ? "bg-white/15" : "bg-haze"
                      }`}
                    >
                      <div
                        className={`h-full rounded-full ${
                          isDark && s.subject === "Science" ? "bg-mist" : s.barClass
                        }`}
                        style={{ width: `${s.percent}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-navy/10 pt-4">
                <p className={`text-xs font-semibold uppercase tracking-wider ${isDark ? "text-lime" : "text-steel"}`}>
                  Mapped UN Sustainable Development Goals
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {stats.uniqueSdgs.map((num) => (
                    <li
                      key={num}
                      className={`rounded-md px-2.5 py-1 font-heading text-xs font-bold ${
                        isDark
                          ? "bg-white/15 text-white"
                          : "bg-haze text-navy"
                      }`}
                    >
                      SDG {num}
                    </li>
                  ))}
                  <li
                    className={`rounded-md px-2.5 py-1 font-heading text-xs font-bold ${
                      isDark ? "bg-lime/25 text-lime" : "border border-navy/15 bg-lime/20 text-navy"
                    }`}
                  >
                    + {stats.cgProjectCount} CG Life/Service projects
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
