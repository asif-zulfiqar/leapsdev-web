import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { useCases } from "@/content/use-cases";

export const dynamic = "force-static";

/** sitemap.xml, built from the content arrays (BRIEF §5): a new service, product, industry or use case is listed automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    "/use-cases",
    ...useCases.map((u) => `/use-cases/${u.slug}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
