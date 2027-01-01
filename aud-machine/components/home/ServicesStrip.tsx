import Link from "next/link";
import { services } from "@/lib/content";

export default function ServicesStrip() {
  return (
    <section className="border-y-2 border-navy bg-mist/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">More ways to work with us</h2>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.title} className="border-t-2 border-navy pt-4">
              <h3 className="text-xl">
                <Link href={s.href} className="underline decoration-2 underline-offset-4 hover:text-coral">
                  {s.title}
                </Link>
              </h3>
              <p className="mt-2 text-navy/80">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
