import Link from "next/link";
import HeroShowcase from "./HeroShowcase";
import { site } from "@/lib/site";
import { getCurriculumStats } from "@/lib/program-stats";

export default function Hero() {
  const stats = getCurriculumStats();

  const quickPaths = [
    { label: "For Principals", href: "/how-we-work" },
    { label: "For Teachers", href: "/teacher-training" },
    { label: "Lab Models", href: "/solutions" },
  ];

  return (
    <section className="overflow-hidden">
      <div className="aud-shell grid items-center gap-8 py-8 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:py-11 xl:gap-14 xl:py-14">
        {/* Left: Balanced Executive First Impression */}
        <div className="lg:col-span-6">
          <p className="hero-rise-1 inline-flex items-center gap-2 rounded-full border border-navy/16 bg-cream/65 px-3.5 py-1 font-heading text-[10.5px] font-bold uppercase tracking-widest text-navy backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-lime ring-2 ring-navy/15"
            />
            K-12 STEM &amp; Innovation Partner
          </p>

          <h1 className="hero-rise-2 mt-4 max-w-xl text-[clamp(1.95rem,3vw,3rem)] leading-[1.12] tracking-[-0.03em]">
            Hands-on STEM labs, structured learning &amp; educator support
          </h1>

          <p className="hero-rise-2 mt-4 max-w-lg text-[15.5px] leading-relaxed text-ink/85 sm:text-[16.5px]">
            AUD Machine plans your campus lab, brings a progressive Grade 1 to
            10 curriculum, and prepares your teachers to run every session with
            confidence.
          </p>

          <div className="hero-rise-3 mt-6 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn btn-primary">
              <span>Book Consultation</span>
            </Link>
            <Link href="/curriculum" className="btn btn-outline">
              <span>Explore Curriculum</span>
            </Link>
          </div>

          {/* Verified 3-item proof strip — keeps left column balanced with the right slideshow */}
          <dl className="hero-rise-3 vintage-frame mt-7 grid max-w-lg grid-cols-3 divide-x divide-navy/12 rounded-2xl px-2 py-3">
            <div className="px-3 text-left sm:px-4">
              <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-steel">
                Curriculum
              </dt>
              <dd className="mt-0.5 font-heading text-lg font-extrabold text-navy sm:text-xl">
                {stats.totalProjects}
                <span className="ml-1 text-[11px] font-semibold text-ink/70">builds</span>
              </dd>
            </div>
            <div className="px-3 text-left sm:px-4">
              <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-steel">
                Pathway
              </dt>
              <dd className="mt-0.5 font-heading text-lg font-extrabold text-navy sm:text-xl">
                G1–10
              </dd>
            </div>
            <div className="px-3 text-left sm:px-4">
              <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-steel">
                Setups
              </dt>
              <dd className="mt-0.5 font-heading text-lg font-extrabold text-navy sm:text-xl">
                4
                <span className="ml-1 text-[11px] font-semibold text-ink/70">lab models</span>
              </dd>
            </div>
          </dl>

          {/* Subtle audience quick-links for instant first-click clarity */}
          <div className="hero-rise-3 mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-heading text-[11px] font-semibold text-steel">
              Start here:
            </span>
            {quickPaths.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="glass-sheen ios-pill rounded-full border border-navy/14 bg-cream/48 px-3 py-1 text-[12px] font-medium text-navy/85 backdrop-blur-md hover:border-navy/30 hover:bg-lime/16 hover:text-navy"
              >
                {p.label} →
              </Link>
            ))}
          </div>

          <p className="hero-rise-3 mt-4 font-heading text-[12.5px] font-semibold text-steel/90">
            {site.tagline}
          </p>
        </div>

        {/* Right: Compact Framed 16:10 Slideshow (never dominates the viewport) */}
        <div className="hero-rise-2 relative lg:col-span-6">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
