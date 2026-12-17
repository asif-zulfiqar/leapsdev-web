import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { ServicesOverview } from "@/components/templates/services-overview";
import { servicesCopy } from "@/content/services";

export const metadata: Metadata = {
  title: { absolute: servicesCopy.seo.title },
  description: servicesCopy.seo.description,
  alternates: { canonical: "/services/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: servicesCopy.seo.title, description: servicesCopy.seo.description, url: "/services/" },
};

export default function Page() {
  return <ServicesOverview />;
}
