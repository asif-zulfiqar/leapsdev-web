import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { ComingSoon } from "@/components/sections/coming-soon";
import { ContactSection } from "@/components/sections/contact-section";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Industries } from "@/components/sections/industries";
import { OnPrem } from "@/components/sections/on-prem";
import { Opsode } from "@/components/sections/opsode";
import { ServicesIndex } from "@/components/sections/services-index";
import { OurStack } from "@/components/sections/our-stack";
import { Statement } from "@/components/sections/statement";
import { StackStrip } from "@/components/sections/stack-strip";
import { OrganizationJsonLd } from "@/components/ui/org-json-ld";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: home.seo.title },
  description: home.seo.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: home.seo.title, description: home.seo.description, url: "/" },
};

/**
 * Homepage (BRIEF §4), one visual device per section, alternating backgrounds:
 * dark · band · dark · light · dark · light · photo · dark · light · teal · dark · light.
 */
export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <StackStrip />
      <OurStack />
      <Opsode />
      <ComingSoon />
      <ServicesIndex />
      <OnPrem />
      <Industries />
      <HowWeWork />
      <Statement />
      <Faq />
      <ContactSection />
    </>
  );
}
