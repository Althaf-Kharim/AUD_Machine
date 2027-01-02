import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";

export const metadata: Metadata = {
  title: "Composite Skill Lab setup for CBSE schools",
  description:
    "What CBSE requires for a Composite Skill Lab, what AUD Machine provides, and what your school provides.",
};

const forms = [
  {
    form: "Work with machines and materials",
    cbse: "Electronics and mechatronics, IT, carpentry, apparel, automotive, media",
    ours: "CircuitWorks, Additive Manufacturing, MechLab, Cyber Studio, Infinity Zone and Creative Makers stations: robotics, electronics, IoT, 3D design, coding and AI projects.",
  },
  {
    form: "Work with life forms",
    cbse: "Agriculture and gardening, food production",
    ours: "Curriculum projects such as hydroponics (Grades 5–8). Further tools are chosen with the school.",
  },
  {
    form: "Work in human services",
    cbse: "Healthcare, beauty and wellness, retail",
    ours: "Curriculum projects on first aid, financial literacy and marketing, and our Kaushal Bodh activities.",
  },
];

const faqs = [
  ["Can our Atal Tinkering Lab count as the Composite Skill Lab?", "No. CBSE says an ATL cannot be converted into a Composite Skill Lab, but its tools can be used to teach electronics or mechatronics."],
  ["Can a makerspace be converted?", "CBSE says it may be, if it meets the specifications and requirements."],
  ["Must we buy every item on CBSE's lists?", "No. CBSE describes its tool and equipment lists as suggestive, to be adopted according to the school's readiness and requirements."],
  ["Which grades does this cover?", "CBSE's skill education runs from Class VI. Our broader STEM curriculum starts earlier, in Grade 1, and is described on the Curriculum page."],
];

export default function CompositeSkillLab() {
  return (
    <>
      <DomainBackdrop domain="csl" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <h1 className="text-3xl sm:text-5xl">Composite Skill Lab setup for CBSE schools</h1>
          <p className="mt-5 max-w-2xl text-lg">
            We help schools plan, equip and run a lab that meets CBSE’s
            Composite Skill Lab guidelines, with curriculum, teacher training
            and ongoing support.
          </p>
          <Link href="/contact" className="btn btn-primary mt-8">
            Book a consultation
          </Link>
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
          <h2 className="text-2xl sm:text-3xl">What CBSE requires</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-lg">
            <li>Schools seeking fresh affiliation need a Composite Skill Lab. Existing affiliated schools must have one by 22 August 2027.</li>
            <li>Space: one 600 sq. ft. lab for Classes VI–XII, or two 400 sq. ft. labs (Classes VI–X and XI–XII).</li>
            <li>Skill education is a multi-sector, hands-on subject across three forms of work, with 110 hours a year in the timetable for Classes VI–X.</li>
          </ul>
          <p className="mt-4 text-sm">
            Sources:{" "}
            <a className="underline" href="https://cbseacademic.nic.in/web_material/Circulars/2026/13_Circular_2026.pdf" target="_blank" rel="noopener noreferrer">CBSE Circular Skill-13/2026</a>{" "}and the{" "}
            <a className="underline" href="https://cbseacademic.nic.in/web_material/skilledu/comp_skill_lab.pdf" target="_blank" rel="noopener noreferrer">CBSE guidelines booklet</a>.
            Always check CBSE’s website for the latest requirements. AUD Machine is not a CBSE-authorised vendor, and we do not guarantee affiliation or compliance.
          </p>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">How our lab maps to CBSE’s three forms of work</h2>
          <p className="mt-3 text-lg">Our standard lab is strongest in machines and materials. For the other two forms we pair curriculum projects with tools chosen together with your school.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] border border-navy/20 text-left">
              <thead className="bg-navy text-cream">
                <tr>
                  <th className="p-3">Form of work</th>
                  <th className="p-3">CBSE sectors</th>
                  <th className="p-3">What AUD Machine offers</th>
                </tr>
              </thead>
              <tbody>
                {forms.map((f) => (
                  <tr key={f.form} className="border-t-2 border-navy/20 align-top">
                    <th scope="row" className="p-3">{f.form}</th>
                    <td className="p-3">{f.cbse}</td>
                    <td className="p-3">{f.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-2xl">What we provide</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>Lab setup and installation of the stations</li>
              <li>Student programme: curriculum, practical sessions, worksheets and assessments</li>
              <li>Teacher training</li>
              <li>From the second year: maintenance, consumables restocking and software updates</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">What the school provides</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>A suitable room, work tables and storage</li>
              <li>Surge-protected power points and a UPS</li>
              <li>Computers and internet (CBSE suggests 8 GB RAM or more for its IT systems)</li>
              <li>Open space to test robots</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">Common questions</h2>
          <div className="mt-5 divide-y-2 divide-navy/15 border-y-2 border-navy/15">
            {faqs.map(([q, a]) => (
              <details key={q} className="py-4">
                <summary className="cursor-pointer font-semibold text-navy">{q}</summary>
                <p className="mt-2">{a}</p>
              </details>
            ))}
          </div>
        </section>
        </div>
      </DomainBackdrop>
    </>
  );
}
