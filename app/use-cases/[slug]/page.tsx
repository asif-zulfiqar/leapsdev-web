import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UseCasePage } from "@/components/templates/use-case-page";
import { getUseCase, useCases } from "@/content/use-cases";

/** Every use-case page is generated at build time; unknown slugs are a 404 (static export). */
export const dynamicParams = false;

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/use-cases/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) return {};
  return {
    title: { absolute: useCase.seo.title },
    description: useCase.seo.description,
    alternates: { canonical: `/use-cases/${useCase.slug}/` },
    openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: useCase.seo.title, description: useCase.seo.description, url: `/use-cases/${useCase.slug}/` },
  };
}

export default async function Page({ params }: PageProps<"/use-cases/[slug]">) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();
  return <UseCasePage useCase={useCase} />;
}
