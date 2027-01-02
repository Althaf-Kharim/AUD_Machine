import type { Metadata } from "next";
import Link from "next/link";
import GalleryShowcase from "@/components/GalleryShowcase";
import ProgramDataStrip from "@/components/ProgramDataStrip";
import { getCurriculumStats } from "@/lib/program-stats";

export const metadata: Metadata = {
  title: "Gallery & programme data",
  description:
    "Explore unbranded views of AUD Machine's STEM lab spaces, robotics prototypes, drone builds, foundational block activities, and verified curriculum data for Grades 1 to 10.",
};

export default function GalleryPage() {
  const stats = getCurriculumStats();

  return (
    <>
      <section className="bg-haze">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <p className="font-heading text-xs font-bold uppercase tracking-widest text-steel">
            Inside AUD Machine
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl">
            Gallery &amp; programme data
          </h1>
          <p className="mt-5 max-w-2xl text-lg">
            See the lab spaces, hands-on builds, and educator prep behind our
            school programmes—paired with verified curriculum data across{" "}
            {stats.totalProjects} projects in Grades 1 to 10. All visuals are
            kept free of school names, student uniforms, and third-party
            branding; illustrative and enhanced views are labelled clearly.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/curriculum" className="btn btn-primary">
              Explore {stats.totalProjects} projects
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Book a consultation
            </Link>
          </div>
        </div>
      </section>

      <ProgramDataStrip tone="navy" showBreakdown showCta={false} />

      <GalleryShowcase />

      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <div className="rounded-xl border-2 border-navy bg-haze p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl">
            Want a similar setup tailored to your room?
          </h2>
          <p className="mt-3 max-w-2xl text-lg">
            Share your classroom size, grades, and academic goals—we will plan
            the lab zones, equipment, curriculum, and teacher training around
            your school.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <Link href="/solutions" className="btn btn-outline">
              Compare the 4 lab models
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
