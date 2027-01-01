import Link from "next/link";
import { labs } from "@/lib/content";

const tones = {
  navy: "bg-navy text-cream",
  lime: "bg-lime text-navy",
  mist: "bg-mist text-navy",
  cream: "bg-white text-navy",
} as const;

export default function Labs() {
  return (
    <section className="border-y-2 border-navy/15 bg-haze">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Labs we set up in schools</h2>
        <p className="mt-4 max-w-2xl text-lg">
          Choose one lab or combine them. We plan the equipment, curriculum and
          training with your school.
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {labs.map((lab) => (
            <li key={lab.title}>
              <Link
                href={lab.href}
                className={`flex h-full min-h-56 flex-col justify-between rounded-xl border-2 border-navy p-7 transition hover:border-steel ${tones[lab.tone]}`}
              >
                <div>
                  <h3 className="text-2xl">{lab.title}</h3>
                  <p className="mt-3 max-w-md text-lg">{lab.text}</p>
                </div>
                <span className="mt-8 font-semibold underline decoration-2 underline-offset-4">
                  See this lab
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
