import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { contactPage } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb";
import { crumbs } from "@/content/site";

export const metadata: Metadata = pageMetadata(contactPage.seo, "/contact/");

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd items={[crumbs.home, crumbs.contact]} />
      <ContactSection />
    </>
  );
}
