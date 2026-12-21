import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { terms } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: terms.seo.title },
  description: terms.seo.description,
  alternates: { canonical: "/terms/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: terms.seo.title, description: terms.seo.description, url: "/terms/" },
};

export default function Page() {
  return <LegalPage page={terms} />;
}
