import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { SimplePage } from "@/components/templates/simple-page";
import { privacy } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: privacy.seo.title },
  description: privacy.seo.description,
  alternates: { canonical: "/privacy/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: privacy.seo.title, description: privacy.seo.description, url: "/privacy/" },
};

export default function Page() {
  return <SimplePage page={privacy} />;
}
