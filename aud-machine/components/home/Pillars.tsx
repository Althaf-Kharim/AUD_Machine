import { pillars } from "@/lib/content";

export default function Pillars() {
  return (
    <section className="border-t-2 border-navy">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl">
            One partner for the whole lab
          </h2>
          <p className="mt-4 max-w-md text-lg">
            From the first workbench to the last teacher training session, we
            plan it, set it up and teach it with your school.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {pillars.map((p) => (
            <li
              key={p.title}
              className="ios-gloss-card rounded-2xl border-2 border-navy p-6"
            >
              <h3 className="text-xl sm:text-2xl">{p.title}</h3>
              <p className="mt-2 text-base text-navy/80">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
