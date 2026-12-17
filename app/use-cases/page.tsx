import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { UseCasesOverview } from "@/components/templates/use-cases-overview";
import { useCasesCopy } from "@/content/use-cases";

const seo = useCasesCopy.index.seo;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: "/use-cases/" },
  openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: seo.title, description: seo.description, url: "/use-cases/" },
};

export default function Page() {
  return <UseCasesOverview />;
}
