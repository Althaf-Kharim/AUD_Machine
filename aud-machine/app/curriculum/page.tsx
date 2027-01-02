import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";
import { bands } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "STEM curriculum for Grades 1 to 10",
  description:
    "AUD Machine's grade-wise STEM curriculum: hands-on projects with learning outcomes, the subjects they connect, and the SDGs they support.",
};

export default function CurriculumPage() {
  return (
    <>
      <section className="bg-haze">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h1 className="text-3xl sm:text-5xl">Curriculum for Grades 1 to 10</h1>
          <p className="mt-5 max-w-2xl text-lg">
            A grade-wise path of hands-on projects for the 2027–28 academic
            year. Each project shows what students learn, which subjects it
            connects and which Sustainable Development Goals (SDGs) it
            supports. Lessons follow the 5E method: Engage, Explore, Explain,
            Elaborate, Evaluate.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {bands.map((b) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="btn btn-outline">
                  {b.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DomainBackdrop domain="stem" surface="ivory">
        <PageVisualBand
          mediaIds={["early-stem-mechanics", "python-data-station"]}
          eyebrow="Hands-on progression"
          heading="From tactile science & mechanics to sensor data analysis"
          tone="light"
        />

        <div className="mx-auto max-w-4xl px-4 pb-6 sm:px-6">
          <DomainMotionGraphic variant="ai" />
        </div>

        <div className="mx-auto max-w-4xl space-y-16 px-4 py-16 sm:px-6">
        {bands.map((b) => (
          <section key={b.id} id={b.id} className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl">
              {b.label}: {b.name}
            </h2>
            <p className="mt-2 text-lg">{b.text}</p>
            <p className="mt-1 text-sm">Curriculum title: {b.fullTitle}</p>

            <ol className="mt-6 divide-y-2 divide-navy/10 border-y-2 border-navy/10">
              {b.projects.map((p) => (
                <li key={p.n} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr]">
                  <span className="font-heading text-xl font-bold text-steel">{p.n}</span>
                  <div>
                    <h3 className="text-lg">{p.title}</h3>
                    <p className="mt-1">{p.outcome}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                      {p.stem.map((s) => (
                        <span key={s} className="rounded bg-haze px-2 py-0.5 font-medium text-navy">
                          {s}
                        </span>
                      ))}
                      <span>{p.goals}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Want this in your school?</h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Tell us your grades and timetable and we will plan the programme with you.
          </p>
          <Link href="/contact" className="btn btn-lime-on-dark mt-6">
            Book a consultation
          </Link>
        </section>
        </div>
      </DomainBackdrop>
    </>
  );
}
