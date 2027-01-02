import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";

export const metadata: Metadata = {
  title: "Makerspace Lab",
  description:
    "An open school workshop for designing, building and testing with tools, materials and 3D prototyping — paired with structured guidance.",
};

const zones = [
  {
    title: "Design and planning",
    text: "Sketching, measuring and turning problem statements into clear blueprints before cutting or printing anything.",
  },
  {
    title: "Prototyping and fabrication",
    text: "3D design and printing alongside safe hand tools and everyday materials for quick structural and mechanical builds.",
  },
  {
    title: "Electronics and testing",
    text: "Integrating simple circuits, sensors and moving mechanisms, then testing builds against real constraints.",
  },
  {
    title: "Showcase and reflection",
    text: "Dedicated space to document iterations, present working models and review what improved between versions.",
  },
];

export default function MakerspaceLabPage() {
  return (
    <>
      <DomainBackdrop domain="atl" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Design · Build · Test
          </p>
          <h1 className="mt-4 text-3xl sm:text-5xl">Makerspace Lab</h1>
          <p className="mt-5 max-w-2xl text-lg">
            An open workshop for designing, building and testing ideas with
            tools, materials and 3D prototyping — giving students room to move
            from concept to working model.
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
          mediaIds={["3d-printing-gears", "hero-lab"]}
          eyebrow="Design & fabrication"
          heading="3D printing, mechanisms & open workbenches"
          tone="light"
        />

        <div className="aud-shell pb-6">
          <DomainMotionGraphic variant="atl" />
        </div>

        <div className="aud-shell space-y-16 py-16">
        <section>
          <h2 className="text-2xl sm:text-3xl">Inside a makerspace</h2>
          <p className="mt-3 text-lg">
            Every layout adapts to the room your school has. We organise the
            workshop so students can collaborate safely without bottlenecks.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {zones.map((zone) => (
              <li
                key={zone.title}
                className="rounded-xl border border-navy/12 bg-white p-6"
              >
                <h3 className="text-xl">{zone.title}</h3>
                <p className="mt-2">{zone.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-navy/15 bg-haze/70 p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl">
            Converting a makerspace into a Composite Skill Lab
          </h2>
          <p className="mt-3">
            According to CBSE&apos;s Composite Skill Lab guidelines, an existing
            makerspace may be converted into a Composite Skill Lab if it meets
            the required specifications and multi-sector requirements. We can
            review your space with you, though schools should verify final
            requirements directly on CBSE&apos;s website.
          </p>
          <Link
            href="/solutions/composite-skill-lab"
            className="mt-4 inline-block font-semibold text-navy underline"
          >
            See Composite Skill Lab details
          </Link>
        </section>

        <section>
          <h2 className="text-2xl sm:text-3xl">How we keep it running</h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-lg">
            <li>Clear tool organisation and age-appropriate safety routines</li>
            <li>Structured challenges tied to science, engineering and maths</li>
            <li>Teacher orientation so staff feel confident supervising builds</li>
            <li>Consumables planning and yearly lab reviews</li>
          </ul>
        </section>

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Build a makerspace at your school</h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Share your room dimensions and the classes that will use it, and we
            will propose a layout and rollout plan.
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

