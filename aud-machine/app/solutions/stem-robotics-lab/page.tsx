import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";
import { bands } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "STEM and Robotics Lab",
  description:
    "End-to-end STEM and Robotics Lab setup for schools: electronics, microcontrollers, sensors, coding, IoT, AI and 3D prototyping paired with curriculum.",
};

const capabilities = [
  {
    title: "Electronics and circuits",
    text: "Hands-on circuit building, power basics, LEDs, switches, motors and safe prototyping workflows.",
  },
  {
    title: "Microcontrollers and coding",
    text: "Block-based and text-based programming using controllers such as Arduino, progressing from simple outputs to multi-sensor logic.",
  },
  {
    title: "Sensors, robotics and IoT",
    text: "Distance, motion and environmental sensing, motor control, robotic mechanisms and connected monitoring projects.",
  },
  {
    title: "3D design and AI projects",
    text: "Digital modelling in Tinkercad, printing fundamentals and age-appropriate AI concepts including pattern learning and computer vision.",
  },
];

export default function StemRoboticsLabPage() {
  return (
    <>
      <DomainBackdrop domain="robotics" surface="ivory" className="border-b border-navy/10">
        <section className="bg-transparent">
          <div className="aud-shell py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Robotics · IoT · AI
          </p>
          <h1 className="mt-4 text-3xl sm:text-5xl">STEM and Robotics Lab</h1>
          <p className="mt-5 max-w-2xl text-lg">
            A structured, hands-on lab where students build and program real
            systems across electronics, robotics, sensors, IoT, AI and 3D design
            — supported by a grade-wise curriculum and teacher training.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <Link href="/projects" className="btn btn-outline">
              Browse sample projects
            </Link>
          </div>
          </div>
        </section>
      </DomainBackdrop>

      <DomainBackdrop domain="robotics" surface="ivory">
        <PageVisualBand
          mediaIds={["iot-weather-station", "acrylic-4wd-lab"]}
          eyebrow="Robotics & connected systems"
          heading="Environmental sensing & mobile robot prototyping"
          tone="light"
        />

        <div className="aud-shell pb-6">
          <DomainMotionGraphic variant="robotics" />
        </div>

        <div className="aud-shell space-y-16 py-16">
        <section>
          <h2 className="text-2xl sm:text-3xl">What students work with</h2>
          <p className="mt-3 text-lg">
            Concepts come first, then hardware. Students use a range of tools
            and components rather than being locked into a single kit or board.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {capabilities.map((item) => (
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

        <section>
          <h2 className="text-2xl sm:text-3xl">Progression across grades</h2>
          <p className="mt-3 text-lg">
            Our AY 2027–28 pathway builds steadily from foundational hands-on
            discovery in primary grades to robotics, IoT and AI projects in
            higher grades.
          </p>
          <ul className="mt-6 divide-y-2 divide-navy/10 border-y-2 border-navy/10">
            {bands.map((band) => (
              <li
                key={band.id}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="text-xl">
                    {band.label}: {band.name}
                  </h3>
                  <p className="mt-1">{band.text}</p>
                </div>
                <Link
                  href={`/curriculum#${band.id}`}
                  className="shrink-0 font-semibold text-navy underline"
                >
                  {band.projects.length} projects
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-2xl">Included in our partnership</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>Lab layout planning and equipment installation</li>
              <li>Grade-wise 5E curriculum and project guides</li>
              <li>Teacher training or instructor deployment</li>
              <li>Maintenance and ongoing programme review</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">What the school provides</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>A dedicated room, tables and lockable storage</li>
              <li>Power points with surge protection</li>
              <li>Computers and internet access for coding and AI projects</li>
              <li>Clear floor space for testing moving models</li>
            </ul>
          </div>
        </section>

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Plan your STEM and Robotics Lab</h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Share your student strength, grade range and available space and we
            will propose a phased or complete setup.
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

