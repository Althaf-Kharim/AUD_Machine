"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type StoreCategory =
  | "All"
  | "Microcontrollers & Boards"
  | "Sensors & Modules"
  | "Motors, Wheels & Chassis"
  | "DIY Robotics & Drone Kits"
  | "3D Printing & Prototyping"
  | "Lab Tools & Consumables";

type StoreDepartmentItem = {
  id: string;
  skuPrefix: string;
  name: string;
  category: Exclude<StoreCategory, "All">;
  summary: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  statusLabel: string;
};

const storeCategories: StoreCategory[] = [
  "All",
  "Microcontrollers & Boards",
  "Sensors & Modules",
  "Motors, Wheels & Chassis",
  "DIY Robotics & Drone Kits",
  "3D Printing & Prototyping",
  "Lab Tools & Consumables",
];

const storeItems: StoreDepartmentItem[] = [
  {
    id: "boards-pack",
    skuPrefix: "AUD-MCU",
    name: "Development Boards & Wi-Fi Microcontrollers",
    category: "Microcontrollers & Boards",
    summary:
      "Classroom-tested UNO-compatible controllers, Wi-Fi IoT boards, USB data cables, and protective mounting plates.",
    highlights: ["Classroom-durable USB ports", "Breadboard-friendly pinouts", "Bulk lab packs"],
    imageSrc: "/images/photos/coding-led-breadboard.png",
    imageAlt: "Microcontroller board connected via blue USB cable to breadboard LEDs and laptop",
    statusLabel: "Catalogue loading",
  },
  {
    id: "sensors-pack",
    skuPrefix: "AUD-SNS",
    name: "Ultrasonic, Environmental & Optical Sensors",
    category: "Sensors & Modules",
    summary:
      "HC-SR04 distance modules, temperature/humidity probes, soil moisture sensors, IR arrays, and mini OLED displays.",
    highlights: ["Pre-tested sensor modules", "Clear pin labeling", "Compatible with Grades 5–10"],
    imageSrc: "/images/photos/iot-weather-station.png",
    imageAlt: "Wi-Fi microcontroller wired to blue temperature-humidity sensor and mini OLED display",
    statusLabel: "Catalogue loading",
  },
  {
    id: "chassis-pack",
    skuPrefix: "AUD-DRV",
    name: "4WD Robot Chassis, BO Motors & Servo Actuators",
    category: "Motors, Wheels & Chassis",
    summary:
      "Acrylic and modular 4WD drive bases, high-grip yellow wheels, DC gear motors, motor driver shields, and micro servos.",
    highlights: ["Reusable multi-batch frames", "Standardized brass standoffs", "Spare wheels & gears"],
    imageSrc: "/images/photos/black-4wd-chassis.png",
    imageAlt: "Black four-wheel robot car chassis with yellow wheels and onboard microcontroller",
    statusLabel: "Catalogue loading",
  },
  {
    id: "drone-kit",
    skuPrefix: "AUD-KIT",
    name: "DIY Drone Frames & Multi-Legged Robot Kits",
    category: "DIY Robotics & Drone Kits",
    summary:
      "Laser-cut DIY quadcopter kits with dual-joystick controllers alongside modular walking-robot mechanical assemblies.",
    highlights: ["Complete controller + frame sets", "Spare propellers & fasteners", "Ideal for clubs & camps"],
    imageSrc: "/images/photos/drone-controller-build.png",
    imageAlt: "Laser-cut wooden DIY quadcopter drone with white propellers and dual red-joystick controller",
    statusLabel: "Catalogue loading",
  },
  {
    id: "3d-printing",
    skuPrefix: "AUD-FAB",
    name: "Desktop 3D Printers, PLA Filaments & Print Beds",
    category: "3D Printing & Prototyping",
    summary:
      "Enclosed classroom-safe 3D printers, spools in AUD Navy, Lime, and neutral tones, nozzles, and build plates.",
    highlights: ["Enclosed print chamber options", "1.75mm PLA spools", "Replacement nozzles & beds"],
    imageSrc: "/images/photos/3d-printing-gears.png",
    imageAlt: "3D printer nozzle printing interlocking lime green and navy blue mechanical spur gears",
    statusLabel: "Catalogue loading",
  },
  {
    id: "lab-tools",
    skuPrefix: "AUD-TLS",
    name: "Soldering Mats, Multimeters & Lab Consumables",
    category: "Lab Tools & Consumables",
    summary:
      "Heat-resistant silicone work mats, digital multimeters, vernier calipers, wire strippers, breadboards, and jumper wires.",
    highlights: ["Annual restock bundles", "Organised compartment bins", "Teacher bench toolkits"],
    imageSrc: "/images/photos/atl-prototyping-mat.png",
    imageAlt: "Navy silicone soldering mat with multimeter, caliper, wire strippers, screwdrivers, and servos",
    statusLabel: "Catalogue loading",
  },
];

export default function ShopStorefront() {
  const [activeCategory, setActiveCategory] = useState<StoreCategory>("All");
  const [query, setQuery] = useState("");
  const [shortlist, setShortlist] = useState<string[]>([]);

  const toggleShortlist = (name: string) => {
    setShortlist((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name],
    );
  };

  const filtered = storeItems.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section className="aud-shell py-12">
      {/* Robocraze-inspired Hardware Store Top Utility Bar */}
      <div className="ios-glass-panel rounded-2xl border border-navy/12 p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="aud-shop-search" className="sr-only">
              Search hardware categories
            </label>
            <input
              id="aud-shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search boards, sensors, 4WD chassis, drone kits, 3D filaments, tools..."
              className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-sm text-navy placeholder:text-ink/50 focus:border-navy focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl border border-navy/20 bg-ivory px-3.5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-navy">
              Quote list: {shortlist.length} {shortlist.length === 1 ? "category" : "categories"}
            </span>
            <Link href="/contact" className="btn btn-primary px-4 py-2.5 text-sm">
              Request BOM / Bulk Quote
            </Link>
          </div>
        </div>

        {/* Category horizontal strip */}
        <div
          role="group"
          aria-label="Filter hardware store categories"
          className="mt-4 flex flex-wrap gap-2 border-t border-navy/10 pt-4"
        >
          {storeCategories.map((cat) => {
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(cat)}
                className={`ios-pill shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold sm:text-sm ${
                  selected
                    ? "border-navy/25 bg-lime/25 text-navy"
                    : "border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-haze"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status notice for upcoming master catalogue */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-navy/15 bg-navy px-5 py-4 text-white sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-widest text-lime">
            AUD Machine Hardware Store · Master Catalogue Integration
          </p>
          <p className="mt-1 text-sm text-white/90">
            Individual SKU checkout is being wired to our master bill-of-materials
            catalogue. You can shortlist categories below or send your school&apos;s
            component list now for a formal quotation.
          </p>
        </div>
        <Link href="/contact" className="btn btn-lime-on-dark shrink-0 px-4 py-2 text-xs sm:text-sm">
          Send component list
        </Link>
      </div>

      {/* Product / Department Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-navy/15 bg-ivory p-10 text-center">
          <p className="font-heading text-lg font-bold text-navy">
            No matching hardware categories found
          </p>
          <p className="mt-1 text-sm text-ink/80">
            Try clearing your search filter or send us your custom component requirement directly.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
            className="btn btn-outline mt-4 px-4 py-2 text-sm"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const added = shortlist.includes(item.name);
            return (
              <li key={item.id}>
                <article className="ios-gloss-card flex h-full flex-col rounded-2xl border border-navy/15">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-navy bg-haze">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-md bg-navy px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-lime">
                      {item.skuPrefix}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full border border-navy/20 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                      {item.statusLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-steel">
                        {item.category}
                      </p>
                      <h2 className="mt-1 text-xl">{item.name}</h2>
                      <p className="mt-2 text-sm text-ink/85">{item.summary}</p>
                      <ul className="mt-4 space-y-1.5">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs font-medium text-navy">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-lime ring-1 ring-navy"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-navy/10 pt-4">
                      <button
                        type="button"
                        onClick={() => toggleShortlist(item.name)}
                        aria-pressed={added}
                        className={`ios-pill flex-1 rounded-xl border-2 px-3 py-2 font-heading text-xs font-bold transition ${
                          added
                            ? "border-navy bg-lime text-navy"
                            : "border-navy bg-white text-navy hover:bg-haze"
                        }`}
                      >
                        {added ? "Added to quote list ✓" : "+ Add to quote list"}
                      </button>
                      <Link
                        href="/contact"
                        className="btn btn-primary px-3.5 py-2 text-xs"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}

      {/* Selected shortlist summary bar */}
      {shortlist.length > 0 && (
        <div className="stage-fade-in mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-navy/15 bg-ivory p-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-heading text-sm font-bold text-navy">
              Selected for institutional quotation ({shortlist.length}):
            </p>
            <p className="mt-1 text-xs text-ink/85">{shortlist.join(" · ")}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setShortlist([])}
              className="btn btn-outline px-3 py-2 text-xs"
            >
              Clear
            </button>
            <Link href="/contact" className="btn btn-primary px-4 py-2 text-xs">
              Proceed to quote request
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
