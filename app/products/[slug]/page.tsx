import { ogImages } from "@/content/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InferencePage } from "@/components/templates/products/inference-page";
import { ObservePage } from "@/components/templates/products/observe-page";
import { OnPremPage } from "@/components/templates/products/on-prem-page";
import { OpsodePage } from "@/components/templates/products/opsode-page";
import { WhiteLabelPage } from "@/components/templates/products/white-label-page";
import { productBySlug, products } from "@/content/products";
import type { Product } from "@/content/types";

/** Every product page is generated at build time; unknown slugs are a 404 (static export). */
export const dynamicParams = false;

/** Each product has its own page layout (docs/PRODUCT-DESIGN.md), not a shared template. */
const pages: Record<string, (props: { product: Product }) => React.ReactNode> = {
  opsode: OpsodePage,
  "on-prem": OnPremPage,
  observability: ObservePage,
  "white-label": WhiteLabelPage,
  inference: InferencePage,
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  return {
    title: { absolute: product.seo.title },
    description: product.seo.description,
    alternates: { canonical: `/products/${product.slug}/` },
    openGraph: { type: "website", siteName: "LeapsDev", images: ogImages, title: product.seo.title, description: product.seo.description, url: `/products/${product.slug}/` },
  };
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  const View = pages[product.slug];
  if (!View) notFound();
  return <View product={product} />;
}
