import type { Metadata } from "next";
import { UseCasesOverview } from "@/components/templates/use-cases-overview";
import { useCasesCopy } from "@/content/use-cases";

const seo = useCasesCopy.index.seo;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: "/use-cases" },
  openGraph: { title: seo.title, description: seo.description, url: "/use-cases" },
};

export default function Page() {
  return <UseCasesOverview />;
}
