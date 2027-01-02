import type { Metadata } from "next";
import Link from "next/link";
import DomainBackdrop from "@/components/DomainBackdrop";
import ShopStorefront from "@/components/ShopStorefront";

export const metadata: Metadata = {
  title: "Shop — STEM, Robotics & Lab Hardware Store",
  description:
    "AUD Machine hardware and lab supply storefront for microcontrollers, sensors, 4WD robotics chassis, DIY drone kits, 3D printing supplies, and lab consumables.",
};

export default function ShopPage() {
  return (
    <>
      <DomainBackdrop domain="robotics" surface="ivory" className="border-b-2 border-navy/15">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-block rounded-full border-2 border-navy bg-lime px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-navy">
                AUD Machine Hardware Store
              </span>
              <h1 className="mt-3 text-3xl sm:text-5xl">
                Robotics, electronics &amp; lab supplies
              </h1>
              <p className="mt-3 max-w-2xl text-base text-ink/90 sm:text-lg">
                Dedicated hardware procurement wing for schools, tinkering labs,
                and student makers—built to house our master catalogue of
                boards, sensors, robot chassis, drone kits, and consumables.
              </p>
            </div>
            <Link href="/" className="btn btn-outline shrink-0 self-start lg:self-auto">
              ← Back to School Solutions
            </Link>
          </div>
        </section>
      </DomainBackdrop>

      <ShopStorefront />
    </>
  );
}
