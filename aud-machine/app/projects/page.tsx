import type { Metadata } from "next";
import Link from "next/link";
import PageVisualBand from "@/components/PageVisualBand";
import ProjectsBrowser from "@/components/ProjectsBrowser";

export const metadata: Metadata = {
  title: "Student projects",
  description:
    "Browse all 90 verified projects from AUD Machine's AY 2027–28 curriculum, filterable by grade band and STEM subject.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-haze">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <h1 className="text-3xl sm:text-5xl">Student projects</h1>
          <p className="mt-5 max-w-2xl text-lg">
            Explore the 90 hands-on projects from our AY 2027–28 curriculum,
            filterable by grade band and STEM subject. Each card shows the
            verified learning outcome, connected subjects and SDG or curriculum
            goal link.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/curriculum" className="btn btn-outline">
              View full curriculum list
            </Link>
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
          </div>
        </div>
      </section>

      <PageVisualBand
        mediaIds={["modular-rover-kit", "drone-controller-build"]}
        eyebrow="Prototype snapshots"
        heading="Hardware builds across grades"
        tone="haze"
      />

      <div className="mx-auto max-w-5xl space-y-16 px-4 py-16 sm:px-6">
        <ProjectsBrowser />

        <section className="rounded-xl bg-navy p-8 text-cream sm:p-12">
          <h2 className="text-2xl sm:text-3xl">
            Want to bring these projects to your school?
          </h2>
          <p className="mt-3 max-w-xl text-lg text-cream/85">
            Talk to us about matching labs, equipment and timetables to your
            student groups.
          </p>
          <Link href="/contact" className="btn btn-lime-on-dark mt-6">
            Book a consultation
          </Link>
        </section>
      </div>
    </>
  );
}

