import type { Metadata } from "next";
import { AboutPage } from "@/components/templates/about-page";
import { about } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { crumbs } from "@/content/site";

export const metadata: Metadata = pageMetadata(about.seo, "/about/");

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[crumbs.home, crumbs.about]} />
      <AboutPage />
    </>
  );
}
