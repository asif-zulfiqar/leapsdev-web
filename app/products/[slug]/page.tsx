import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/templates/product-page";
import { productBySlug, products } from "@/content/products";

/** Every product page is generated at build time; unknown slugs are a 404 (static export). */
export const dynamicParams = false;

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
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.seo.title, description: product.seo.description, url: `/products/${product.slug}` },
  };
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  return <ProductPage product={product} />;
}
