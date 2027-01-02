import Link from "next/link";
import { gradeBands } from "@/lib/home";

export default function Pathway() {
  return (
    <section className="border-t-2 border-navy/15 bg-haze">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">A learning path for Grades 1 to 10</h2>
        <p className="mt-4 max-w-2xl text-lg">
          Every grade band has its own projects, each with learning outcomes,
          STEM integration and SDG links.
        </p>

        <ul className="mt-10 grid gap-3">
          {gradeBands.map((g) => (
            <li key={g.id}>
              <Link
                href={`/curriculum#${g.id}`}
                className="ios-gloss-card grid items-start gap-2 rounded-2xl border-2 border-navy p-5 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <span className="w-fit rounded-md bg-lime px-3 py-1 font-heading font-bold text-navy">
                  {g.label}
                </span>
                <span>
                  <span className="block font-heading text-lg font-bold text-navy">{g.name}</span>
                  <span className="mt-1 block">{g.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/curriculum" className="btn btn-outline mt-8">
          Explore the full curriculum
        </Link>
      </div>
    </section>
  );
}
