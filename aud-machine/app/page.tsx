import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import ProgramDataStrip from "@/components/ProgramDataStrip";
import Labs from "@/components/home/Labs";
import DifferenceShowcase from "@/components/home/DifferenceShowcase";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import Method from "@/components/home/Method";
import Pathway from "@/components/home/Pathway";
import { Journey, Faq } from "@/components/home/Sections";
import FinalCta from "@/components/home/FinalCta";

// Step 12: Strictly zero repeated images on the homepage (3 unique Hero slides + 4 unique Lab cards),
// plain white/ivory bands with subtle domain-specific SVG icons, and animated vector motion graphics.
export default function Home() {
  return (
    <>
      <DomainBackdrop domain="all" surface="white">
        <Hero />
      </DomainBackdrop>

      <Pillars />

      <section className="border-t-2 border-navy/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <DomainMotionGraphic variant="ecosystem" />
        </div>
      </section>

      <ProgramDataStrip tone="light" showBreakdown={false} />

      <Labs />

      <DomainBackdrop domain="stem" surface="white">
        <DifferenceShowcase />
      </DomainBackdrop>

      <DomainBackdrop domain="csl" surface="ivory" className="border-t-2 border-navy/15">
        <Method />
      </DomainBackdrop>

      <Pathway />

      <DomainBackdrop domain="iot" surface="white">
        <Journey />
      </DomainBackdrop>

      <Faq />
      <FinalCta />
    </>
  );
}
