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

// Step 15: Warm AUD Machine archival ivory base with detailed blueprint icons,
// balanced 110%/125% proportions, compact framed Hero slideshow, and glossy vintage glass transitions.
export default function Home() {
  return (
    <>
      <DomainBackdrop domain="all" surface="ivory">
        <Hero />
      </DomainBackdrop>

      <DomainBackdrop domain="stem" surface="white" className="border-t border-navy/8">
        <ScrollReveal>
          <Pillars />
        </ScrollReveal>
      </DomainBackdrop>

      <ScrollReveal>
        <Labs />
      </ScrollReveal>

      <DomainBackdrop domain="robotics" surface="ivory" className="border-t border-navy/8">
        <ScrollReveal>
          <DifferenceShowcase />
        </ScrollReveal>
      </DomainBackdrop>

      <DomainBackdrop domain="ai" surface="ivory-deep" className="border-t border-navy/8">
        <section className="aud-shell py-12 lg:py-16">
          <ScrollReveal variant="scale">
            <DomainMotionGraphic variant="ecosystem" />
          </ScrollReveal>
        </section>
      </DomainBackdrop>

      <ScrollReveal>
        <ProgramDataStrip tone="haze" showBreakdown={false} />
      </ScrollReveal>

      <DomainBackdrop domain="csl" surface="ivory" className="border-t border-navy/8">
        <ScrollReveal>
          <Method />
        </ScrollReveal>
      </DomainBackdrop>

      <ScrollReveal>
        <Pathway />
      </ScrollReveal>

      <DomainBackdrop domain="iot" surface="ivory-deep" className="border-t border-navy/8">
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
