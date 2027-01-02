import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import GalleryShowcase from "@/components/GalleryShowcase";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Lab & domain gallery",
  description:
    "Browse AUD Machine's unbranded gallery of STEM lab spaces, CBSE Composite Skill Lab domains, robotics, IoT, AI, 3D printing, and educator workshops.",
};

export default function GalleryPage() {
  return (
    <>
      <DomainBackdrop domain="all" surface="ivory" className="border-b-2 border-navy/15">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="inline-block rounded-full border-2 border-navy bg-lime px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
            Visual Showcase
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl sm:text-5xl">
            Inside our labs, builds &amp; learning domains
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/90">
            Explore how AUD Machine brings together multi-zone lab spaces,
            hands-on electronics, robotics, IoT, AI, 3D fabrication, and educator
            preparation—presented completely free of school branding or student
            identities.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/solutions" className="btn btn-primary">
              Compare lab models
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Book a consultation
            </Link>
          </div>
        </section>
      </DomainBackdrop>

      <GalleryShowcase />

      <DomainBackdrop domain="robotics" surface="ivory" className="border-t-2 border-navy/15">
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <ScrollReveal>
            <DomainMotionGraphic
              variant="robotics"
              eyebrow="Interactive domain motion"
              title="Precision mechanics & programmable actuation"
              caption="A glimpse into the servo kinematics and gear systems explored inside AUD Machine labs."
            />
          </ScrollReveal>

          <div className="ios-gloss-card mt-12 rounded-2xl border-2 border-navy p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl">
              Planning a lab for your campus?
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-ink/90">
              Tell us your available room dimensions, grade levels, and focus
              areas—we will share a tailored layout and equipment plan.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-primary">
                Book a consultation
              </Link>
              <Link href="/curriculum" className="btn btn-outline">
                See grade overview
              </Link>
            </div>
          </div>
        </section>
      </DomainBackdrop>
    </>
  );
}
