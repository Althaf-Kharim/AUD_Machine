import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import PageVisualBand from "@/components/PageVisualBand";
import { fiveE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Teacher training",
  description:
    "Practical teacher training and mentoring from AUD Machine, from short monthly sessions to a full-year programme for school STEM labs.",
};

const formats = [
  {
    title: "Orientation for lab launch",
    text: "Walkthroughs covering room layout, tool organisation, safety routines and running first classroom activities with confidence.",
  },
  {
    title: "Short monthly sessions",
    text: "Regular check-ins focused on upcoming curriculum projects, troubleshooting hardware and answering classroom questions.",
  },
  {
    title: "Full-year programme with mentoring",
    text: "Ongoing coaching across the academic year, pairing lesson preparation with project mentoring and review.",
  },
];

const focusAreas = [
  "Facilitating hands-on lessons using the 5E framework",
  "Setting up and managing electronics, sensors, tools and safe workspaces",
  "Guiding students through debugging, testing and design iteration",
  "Connecting lab projects back to science, technology, engineering and maths",
  "Assessing practical understanding through reflection and student builds",
  "Preparing student showcases and school exhibitions",
];

export default function TeacherTrainingPage() {
  return (
    <>
      <DomainBackdrop domain="stem" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Educator Enablement
          </p>
          <h1 className="mt-4 text-3xl sm:text-5xl">Teacher training</h1>
          <p className="mt-5 max-w-2xl text-lg">
            A lab succeeds when teachers feel comfortable running it. Our
            training prepares your staff to facilitate hands-on STEM sessions
            with clarity and confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <Link href="/how-we-work" className="btn btn-outline">
              See how we work
            </Link>
          </div>
          </div>
        </section>
      </DomainBackdrop>

      <DomainBackdrop domain="stem" surface="ivory">
        <PageVisualBand
          mediaIds={["teacher-training-workshop", "instructor-4wd-bench"]}
          eyebrow="Educator enablement"
          heading="Hands-on prep before classroom delivery"
          tone="light"
        />

        <div className="aud-shell space-y-16 py-16">
        <section>
          <h2 className="text-2xl sm:text-3xl">Flexible training formats</h2>
          <p className="mt-3 text-lg">
            Training runs from short monthly sessions to a full-year programme
            with project mentoring, matched to your school&apos;s staff and
            timetable.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {formats.map((format) => (
              <li
                key={format.title}
                className="ios-gloss-card rounded-2xl border border-navy/12 bg-white p-6"
              >
                <h3 className="text-xl">{format.title}</h3>
                <p className="mt-2">{format.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">What sessions cover</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {focusAreas.map((item) => (
              <li
                key={item}
                className="border-t-4 border-lime pt-4 font-medium text-navy"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">Built around the 5E method</h2>
          <p className="mt-3 text-lg">
            Every project guide follows the same five-step rhythm so teachers
            can run lessons consistently across grade bands.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {fiveE.map((step) => (
              <span
                key={step.name}
                className="rounded-full border border-navy/15 bg-haze/80 px-4 py-2 font-heading text-sm font-bold text-navy"
              >
                {step.name}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">
            Plan training for your teaching team
          </h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Tell us about your team size, grade levels and lab setup and we will
            tailor the training schedule with you.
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

