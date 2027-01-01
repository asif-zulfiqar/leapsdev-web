import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { terms } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { crumbs } from "@/content/site";

export const metadata: Metadata = pageMetadata(terms.seo, "/terms/");

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[crumbs.home, crumbs.terms]} />
      <LegalPage page={terms} />
    </>
  );
}
