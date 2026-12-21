import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { CallStory } from "@/components/sections/call-story";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Deployment } from "@/components/sections/deployment";
import { DeveloperFirst } from "@/components/sections/developer-first";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { OpsodeDashboard } from "@/components/sections/opsode-dashboard";
import { OurStack } from "@/components/sections/our-stack";
import { Pricing } from "@/components/sections/pricing";
import { Products } from "@/components/sections/products";
import { TechStrip } from "@/components/sections/tech-strip";
import { OrganizationJsonLd } from "@/components/ui/org-json-ld";
import { home } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: home.seo.title },
  description: home.seo.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: home.seo.title, description: home.seo.description, url: "/" },
};

/**
 * Homepage (DESIGN-BRIEF §7): a sales landing page, top to bottom. Tones alternate so neighbours never
 * share a background, and no two sections in a row share a layout:
 * hero (light, split) · tech strip (paper, logo marquee) · our stack (dark, sticky plates) · call story (paper, sticky step rail) ·
 * Opsode (light, tabs over one cobalt panel) · developer first (dark, split + numbered steps) · industries (dark,
 * list + photo card) · products (paper, bento) · pricing (paper, calculator + plans) · deployment
 * (dark, photo band + cards) · FAQ (dark, sticky heading + accordion) · closing CTA (light, one dark block).
 */
export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <TechStrip />
      <OurStack />
      <CallStory />
      <OpsodeDashboard />
      <DeveloperFirst />
      <Industries />
      <Products />
      <Pricing />
      <Deployment />
      <Faq />
      <ClosingCta />
    </>
  );
}
