import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-heading text-sm font-bold uppercase tracking-wider text-steel">
        404
      </p>
      <h1 className="mt-3 text-3xl sm:text-5xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg">
        This page is not available right now. You can return home or explore our
        live pages below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/curriculum" className="btn btn-outline">
          View curriculum
        </Link>
        <Link href="/solutions/composite-skill-lab" className="btn btn-outline">
          Composite Skill Lab
        </Link>
        <Link href="/contact" className="btn btn-outline">
          Book a consultation
        </Link>
      </div>
    </section>
  );
}

