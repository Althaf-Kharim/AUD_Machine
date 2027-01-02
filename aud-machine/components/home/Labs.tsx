import Image from "next/image";
import Link from "next/link";
import { labs } from "@/lib/content";
import { mediaById, homeLabImageIds } from "@/lib/media";
import DomainBackdrop from "@/components/DomainBackdrop";

const labImageMap: Record<string, string> = {
  "/solutions/composite-skill-lab": homeLabImageIds.compositeSkillLab,
  "/solutions/atal-tinkering-lab": homeLabImageIds.atalTinkeringLab,
  "/solutions/stem-robotics-lab": homeLabImageIds.stemRoboticsLab,
  "/solutions/makerspace-lab": homeLabImageIds.makerspaceLab,
};

const badges: Record<string, string> = {
  "/solutions/composite-skill-lab": "CBSE CSL",
  "/solutions/atal-tinkering-lab": "ATL",
  "/solutions/stem-robotics-lab": "Robotics & IoT",
  "/solutions/makerspace-lab": "3D & Design",
};

export default function Labs() {
  return (
    <DomainBackdrop domain="all" surface="ivory" className="border-y-2 border-navy/15">
      <section className="aud-shell py-20">
        <h2 className="text-3xl sm:text-4xl">Labs we set up in schools</h2>
        <p className="mt-4 max-w-2xl text-lg">
          Choose one lab or combine them. We plan the equipment, curriculum and
          training with your school.
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {labs.map((lab) => {
            const media = mediaById[labImageMap[lab.href]];
            return (
              <li key={lab.title}>
                <Link
                  href={lab.href}
                  className="ios-gloss-card group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/15 bg-white"
                >
                  {media && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-navy/10 bg-ivory">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 rounded-full border border-navy/15 bg-white/92 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-navy backdrop-blur-sm">
                        {badges[lab.href]}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-2xl">{lab.title}</h3>
                      <p className="mt-2 text-ink/90">{lab.text}</p>
                    </div>
                    <span className="mt-6 font-semibold text-navy underline decoration-lime decoration-2 underline-offset-4 group-hover:text-steel">
                      Explore this lab →
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </DomainBackdrop>
  );
}
