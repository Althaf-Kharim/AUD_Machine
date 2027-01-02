import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";

export const metadata: Metadata = {
  title: "Composite Skill Lab setup for CBSE schools",
  description:
    "NEP 2020, NCF-SE 2023, and CBSE Circular Skill-13/2026 Composite Skill Lab planning: Kaushal Bodh (6–8), Kaushal Vikas (9–10), 600 sq ft zoning, and three forms of work.",
};

const quickFacts = [
  { label: "Room baseline", value: "600 sq ft", note: "Or two 400 sq ft labs (VI–X & XI–XII)" },
  { label: "Existing schools", value: "Aug 2027", note: "Target date: 22 Aug 2027 (verify CBSE)" },
  { label: "Timetable load", value: "110 hrs/yr", note: "Classes VI–X hands-on skill education" },
  { label: "Curriculum links", value: "Kaushal Bodh & Vikas", note: "Grades 6–8 & 9–10 (NCF-SE 2023)" },
];

const forms = [
  {
    form: "Work with Life Forms",
    cbse: "Agriculture, gardening, nursery & food production",
    ours: "Curriculum projects such as soil-free hydroponics (Grades 5–8) and environmental observation. Additional tools are chosen with the school.",
  },
  {
    form: "Work with Machines & Materials",
    cbse: "Electronics & mechatronics, IT, carpentry, apparel, automotive, media",
    ours: "CircuitWorks, Additive Manufacturing, MechLab, Cyber Studio, Infinity Zone, and Creative Makers stations covering robotics, electronics, IoT, 3D design, coding, and AI.",
  },
  {
    form: "Work in Human Services",
    cbse: "Healthcare, beauty & wellness, retail, financial literacy",
    ours: "Practical projects covering basic first aid, financial literacy, marketing simulations, and Kaushal Bodh community activities.",
  },
];

const zoning = [
  {
    zone: "Zone 1 · Wet & Life-Forms Bench",
    text: "Planter/hydroponics racks, moisture/water testing tools, and washable work surfaces separated from electronics.",
  },
  {
    zone: "Zone 2 · Machines, Materials & Prototyping",
    text: "Electronics/robotics bays, hand tools, 3D design & fabrication station, and surge-protected power strips.",
  },
  {
    zone: "Zone 3 · Human Services & Collaboration",
    text: "Flexible group tables for first-aid practice, financial literacy workshops, teamwork challenges, and peer critique.",
  },
  {
    zone: "Zone 4 · Storage, Safety & Display",
    text: "Lockable component bins, safety gear, documentation wall, and open floor space for testing moving prototypes.",
  },
];

const faqs = [
  [
    "How do Kaushal Bodh and Kaushal Vikas fit in?",
    "Under NEP 2020 and NCF-SE 2023, Kaushal Bodh structures vocational and skill exploration for Classes VI–VIII, while Kaushal Vikas deepens applied skills in Classes IX–X. Our lab activities map cleanly across both stages.",
  ],
  [
    "Can our Atal Tinkering Lab count as the Composite Skill Lab?",
    "No. CBSE guidelines state that an ATL cannot be converted into a Composite Skill Lab, though its tools can be used to support electronics or mechatronics modules alongside a dedicated CSL.",
  ],
  [
    "Can a makerspace be converted?",
    "CBSE states a makerspace may be converted if it meets the required space, safety, and multi-sector specifications.",
  ],
  [
    "Must we buy every item on CBSE's suggestive lists?",
    "No. CBSE describes its equipment lists as suggestive, to be adopted according to the school's readiness and student requirements.",
  ],
  [
    "Which grades does this cover?",
    "CBSE's Composite Skill Lab focus runs from Class VI onward (VI–XII). Our broader STEM programme starts in Grade 1 with foundational science and mechanics.",
  ],
];

export default function CompositeSkillLab() {
  return (
    <>
      <DomainBackdrop domain="csl" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
            <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
              NEP 2020 · NCF-SE 2023 · CBSE Skill-13/2026
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl sm:text-5xl">
              Composite Skill Lab setup for CBSE schools
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-ink/85">
              Plan, zone, equip, and run a multi-sector skill lab spanning
              Kaushal Bodh (Classes VI–VIII) and Kaushal Vikas (Classes IX–X)
              across all three NCF-SE forms of work—backed by curriculum,
              teacher training, and ongoing support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Book a consultation
              </Link>
              <Link href="/solutions" className="btn btn-outline">
                Compare all lab models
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

      <DomainBackdrop domain="csl" surface="ivory">
        <PageVisualBand
          mediaIds={["csl-hydroponics", "csl-human-services"]}
          eyebrow="Multi-sector skill domains"
          heading="Life forms & human services in action"
          tone="light"
        />

        <div className="aud-shell pb-6">
          <DomainMotionGraphic variant="iot" />
        </div>

        <div className="aud-shell space-y-16 py-16">
          <section>
            <h2 className="text-2xl sm:text-3xl">What CBSE requires &amp; Aug 2027 readiness</h2>
            <ul className="mt-5 max-w-3xl list-disc space-y-2.5 pl-5 text-base sm:text-lg">
              <li>
                <strong>Fresh affiliation &amp; existing schools:</strong> Schools
                seeking fresh affiliation require a Composite Skill Lab.
                Existing affiliated schools should prepare by{" "}
                <strong>22 August 2027</strong>.
              </li>
              <li>
                <strong>Space &amp; zoning:</strong> One{" "}
                <strong>600 sq ft</strong> lab for Classes VI–XII, or{" "}
                <strong>two 400 sq ft labs</strong> (Classes VI–X and XI–XII),
                organised for safe multi-sector practicals.
              </li>
              <li>
                <strong>Annual hours:</strong> Skill education runs as a
                hands-on subject across three forms of work, with{" "}
                <strong>110 hours per year</strong> allocated in Classes VI–X.
              </li>
            </ul>
            <p className="mt-4 max-w-3xl text-sm text-ink/80">
              Sources:{" "}
              <a
                className="underline hover:text-steel"
                href="https://cbseacademic.nic.in/web_material/Circulars/2026/13_Circular_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                CBSE Circular Skill-13/2026
              </a>{" "}
              and the{" "}
              <a
                className="underline hover:text-steel"
                href="https://cbseacademic.nic.in/web_material/skilledu/comp_skill_lab.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                CBSE Composite Skill Lab guidelines booklet
              </a>
              . Always re-check CBSE&apos;s website for the latest dates and
              requirements. AUD Machine is not a CBSE-authorised vendor, and we
              do not guarantee affiliation or compliance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl sm:text-3xl">Practical 600 sq ft lab zoning</h2>
            <p className="mt-2 max-w-2xl text-base text-ink/85 sm:text-lg">
              Whether fitted inside one 600 sq ft room or split into two 400 sq
              ft spaces, we separate wet, fabrication, and collaborative zones
              for safe supervision.
            </p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {zoning.map((z) => (
                <li
                  key={z.zone}
                  className="ios-gloss-card rounded-2xl border border-navy/12 bg-white p-6"
                >
                  <h3 className="text-lg">{z.zone}</h3>
                  <p className="mt-2 text-sm text-ink/85">{z.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl sm:text-3xl">
              Mapping to NCF-SE&apos;s three forms of work
            </h2>
            <p className="mt-3 max-w-2xl text-base sm:text-lg">
              A Composite Skill Lab is multi-sector—never just a computer room.
              Our standard setup is strongest in machines and materials, paired
              with practical life-forms and human-services modules selected with
              your school.
            </p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] border border-navy/20 bg-white text-left">
                <thead className="bg-navy text-cream">
                  <tr>
                    <th className="p-3.5">Form of work</th>
                    <th className="p-3.5">CBSE sectors</th>
                    <th className="p-3.5">What AUD Machine offers</th>
                  </tr>
                </thead>
                <tbody>
                  {forms.map((f) => (
                    <tr
                      key={f.form}
                      className="border-t border-navy/15 align-top"
                    >
                      <th scope="row" className="p-3.5 text-navy">
                        {f.form}
                      </th>
                      <td className="p-3.5">{f.cbse}</td>
                      <td className="p-3.5">{f.ours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy/12 bg-white p-6">
              <h2 className="text-2xl">What we provide</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm sm:text-base">
                <li>Room zoning, station setup, and installation</li>
                <li>Kaushal Bodh &amp; Kaushal Vikas aligned practicals, worksheets, and assessments</li>
                <li>Teacher orientation and ongoing mentoring</li>
                <li>Year-on-year maintenance, consumables restocking, and updates</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-navy/12 bg-white p-6">
              <h2 className="text-2xl">What the school provides</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm sm:text-base">
                <li>A 600 sq ft room (or two 400 sq ft rooms), tables, and lockable storage</li>
                <li>Surge-protected power points and a UPS</li>
                <li>Computers and internet (CBSE suggests 8 GB RAM or more for IT systems)</li>
                <li>Open floor space for testing student prototypes</li>
              </ul>
            </div>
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
              Planning your school&apos;s Composite Skill Lab?
            </h2>
            <p className="mt-3 max-w-xl text-lg text-cream/85">
              Share your room dimensions and target academic year to receive a
              phased zoning and equipment walkthrough.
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
