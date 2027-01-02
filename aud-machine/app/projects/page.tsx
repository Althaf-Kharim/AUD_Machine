import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import PageVisualBand from "@/components/PageVisualBand";
import ScrollReveal from "@/components/ScrollReveal";
import { getCurriculumStats } from "@/lib/program-stats";

export const metadata: Metadata = {
  title: "Student build domains & prototypes",
  description:
    "See the engineering, robotics, IoT, drone, and AI domains students build across Grades 1 to 10 with AUD Machine.",
};

const domainTracks = [
  {
    tag: "Mechanics & Structures",
    title: "Everyday Machines & Working Models",
    summary:
      "Bridges, pulleys, gear trains, and balanced rovers that turn textbook physics into tangible motion.",
  },
  {
    tag: "Electronics & Sensors",
    title: "Interactive Circuits & Control",
    summary:
      "Breadboard prototyping with ultrasonic, light, moisture, and temperature sensors driving real actuators.",
  },
  {
    tag: "Autonomous Rovers & Drones",
    title: "Mobile Robotics & Flight Frames",
    summary:
      "Four-wheel drive bases, obstacle-avoidance logic, and introductory quadcopter frame & controller builds.",
  },
  {
    tag: "IoT & Applied AI",
    title: "Connected Sensing & Computer Vision",
    summary:
      "Environmental telemetry stations, Python data logging, and webcam-based gesture recognition experiments.",
  },
];

export default function ProjectsPage() {
  const stats = getCurriculumStats();

  return (
    <>
      <DomainBackdrop domain="ai" surface="ivory" className="border-b-2 border-navy/15">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
            Hands-on engineering tracks
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl sm:text-5xl">
            What students design, wire &amp; test
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/90">
            Across {stats.totalProjects} structured projects, students progress
            from simple physical structures to programmable rovers, drones, IoT
            monitors, and AI vision experiments.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/curriculum" className="btn btn-primary">
              See grade-band overview
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Request full project list
            </Link>
          </div>
        </section>
      </DomainBackdrop>

      <PageVisualBand
        mediaIds={["drone-controller-build", "ai-computer-vision"]}
        eyebrow="Prototype snapshots"
        heading="Hardware & AI builds across upper grades"
        tone="light"
      />

      <DomainBackdrop domain="robotics" surface="ivory" className="border-y-2 border-navy/15">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {domainTracks.map((track, idx) => (
              <ScrollReveal key={track.title} delayMs={idx * 70}>
                <div className="ios-gloss-card h-full rounded-2xl border-2 border-navy p-6 sm:p-8">
                  <span className="inline-block rounded-full bg-lime px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
                    {track.tag}
                  </span>
                  <h2 className="mt-4 text-2xl">{track.title}</h2>
                  <p className="mt-3 text-base text-ink/90">{track.summary}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12">
            <DomainMotionGraphic
              variant="ai"
              eyebrow="AI & Vision track"
              title="How students explore machine perception"
              caption="Interactive neural-layer visualization paired with classroom webcam and sensor exercises."
            />
          </div>
        </section>
      </DomainBackdrop>
    </>
  );
}
