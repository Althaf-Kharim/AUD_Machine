import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import Labs from "@/components/home/Labs";
import { Difference, Journey, Faq } from "@/components/home/Sections";
import Method from "@/components/home/Method";
import Pathway from "@/components/home/Pathway";
import FinalCta from "@/components/home/FinalCta";

// Kits and the extra services strip are left out for now: they return once
// the Shop and those services are confirmed live.
export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <Labs />
      <Difference />
      <Method />
      <Pathway />
      <Journey />
      <Faq />
      <FinalCta />
    </>
  );
}
