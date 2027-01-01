import Link from "next/link";
import SiteImage from "@/components/SiteImage";
import { kits } from "@/lib/content";

export default function Kits() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Kits students build with</h2>
        <p className="mt-4 max-w-2xl text-lg">
          Our own DIY kits, designed for classroom use and a way into robotics
          and AI.
        </p>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {kits.map((kit) => (
            <li key={kit.name}>
              <SiteImage name={kit.image} alt={kit.name} className="aspect-[4/3]" />
              <h3 className="mt-4 text-xl">{kit.name}</h3>
              <p className="mt-2 text-navy/80">{kit.text}</p>
            </li>
          ))}
        </ul>

        <Link href="/shop" className="btn btn-outline mt-10">
          Visit the shop
        </Link>
      </div>
    </section>
  );
}
