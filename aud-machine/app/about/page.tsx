import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import PageVisualBand from "@/components/PageVisualBand";
import ProgramDataStrip from "@/components/ProgramDataStrip";
import { pillars } from "@/lib/content";
import { differences } from "@/lib/home";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "AUD Machine partners with K-12 schools on STEM laboratories, structured curriculum, teacher training, student projects and ongoing support.",
};

const scopeItems = [
  "Laboratory planning, equipment supply and installation",
  "Structured, grade-wise curriculum built around the 5E method",
  "Classroom delivery support or instructor deployment",
  "Teacher training and ongoing mentoring",
  "Student projects, showcases and exhibitions",
  "Year-on-year support, maintenance and review",
];

export default function AboutPage() {
  return (
    <>
      <DomainBackdrop domain="all" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <h1 className="text-3xl sm:text-5xl">About {site.name}</h1>
          <p className="mt-5 max-w-2xl text-lg">
            {site.fullName} is a STEM education, laboratory and innovation
            partner for K-12 schools. We bring laboratories, curriculum,
            equipment, teaching, teacher development, student projects and
            ongoing support together under one roof.
          </p>
          <p className="mt-4 max-w-2xl text-base text-navy/80">
            {site.tagline}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/solutions" className="btn btn-primary">
              Explore lab solutions
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Book a consultation
            </Link>
          </div>
          </div>
        </section>
      </DomainBackdrop>

      <DomainBackdrop domain="all" surface="ivory">
        <PageVisualBand
          mediaIds={["collaborative-blocks-table", "block-city-build"]}
          eyebrow="Who we are"
          heading="Collaborative learning, spatial planning & iteration"
          tone="light"
        />

        <ProgramDataStrip tone="light" showBreakdown />

        <div className="aud-shell space-y-16 py-16">
        <section>
          <h2 className="text-2xl sm:text-3xl">More than kits or coding classes</h2>
          <p className="mt-4 text-lg">
            A box of parts on a shelf does not build practical thinking. We work
            with schools so that physical spaces, curriculum, teachers and
            student outcomes fit the timetable and last beyond installation day.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {scopeItems.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-navy/12 bg-white p-5 font-medium text-navy"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">Our four focus areas</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <li
                key={pillar.title}
                className="rounded-xl border border-navy/12 bg-haze/70 p-6"
              >
                <h3 className="text-xl">{pillar.title}</h3>
                <p className="mt-2">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">How we approach learning</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2">
            {differences.map((d) => (
              <li key={d.title} className="border-t-4 border-lime pt-4">
                <h3 className="text-xl">{d.title}</h3>
                <p className="mt-2">{d.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Talk to us about your school</h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Share your grades, room space and goals. We will help you map a
            practical starting point.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-lime-on-dark">
              Book a consultation
            </Link>
            <Link href="/how-we-work" className="btn btn-outline-light">
              See how we work
            </Link>
          </div>
        </section>
        </div>
      </DomainBackdrop>
    </>
  );
}

