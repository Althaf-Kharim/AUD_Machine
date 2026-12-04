// TEMPORARY page for Step 1: lets you check colours, fonts, buttons,
// navbar and footer. The real Home page replaces this in Step 2.

import Link from "next/link";

const swatches = [
  { name: "Navy", hex: "#011958", cls: "bg-navy text-cream" },
  { name: "Lime", hex: "#B0D503", cls: "bg-lime text-navy" },
  { name: "Coral", hex: "#EF4136", cls: "bg-coral text-navy" },
  { name: "Mist", hex: "#A9C6E8", cls: "bg-mist text-navy" },
  { name: "Cream", hex: "#FAF6F2", cls: "bg-cream text-navy border-2 border-navy" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl text-coral sm:text-5xl">Site foundation check</h1>
      <p className="mt-4 max-w-xl text-lg">
        If you can see the navbar above, the footer below, and the colours and
        fonts on this page, Step 1 is working. The real Home page arrives in
        Step 2.
      </p>

      <h2 className="mt-12 text-2xl">Colours</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {swatches.map((s) => (
          <li key={s.name} className={`rounded-xl p-4 ${s.cls}`}>
            <p className="font-heading text-lg">{s.name}</p>
            <p className="text-sm">{s.hex}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl">Fonts</h2>
      <p className="mt-4 font-heading text-3xl">Chakra Petch for headings</p>
      <p className="mt-2 text-lg">
        Outfit for body text. Little curiosities, limitless creations.
      </p>

      <h2 className="mt-12 text-2xl">Buttons</h2>
      <div className="mt-4 flex flex-wrap gap-4">
        <Link href="/book-a-demo" className="btn btn-primary">Book a demo</Link>
        <Link href="/curriculum" className="btn btn-outline">View curriculum</Link>
        <Link href="/shop" className="btn btn-dark">Visit the shop</Link>
      </div>

      <h2 className="mt-12 text-2xl">Divider</h2>
      <div className="divider-squares mt-4" aria-hidden="true" />
    </div>
  );
}
