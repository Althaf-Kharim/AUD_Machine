import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import { labs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Lab solutions for schools",
  description:
    "Explore AUD Machine's four school lab solutions: Composite Skill Lab, Atal Tinkering Lab, STEM and Robotics Lab, and Makerspace Lab.",
};

const tones = {
  navy: "bg-navy text-cream",
  lime: "bg-lime/25 text-navy",
  mist: "bg-mist/50 text-navy",
  cream: "bg-white text-navy",
} as const;

const comparisons = [
  {
    lab: "Composite Skill Lab",
    href: "/solutions/composite-skill-lab",
    focus: "NEP 2020 / NCF-SE 2023 multi-sector skill lab: Kaushal Bodh (6–8) & Kaushal Vikas (9–10) across Life Forms, Machines & Materials, and Human Services.",
    note: "600 sq ft (or two 400 sq ft labs) · Aug 2027 existing-school target. AUD Machine is not a CBSE-authorised vendor.",
  },
  {
    lab: "Atal Tinkering Lab",
    href: "/solutions/atal-tinkering-lab",
    focus: "AIM (NITI Aayog) Grades VI–X tinkering space for electronics, 3D printing, prototyping, and structured mentorship.",
    note: "750 sq ft baseline · grant-aligned framing. Per CBSE guidance, an ATL cannot be converted into a CSL.",
  },
  {
    lab: "STEM and Robotics Lab",
    href: "/solutions/stem-robotics-lab",
    focus: "Structured electronics, sensors, microcontrollers, coding, robotics, IoT and AI projects.",
    note: "Pairs with our grade-wise 5E curriculum and teacher enablement.",
  },
  {
    lab: "Makerspace Lab",
    href: "/solutions/makerspace-lab",
    focus: "Design, build and test workshop with tools, materials and 3D prototyping.",
    note: "Per CBSE guidance, may be converted into a CSL if it meets required specs.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <DomainBackdrop domain="all" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <h1 className="text-3xl sm:text-5xl">Lab solutions for schools</h1>
          <p className="mt-5 max-w-2xl text-lg">
            Choose a single lab or combine spaces across grades. Every setup can
            be paired with curriculum, equipment, teacher training and ongoing
            support.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <Link href="/curriculum" className="btn btn-outline">
              View curriculum
            </Link>
          </div>
          </div>
        </section>
      </DomainBackdrop>

      <div className="aud-shell space-y-16 py-16">
        <section>
          <ul className="grid gap-6 md:grid-cols-2">
            {labs.map((lab) => (
              <li key={lab.href}>
                <Link
                  href={lab.href}
                  className={`ios-gloss-card flex h-full min-h-56 flex-col justify-between rounded-2xl border border-navy/15 p-7 ${tones[lab.tone]}`}
                >
                  <div>
                    <h2 className="text-2xl">{lab.title}</h2>
                    <p className="mt-3 max-w-md text-lg">{lab.text}</p>
                  </div>
                  <span className="mt-8 font-semibold underline decoration-2 underline-offset-4">
                    Explore this lab
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">Choosing the right lab</h2>
          <p className="mt-3 max-w-2xl text-lg">
            We plan the lab around your room size, grades, timetable and goals.
            Setup can be done in phases or as a complete package.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] border border-navy/20 text-left">
              <thead className="bg-navy text-cream">
                <tr>
                  <th className="p-3">Lab</th>
                  <th className="p-3">Primary focus</th>
                  <th className="p-3">Important note</th>
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row) => (
                  <tr
                    key={row.href}
                    className="border-t-2 border-navy/20 align-top"
                  >
                    <th scope="row" className="p-3">
                      <Link href={row.href} className="underline hover:text-steel">
                        {row.lab}
                      </Link>
                    </th>
                    <td className="p-3">{row.focus}</td>
                    <td className="p-3">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Not sure which lab fits best?</h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Tell us about your available room and student groups and we will
            recommend a practical plan.
          </p>
          <Link href="/contact" className="btn btn-lime-on-dark mt-6">
            Book a consultation
          </Link>
        </section>
      </div>
    </>
  );
}

