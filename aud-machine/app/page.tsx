import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import ProgramDataStrip from "@/components/ProgramDataStrip";
import Labs from "@/components/home/Labs";
import DifferenceShowcase from "@/components/home/DifferenceShowcase";
import LabReel from "@/components/home/LabReel";
import Method from "@/components/home/Method";
import Pathway from "@/components/home/Pathway";
import { Journey, Faq } from "@/components/home/Sections";
import FinalCta from "@/components/home/FinalCta";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Hero />
      <ScrollReveal>
        <Pillars />
      </ScrollReveal>
      <ScrollReveal>
        <ProgramDataStrip tone="haze" />
      </ScrollReveal>
      <ScrollReveal>
        <DifferenceShowcase />
      </ScrollReveal>
      <ScrollReveal>
        <LabReel />
      </ScrollReveal>
      <ScrollReveal>
        <Labs />
      </ScrollReveal>
      <ScrollReveal>
        <Method />
      </ScrollReveal>
      <ScrollReveal>
        <Pathway />
      </ScrollReveal>
      <ScrollReveal>
        <Journey />
      </ScrollReveal>
      <ScrollReveal>
        <Faq />
      </ScrollReveal>
      <ScrollReveal variant="scale">
        <FinalCta />
      </ScrollReveal>
    </>
  );
}
