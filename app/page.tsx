import { AiProducts } from "@/components/sections/ai-products";
import { BuildTeam } from "@/components/sections/build-team";
import { CallShowcase } from "@/components/sections/call-showcase";
import { ContactSection } from "@/components/sections/contact-section";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Industries } from "@/components/sections/industries";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { VoiceDemo } from "@/components/sections/voice-demo";
import { WhyLeapsDev } from "@/components/sections/why-leapsdev";
import { WorksWith } from "@/components/sections/works-with";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <CallShowcase />
        <WorksWith />
        <AiProducts />
        <VoiceDemo />
        <HowWeWork />
        <WhyLeapsDev />
        <BuildTeam />
        <Industries />
        <Faq />
        <FinalCta />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
