import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import Labs from "@/components/home/Labs";
import DifferenceShowcase from "@/components/home/DifferenceShowcase";
import DomainBackdrop from "@/components/DomainBackdrop";
import DomainMotionGraphic from "@/components/DomainMotionGraphic";
import ProgramDataStrip from "@/components/ProgramDataStrip";
import Method from "@/components/home/Method";
import Pathway from "@/components/home/Pathway";
import { Journey, Faq } from "@/components/home/Sections";
import FinalCta from "@/components/home/FinalCta";
import ScrollReveal from "@/components/ScrollReveal";

// Step 13: Executive-arranged homepage flow with fluid iOS-style scroll transitions,
// alternating white/ivory domain icon backdrops, zero repeated images, and vector animations.
export default function Home() {
  return (
    <>
      <DomainBackdrop domain="all" surface="white">
        <Hero />
      </DomainBackdrop>

      <ScrollReveal>
        <Pillars />
      </ScrollReveal>

      <ScrollReveal>
        <Labs />
      </ScrollReveal>

      <DomainBackdrop domain="stem" surface="white">
        <ScrollReveal>
          <DifferenceShowcase />
        </ScrollReveal>
      </DomainBackdrop>

      <section className="border-t-2 border-navy/15 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <ScrollReveal variant="scale">
            <DomainMotionGraphic variant="ecosystem" />
          </ScrollReveal>
        </div>
      </section>

      <ScrollReveal>
        <ProgramDataStrip tone="haze" showBreakdown={false} />
      </ScrollReveal>

      <DomainBackdrop domain="csl" surface="ivory" className="border-t-2 border-navy/15">
        <ScrollReveal>
          <Method />
        </ScrollReveal>
      </DomainBackdrop>

      <ScrollReveal>
        <Pathway />
      </ScrollReveal>

      <DomainBackdrop domain="iot" surface="white">
        <ScrollReveal>
          <Journey />
        </ScrollReveal>
      </DomainBackdrop>

      <ScrollReveal>
        <Faq />
      </ScrollReveal>

      <ScrollReveal variant="scale">
        <FinalCta />
      </ScrollReveal>
    </>
  );
}
