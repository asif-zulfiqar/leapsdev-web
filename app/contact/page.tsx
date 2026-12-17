import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { SimplePage } from "@/components/templates/simple-page";
import { contactPage } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: contactPage.seo.title },
  description: contactPage.seo.description,
  alternates: { canonical: "/contact/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: contactPage.seo.title, description: contactPage.seo.description, url: "/contact/" },
};

export default function Page() {
  return (
    <SimplePage page={contactPage}>
      <ContactSection />
    </SimplePage>
  );
}
