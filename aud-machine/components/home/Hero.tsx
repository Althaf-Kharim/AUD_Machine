import Link from "next/link";
import CircuitArt from "./CircuitArt";
import HeroShowcase from "./HeroShowcase";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="aud-shell grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-4 py-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-navy">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime ring-1 ring-navy/25" />
            K-12 STEM &amp; Innovation Partner
          </p>
          <h1 className="mt-5 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            STEM labs, curriculum and teacher training for K-12 schools
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
            AUD Machine plans and sets up the lab, brings a hands-on curriculum
            from Grade 1 to 10, and trains your teachers.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn btn-primary rounded-full">
              Book Consultation
            </Link>
            <Link href="/curriculum" className="btn btn-outline rounded-full">
              See Curriculum
            </Link>
          </div>
          <p className="mt-8 font-heading text-sm font-semibold text-steel">
            {site.tagline}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-2xl lg:col-span-7 lg:max-w-none">
          <div className="pointer-events-none hidden sm:block">
            <CircuitArt />
          </div>
          <div className="relative z-10 sm:p-5">
            <HeroShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
