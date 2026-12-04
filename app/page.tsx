import { AiProducts } from "@/components/sections/ai-products";
import { CallShowcase } from "@/components/sections/call-showcase";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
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
      </main>
    </>
  );
}
