import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";
import { fiveE } from "@/lib/content";
import { journey } from "@/lib/home";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "How AUD Machine partners with schools from the first consultation through lab setup, curriculum delivery, teacher training and ongoing support.",
};

const stepDetails = [
  "We discuss your grade levels, available rooms, timetable, existing equipment and learning goals.",
  "Together we choose the right lab format and map the curriculum to your academic calendar.",
  "We supply, organise and install the agreed lab stations, tools and learning resources.",
  "We train your teachers or deploy instructors so practical sessions start smoothly.",
  "Students build hands-on projects across the year, culminating in showcases and exhibitions.",
  "We review the programme each year and support maintenance, restocking and updates.",
];

export default function HowWeWorkPage() {
  return (
    <>
      <DomainBackdrop domain="iot" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <h1 className="text-3xl sm:text-5xl">How we work</h1>
          <p className="mt-5 max-w-2xl text-lg">
            Setting up a lab is only the start. We partner with schools through
            planning, installation, teaching, teacher development and yearly
            support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <Link href="/teacher-training" className="btn btn-outline">
              About teacher training
            </Link>
          </div>
          </div>
        </section>
      </DomainBackdrop>

      <DomainBackdrop domain="iot" surface="ivory">
        <PageVisualBand
          mediaIds={["coding-led-breadboard"]}
          eyebrow="From setup to sessions"
          heading="Concept-to-code delivery in every lab period"
          tone="light"
        />

        <div className="aud-shell pb-6">
          <DomainMotionGraphic variant="ecosystem" />
        </div>

        <div className="aud-shell space-y-16 py-16">
        <section>
          <h2 className="text-2xl sm:text-3xl">Six steps with your school</h2>
          <ol className="mt-8 space-y-4">
            {journey.map((step, i) => (
              <li
                key={step}
                className="ios-gloss-card grid gap-3 rounded-2xl border border-navy/12 bg-white p-6 sm:grid-cols-[3rem_1fr]"
              >
                <span className="font-heading text-2xl font-bold text-steel">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl">{step}</h3>
                  <p className="mt-2">{stepDetails[i]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">
            How every lesson is structured (5E method)
          </h2>
          <p className="mt-3 text-lg">
            Lessons follow the 5E framework so students discover concepts first
            and then apply them in practical builds.
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {fiveE.map((step, i) => (
              <li
                key={step.name}
                className="rounded-xl border border-navy/12 bg-haze/70 p-4"
              >
                <p className="font-heading text-sm font-bold text-steel">
                  {i + 1}
                </p>
                <h3 className="mt-1 text-lg">{step.name}</h3>
                <p className="mt-1 text-sm">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border border-navy/15 bg-haze/70 p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl">Start in phases or all at once</h2>
          <p className="mt-3">
            Schools do not have to commit to everything on day one. We can plan
            a single lab, a phased rollout across grades, or curriculum and
            teacher training for an existing space.
          </p>
        </section>

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Ready to start the conversation?</h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Tell us about your school and timetable to schedule a consultation.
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

