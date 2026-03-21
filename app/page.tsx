import { About } from "@/components/sections/About";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Contact } from "@/components/sections/Contact";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { HowIWork } from "@/components/sections/HowIWork";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { SelectedWins } from "@/components/sections/SelectedWins";
import { Skills } from "@/components/sections/Skills";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="top" className="relative overflow-hidden">
        <Hero />
        <ProofStrip />
        <About />
        <Skills />
        <FeaturedProjects />
        <CaseStudy />
        <HowIWork />
        <SelectedWins />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
