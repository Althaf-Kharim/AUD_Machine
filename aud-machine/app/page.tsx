import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import LearningFlow from "@/components/home/LearningFlow";
import Labs from "@/components/home/Labs";
import DifferenceShowcase from "@/components/home/DifferenceShowcase";
import DomainBackdrop from "@/components/DomainBackdrop";
import ProgramDataStrip from "@/components/ProgramDataStrip";
import Method from "@/components/home/Method";
import Pathway from "@/components/home/Pathway";
import { Journey, Faq } from "@/components/home/Sections";
import FinalCta from "@/components/home/FinalCta";
import AboutSection from "@/components/home/AboutSection";
import ScrollReveal from "@/components/ScrollReveal";

// Partitioned executive homepage flow:
// Section 3 is the interactive Animated Learning Flow; About Us sits last right above the footer.
export default function Home() {
  return (
    <>
      <div id="hero" className="scroll-mt-20">
        <DomainBackdrop domain="all" surface="ivory">
          <Hero />
        </DomainBackdrop>
      </div>

      <div id="what-we-do" className="scroll-mt-20">
        <DomainBackdrop domain="stem" surface="white" className="border-t border-navy/10">
          <ScrollReveal>
            <Pillars />
          </ScrollReveal>
        </DomainBackdrop>
      </div>

      {/* Section 3: Interactive Animated Learning Flow */}
      <DomainBackdrop domain="ai" surface="ivory-deep" className="border-t border-navy/10">
        <ScrollReveal variant="scale">
          <LearningFlow />
        </ScrollReveal>
      </DomainBackdrop>

      <div id="labs" className="scroll-mt-20">
        <ScrollReveal>
          <Labs />
        </ScrollReveal>
      </div>

      <div id="difference" className="scroll-mt-20">
        <DomainBackdrop domain="robotics" surface="ivory" className="border-t border-navy/10">
          <ScrollReveal>
            <DifferenceShowcase />
          </ScrollReveal>
        </DomainBackdrop>
      </div>

      <div id="program-overview" className="scroll-mt-20">
        <ScrollReveal>
          <ProgramDataStrip tone="haze" />
        </ScrollReveal>
      </div>

      <div id="method" className="scroll-mt-20">
        <DomainBackdrop domain="csl" surface="ivory" className="border-t border-navy/10">
          <ScrollReveal>
            <Method />
          </ScrollReveal>
        </DomainBackdrop>
      </div>

      <div id="curriculum-path" className="scroll-mt-20">
        <ScrollReveal>
          <Pathway />
        </ScrollReveal>
      </div>

      <div id="how-we-work" className="scroll-mt-20">
        <DomainBackdrop domain="iot" surface="ivory-deep" className="border-t border-navy/10">
          <ScrollReveal>
            <Journey />
          </ScrollReveal>
        </DomainBackdrop>
      </div>

      <div id="faq" className="scroll-mt-20">
        <ScrollReveal>
          <Faq />
        </ScrollReveal>
      </div>

      <div id="cta" className="scroll-mt-20 border-t border-navy/10 bg-white">
        <ScrollReveal variant="scale">
          <FinalCta />
        </ScrollReveal>
      </div>

      {/* About Us positioned immediately above the footer */}
      <ScrollReveal>
        <AboutSection />
      </ScrollReveal>
    </>
  );
}
