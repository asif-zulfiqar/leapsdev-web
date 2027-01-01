import type { Metadata } from "next";
import { UseCasesOverview } from "@/components/templates/use-cases-overview";
import { useCasesCopy } from "@/content/use-cases";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { crumbs } from "@/content/site";

export const metadata: Metadata = pageMetadata(useCasesCopy.index.seo, "/use-cases/");

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[crumbs.home, crumbs.useCases]} />
      <UseCasesOverview />
    </>
  );
}
