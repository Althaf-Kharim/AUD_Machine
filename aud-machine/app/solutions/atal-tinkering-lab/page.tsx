import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";

export const metadata: Metadata = {
  title: "Atal Tinkering Lab setup and support",
  description:
    "Support for school Atal Tinkering Labs: planning, electronics and prototyping equipment, teacher orientation and ongoing project guidance.",
};

const areas = [
  {
    title: "Space planning and setup",
    text: "Organising workbenches, storage, power points and safe prototyping areas so students can move smoothly from sketching to testing.",
  },
  {
    title: "Tinkering and prototyping tools",
    text: "Support with electronics, microcontrollers such as Arduino, sensors, basic tools and 3D design workflows suited to school projects.",
  },
  {
    title: "Structured tinkering sessions",
    text: "Activity plans built around the 5E method so students learn how to ask questions, build working models, test failures and document ideas.",
  },
  {
    title: "Teacher readiness and support",
    text: "Practical training and ongoing support to help school staff run regular sessions and guide student innovation projects.",
  },
];

const faqs: [string, string][] = [
  [
    "Can our Atal Tinkering Lab count as a Composite Skill Lab?",
    "No. CBSE guidelines state that an Atal Tinkering Lab cannot be converted into a Composite Skill Lab, though its tools can be used to support electronics or mechatronics learning.",
  ],
  [
    "Can you support an existing Atal Tinkering Lab?",
    "Yes. We work with schools that want to revive, organise or run more consistent student activities inside an existing lab.",
  ],
  [
    "Do you handle government scheme approvals?",
    "No. Schools should check the latest Atal Innovation Mission and CBSE circulars directly for eligibility, grants and compliance requirements.",
  ],
];

export default function AtalTinkeringLabPage() {
  return (
    <>
      <DomainBackdrop domain="atl" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <h1 className="text-3xl sm:text-5xl">Atal Tinkering Lab</h1>
          <p className="mt-5 max-w-2xl text-lg">
            Planning, setup and ongoing programme support for school tinkering
            labs focused on electronics, Arduino, 3D design and hands-on DIY
            prototyping.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <Link href="/solutions" className="btn btn-outline">
              All lab solutions
            </Link>
          </div>
          </div>
        </section>
      </DomainBackdrop>

      <DomainBackdrop domain="atl" surface="ivory">
        <PageVisualBand
          mediaIds={["stem-lab-3d-zone", "modular-rover-kit"]}
          eyebrow="Tinkering zone"
          heading="3D printing, tools & modular builds"
          tone="light"
        />

        <div className="aud-shell pb-6">
          <DomainMotionGraphic variant="atl" />
        </div>

        <div className="aud-shell space-y-16 py-16">
        <section>
          <h2 className="text-2xl sm:text-3xl">How we support your ATL</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {areas.map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-navy/12 bg-white p-6"
              >
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-navy/15 bg-haze/70 p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl">
            Important note for CBSE-affiliated schools
          </h2>
          <p className="mt-3">
            Under CBSE&apos;s Composite Skill Lab guidelines (Circular
            Skill-13/2026), an existing Atal Tinkering Lab cannot be converted
            into a Composite Skill Lab. However, tools already available in an
            ATL may support electronics or mechatronics modules alongside a
            dedicated CSL. Always check CBSE&apos;s website for the latest
            requirements.
          </p>
          <Link
            href="/solutions/composite-skill-lab"
            className="mt-4 inline-block font-semibold text-navy underline"
          >
            Read about Composite Skill Lab requirements
          </Link>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">Common questions</h2>
          <div className="mt-5 divide-y-2 divide-navy/15 border-y-2 border-navy/15">
            {faqs.map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold text-navy">
                  {q}
                </summary>
                <p className="mt-2">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">
            Setting up or reviving a tinkering lab?
          </h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Tell us about your current space and tools and we will suggest a
            practical plan.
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

