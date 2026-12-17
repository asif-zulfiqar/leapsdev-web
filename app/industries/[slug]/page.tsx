import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryPage } from "@/components/templates/industry-page";
import { industryBySlug, industries } from "@/content/industries";

/** Every industry page is generated at build time; unknown slugs are a 404 (static export). */
export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) return {};
  return {
    title: { absolute: industry.seo.title },
    description: industry.seo.description,
    alternates: { canonical: `/industries/${industry.slug}/` },
    openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: industry.seo.title, description: industry.seo.description, url: `/industries/${industry.slug}/` },
  };
}

export default async function Page({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = industryBySlug(slug);
  if (!industry) notFound();
  return <IndustryPage industry={industry} />;
}
