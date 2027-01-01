import type { Metadata } from "next";
import { ServicesOverview } from "@/components/templates/services-overview";
import { servicesCopy } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { crumbs } from "@/content/site";

export const metadata: Metadata = pageMetadata(servicesCopy.seo, "/services/");

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[crumbs.home, crumbs.services]} />
      <ServicesOverview />
    </>
  );
}
