import { ContactSection } from "@/components/sections/contact-section";
import { Enterprise } from "@/components/sections/enterprise";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Industries } from "@/components/sections/industries";
import { Products } from "@/components/sections/products";
import { Services } from "@/components/sections/services";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { VoiceDemo } from "@/components/sections/voice-demo";
import { VoiceStack } from "@/components/sections/voice-stack";
import { WhyLeapsDev } from "@/components/sections/why-leapsdev";

/** Section order: BRIEF §4. */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <VoiceStack />
        <Services />
        <Products />
        <Enterprise />
        <VoiceDemo />
        <Industries />
        <HowWeWork />
        <WhyLeapsDev />
        <Faq />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
