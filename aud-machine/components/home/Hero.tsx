import Link from "next/link";
import CircuitArt from "./CircuitArt";
import HeroShowcase from "./HeroShowcase";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <p className="inline-block rounded-md border-2 border-navy bg-lime px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
            K-12 STEM &amp; Innovation Partner
          </p>
          <h1 className="mt-5 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            STEM labs, curriculum and teacher training for K-12 schools
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            AUD Machine plans and sets up the lab, brings a hands-on curriculum
            from Grade 1 to 10, and trains your teachers.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <Link href="/curriculum" className="btn btn-outline">
              See the curriculum
            </Link>
          </div>
          <p className="mt-8 font-heading font-semibold text-steel">{site.tagline}</p>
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
