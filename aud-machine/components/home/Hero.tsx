import Link from "next/link";
import CircuitArt from "./CircuitArt";
import SiteImage from "@/components/SiteImage";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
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

        <div className="relative mx-auto aspect-[7/6] w-full max-w-xl lg:max-w-none">
          <CircuitArt />
          <div className="absolute right-2 top-0 w-[78%]">
            <SiteImage
              name="hero"
              alt="Placeholder photo for students working on a STEM project"
              className="aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
