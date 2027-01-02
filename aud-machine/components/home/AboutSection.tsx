import Link from "next/link";
import { site } from "@/lib/site";

const commitments = [
  "End-to-end lab design, supply, and commissioning",
  "Curriculum aligned with NEP 2020 & NCF-SE 2023",
  "Educator onboarding and year-round mentoring",
  "Annual maintenance, restocking, and showcases",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-home-heading"
      className="scroll-mt-20 border-t border-navy/10 bg-ivory-deep"
    >
      <div className="aud-shell py-16 lg:py-20">
        <div className="grid gap-10 rounded-3xl border border-navy/12 bg-white p-7 shadow-[0_18px_40px_-24px_rgba(1,25,88,0.16)] sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-lime/20 px-3.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-navy">
              About {site.name}
            </p>
            <h2 id="about-home-heading" className="mt-4 text-3xl sm:text-4xl">
              {site.fullName}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/85 sm:text-lg">
              We partner with K-12 schools as a long-term STEM laboratory,
              curriculum, and innovation partner—connecting physical spaces,
              structured teaching, educator enablement, and student showcases
              under one roof.
            </p>
            <p className="mt-3 font-heading text-sm font-semibold text-steel">
              {site.tagline}.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-outline">
                More about us
              </Link>
              <Link href="/contact" className="btn btn-primary">
                Talk to our team
              </Link>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {commitments.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-ivory p-4 text-sm font-medium text-navy"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lime ring-2 ring-navy/20"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

