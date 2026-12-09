import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Industries } from "@/components/sections/industries";
import { OnPrem } from "@/components/sections/on-prem";
import { OurStack } from "@/components/sections/our-stack";
import { ProductsOverview } from "@/components/sections/products-overview";
import { ServicesDirectory } from "@/components/sections/services-directory";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: home.seo.title },
  description: home.seo.description,
  alternates: { canonical: "/" },
};

/** Homepage order: BRIEF §4. Header and footer come from the root layout. */
export default function Home() {
  return (
    <>
      <Hero />
      <OurStack />
      <ProductsOverview />
      <ServicesDirectory />
      <OnPrem />
      <Industries />
      <HowWeWork />
      <Faq />
      <ContactSection />
    </>
  );
}
