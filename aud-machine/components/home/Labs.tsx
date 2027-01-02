import Image from "next/image";
import Link from "next/link";
import { labs } from "@/lib/content";

const tones = {
  navy: "bg-navy text-cream",
  lime: "bg-lime text-navy",
  mist: "bg-mist text-navy",
  cream: "bg-white text-navy",
} as const;

const labImages: Record<string, { src: string; alt: string; note: string }> = {
  "/solutions/composite-skill-lab": {
    src: "/images/photos/stem-lab-wide.png",
    alt: "Front-facing view of a modern multi-zone STEM lab with humanoid robot, drone, and 3D printer",
    note: "Enhanced lab view",
  },
  "/solutions/atal-tinkering-lab": {
    src: "/images/photos/stem-lab-3d-zone.png",
    alt: "Enclosed 3D printer, blue pegboard tool wall, and illuminated storage cabinet in a lab",
    note: "Enhanced lab view",
  },
  "/solutions/stem-robotics-lab": {
    src: "/images/photos/robotics-sensor-build.png",
    alt: "Hands connecting an Arduino board, ultrasonic distance sensor, servo, and LED on a breadboard",
    note: "Enhanced hardware view",
  },
  "/solutions/makerspace-lab": {
    src: "/images/photos/stem-lab-smart-display.png",
    alt: "Open makerspace workshop with interactive display panel, cove-lit counters, and collaborative workbenches",
    note: "Enhanced lab view",
  },
};

export default function Labs() {
  return (
    <section className="border-y-2 border-navy/15 bg-haze">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl">Labs we set up in schools</h2>
            <p className="mt-4 max-w-2xl text-lg">
              Choose one lab or combine them. We plan the equipment, curriculum
              and training with your school.
            </p>
          </div>
          <Link href="/gallery" className="btn btn-outline shrink-0">
            See lab gallery
          </Link>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {labs.map((lab) => {
            const img = labImages[lab.href];
            return (
              <li key={lab.title}>
                <Link
                  href={lab.href}
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border-2 border-navy transition hover:-translate-y-0.5 hover:border-steel hover:shadow-[4px_4px_0_0_var(--color-navy)] ${tones[lab.tone]}`}
                >
                  {img && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b-2 border-navy">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 768px) 46vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2.5 right-2.5 rounded bg-navy/85 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                        {img.note}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="text-2xl">{lab.title}</h3>
                      <p className="mt-3 max-w-md text-lg">{lab.text}</p>
                    </div>
                    <span className="mt-6 font-semibold underline decoration-2 underline-offset-4">
                      See this lab
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
