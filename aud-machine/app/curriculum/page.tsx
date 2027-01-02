import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import ProgramDataStrip from "@/components/ProgramDataStrip";
import ScrollReveal from "@/components/ScrollReveal";
import { gradeCovers } from "@/lib/curriculum-overview";
import { getCurriculumStats } from "@/lib/program-stats";

export const metadata: Metadata = {
  title: "Curriculum overview (Grades 1 to 10)",
  description:
    "Explore AUD Machine's structured K-12 STEM, coding, electronics, robotics, and AI curriculum pathway from Grade 1 to Grade 10. Request the full grade-wise syllabus for your school.",
};

const badgeStyles = {
  mist: "bg-mist text-navy border-navy",
  lime: "bg-lime text-navy border-navy",
  steel: "bg-steel text-white border-navy",
  navy: "bg-navy text-lime border-navy",
} as const;

export default function CurriculumPage() {
  const stats = getCurriculumStats();

  return (
    <>
      <DomainBackdrop domain="stem" surface="ivory" className="border-b-2 border-navy/15">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="inline-block rounded-full border-2 border-navy bg-lime px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Grades 1 – 10 Pathway
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl sm:text-5xl">
            One progressive STEM &amp; innovation pathway across ten grades
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/90">
            Rather than repeating isolated one-off kit activities, AUD Machine
            structures {stats.totalProjects} hands-on builds across{" "}
            {stats.gradeBandCount} progressive grade bands—starting with
            tactile science and everyday mechanics in Grades 1–2 and advancing
            through circuits, robotics, IoT, and AI by Grade 10.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-primary">
              Request full syllabus &amp; sample lesson plans
            </Link>
            <Link href="/how-we-work" className="btn btn-outline">
              See how a 5E lesson runs
            </Link>
          </div>
        </section>
      </DomainBackdrop>

      <ProgramDataStrip tone="light" showBreakdown={false} showCta={false} />

      {/* Grade-band Cover Cards (Overview & competencies only — full chapter syllabus shared on consultation) */}
      <DomainBackdrop domain="all" surface="ivory" className="border-y-2 border-navy/15">
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
              Grade-band covers
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl">
              What students master at each stage
            </h2>
            <p className="mt-3 text-lg text-ink/85">
              Each grade band builds directly on the skills before it. Detailed
              chapter-by-chapter lesson plans, teacher guides, and lab mapping
              documents are shared directly with partner schools.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {gradeCovers.map((band, idx) => (
              <ScrollReveal key={band.id} delayMs={idx * 60}>
                <article
                  id={band.id}
                  className="ios-gloss-card grid overflow-hidden rounded-2xl border-2 border-navy lg:grid-cols-12"
                >
                  {/* Visual Cover Side */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-navy bg-haze lg:col-span-5 lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r-2">
                    <Image
                      src={band.imageSrc}
                      alt={band.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 38vw, 100vw"
                      className="object-cover transition duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-lg border-2 px-3 py-1 font-heading text-xs font-extrabold uppercase tracking-wider shadow-sm ${badgeStyles[band.accentTone]}`}
                      >
                        {band.gradeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Overview & Core Themes Side */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-steel">
                        {band.stageBadge}
                      </p>
                      <h3 className="mt-1.5 text-2xl sm:text-3xl">
                        {band.coverTitle}
                      </h3>
                      <p className="mt-3 text-base text-ink/90">
                        {band.subtitle}
                      </p>

                      <div className="mt-6">
                        <p className="font-heading text-xs font-bold uppercase tracking-wider text-navy">
                          Core focus areas
                        </p>
                        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {band.focusAreas.map((area) => (
                            <li
                              key={area}
                              className="flex items-start gap-2 rounded-xl border border-navy/12 bg-ivory px-3 py-2 text-sm text-ink"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1 h-2 w-2 shrink-0 rounded-full bg-lime ring-2 ring-navy"
                              />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {band.competencies.map((comp) => (
                          <span
                            key={comp}
                            className="rounded-full bg-haze px-3 py-1 font-heading text-xs font-semibold text-navy"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-steel">
                        {band.alignmentNote}
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </DomainBackdrop>

      {/* Motion illustration + Syllabus Request Gate */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <DomainMotionGraphic
              variant="ai"
              eyebrow="Progression in action"
              title="From foundational curiosity to applied AI"
              caption="Students graduate smoothly from physical mechanisms to sensors, code, and intelligent systems."
            />
          </div>

          <div className="ios-gloss-card rounded-2xl border-2 border-navy p-8 sm:p-10 lg:col-span-6">
            <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
              For principals &amp; academic coordinators
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl">
              Want to review the complete grade-wise syllabus?
            </h2>
            <p className="mt-3 text-base text-ink/90">
              We share our full 90-project scope &amp; sequence, sample 5E
              teacher lesson plans, and lab equipment mapping during a short
              academic walkthrough tailored to your school&apos;s timetable.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary">
                Request syllabus pack
              </Link>
              <Link href="/gallery" className="btn btn-outline">
                Explore lab gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
