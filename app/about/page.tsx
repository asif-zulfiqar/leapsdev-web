import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { ClosingCta } from "@/components/templates/service-page";
import { SimplePage } from "@/components/templates/simple-page";
import { about } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: about.seo.title },
  description: about.seo.description,
  alternates: { canonical: "/about/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: about.seo.title, description: about.seo.description, url: "/about/" },
};

export default function Page() {
  return (
    <SimplePage page={about}>
      <ClosingCta eyebrow={null} />
    </SimplePage>
  );
}
