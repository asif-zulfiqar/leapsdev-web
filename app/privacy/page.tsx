import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/legal-page";
import { privacy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { crumbs } from "@/content/site";

export const metadata: Metadata = pageMetadata(privacy.seo, "/privacy/");

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[crumbs.home, crumbs.privacy]} />
      <LegalPage page={privacy} />
    </>
  );
}
