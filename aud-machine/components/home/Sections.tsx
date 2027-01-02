import Link from "next/link";
import { differences, journey, faqs } from "@/lib/home";

export function Difference() {
  return (
    <section className="bg-transparent">
      <div className="aud-shell py-20">
        <h2 className="text-3xl sm:text-4xl">What makes AUD Machine different</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {differences.map((d) => (
            <li key={d.title} className="border-t-4 border-lime pt-4">
              <h3 className="text-xl">{d.title}</h3>
              <p className="mt-2">{d.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="bg-transparent">
      <div className="aud-shell py-20">
        <h2 className="text-3xl sm:text-4xl">How we work with a school</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, i) => (
            <li key={step} className="ios-gloss-card flex gap-4 rounded-2xl border border-navy/12 p-5">
              <span className="font-heading text-2xl font-bold text-steel">{i + 1}</span>
              <span className="text-lg">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-lg">
          Teachers are part of the plan. Training runs from short monthly
          sessions to a full-year programme with project mentoring.{" "}
          <Link href="/teacher-training" className="font-semibold text-navy underline">
            About teacher training
          </Link>
        </p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="border-t border-navy/8 bg-haze">
      <div className="aud-shell py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl sm:text-4xl">Common questions</h2>
        <div className="mt-8 divide-y-2 divide-navy/15 border-y-2 border-navy/15">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-4">
              <summary className="cursor-pointer font-semibold text-navy">{q}</summary>
              <p className="mt-2">{a}</p>
            </details>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
