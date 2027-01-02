import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";

export const metadata: Metadata = {
  title: "Atal Tinkering Lab (ATL) setup and support",
  description:
    "AIM (NITI Aayog) Atal Tinkering Lab planning for Grades VI–X: 750 sq ft baseline zoning, electronics, 3D printing, prototyping, mentorship, and grant-aligned readiness.",
};

const quickFacts = [
  { label: "Programme", value: "AIM · NITI Aayog", note: "Atal Tinkering Lab framework" },
  { label: "Target grades", value: "Grades VI–X", note: "Adaptable for senior innovation clubs" },
  { label: "Space baseline", value: "750 sq ft", note: "Typical tinkering & meeting workspace" },
  { label: "Core pillars", value: "Make · Mentor", note: "Prototyping, 3D, electronics & guidance" },
];

const areas = [
  {
    title: "750 sq ft workspace & safety zoning",
    text: "Organising workbenches, electronics stations, fabrication bay, tool walls, storage bins, and a collaborative briefing area for safe student movement.",
  },
  {
    title: "Prototyping, 3D & electronics stack",
    text: "Microcontrollers (such as Arduino), sensor modules, breadboards, soldering/safety essentials, mechanical hand tools, and enclosed 3D printing workflows.",
  },
  {
    title: "Structured mentorship & tinkering calendar",
    text: "Moving students from problem discovery to design thinking, iterative prototyping, testing, and innovation-challenge showcases with mentor support.",
  },
  {
    title: "Grant-aligned planning & compliance support",
    text: "Structured equipment planning, documentation habits, and periodic review cycles aligned with publicly published AIM (NITI Aayog) ATL guidelines.",
  },
];

const faqs: [string, string][] = [
  [
    "Can our Atal Tinkering Lab count as a Composite Skill Lab?",
    "No. CBSE Circular Skill-13/2026 specifies that an Atal Tinkering Lab cannot be converted into a Composite Skill Lab, though its tools can support electronics or mechatronics modules alongside a dedicated CSL.",
  ],
  [
    "Can you revive or mentor an existing Atal Tinkering Lab?",
    "Yes. We work with schools that already have an ATL and need organised storage, refreshed consumables, structured session plans, teacher readiness, or student mentorship.",
  ],
  [
    "Do you handle AIM / NITI Aayog approvals or grants?",
    "No. Schools apply directly through official Atal Innovation Mission portals and should always verify the latest grant terms, eligibility criteria, and utilisation rules on the official AIM website.",
  ],
];

export default function AtalTinkeringLabPage() {
  return (
    <>
      <DomainBackdrop domain="atl" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
            <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
              AIM · NITI Aayog Framework
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl sm:text-5xl">
              Atal Tinkering Lab (ATL)
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-ink/85">
              Planning, equipment organisation, prototyping workflows, and
              mentorship support for school tinkering labs built for Grades
              VI–X—covering electronics, 3D fabrication, and grant-aligned
              readiness.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Book a consultation
              </Link>
              <Link href="/solutions" className="btn btn-outline">
                All lab solutions
              </Link>
            </div>

            <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickFacts.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-navy/12 bg-white p-5"
                >
                  <dt className="font-heading text-[11px] font-bold uppercase tracking-wider text-steel">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-heading text-xl font-extrabold text-navy">
                    {item.value}
                  </dd>
                  <p className="mt-1 text-xs text-ink/75">{item.note}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </DomainBackdrop>

      <DomainBackdrop domain="atl" surface="ivory">
        <PageVisualBand
          mediaIds={["stem-lab-3d-zone"]}
          eyebrow="Tinkering zone"
          heading="3D printing, pegboard tool walls & safe prototyping"
          caption="Dedicated fabrication and electronics bays keep tools visible, organised, and ready for student ideation cycles."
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
                  className="ios-gloss-card rounded-2xl border border-navy/12 bg-white p-6"
                >
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="mt-2 text-ink/85">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-navy/15 bg-haze/70 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl">
              Important note for CBSE-affiliated schools
            </h2>
            <p className="mt-3 max-w-3xl text-ink/85">
              Under CBSE&apos;s Composite Skill Lab guidelines (Circular
              Skill-13/2026), an existing Atal Tinkering Lab cannot be
              converted into a Composite Skill Lab. However, tools already
              available in an ATL may support electronics or mechatronics
              modules alongside a dedicated CSL. Always verify current
              guidelines on the official CBSE and AIM (NITI Aayog) websites.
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
            <div className="mt-5 max-w-4xl divide-y divide-navy/15 border-y border-navy/15">
              {faqs.map(([q, a]) => (
                <details key={q} className="py-4">
                  <summary className="cursor-pointer font-semibold text-navy">
                    {q}
                  </summary>
                  <p className="mt-2 text-ink/85">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-navy p-8 text-cream sm:p-12">
            <h2 className="text-2xl sm:text-3xl">
              Setting up or reviving a tinkering lab?
            </h2>
            <p className="mt-3 max-w-xl text-lg text-cream/85">
              Tell us about your current space and tools and we will suggest a
              practical, grant-aligned plan.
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
