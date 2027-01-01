import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/templates/service-page";
import { OnPremisesServicePage } from "@/components/templates/services/on-premises-page";
import { serviceBySlug, services } from "@/content/services";
import type { Service } from "@/content/types";
import { pageMetadata } from "@/lib/seo";

/** Every service page is generated at build time; unknown slugs are a 404 (static export). */
export const dynamicParams = false;

/** Services with a layout of their own; every other one uses the shared template. */
const pages: Record<string, (props: { service: Service }) => React.ReactNode> = {
  "on-premises": OnPremisesServicePage,
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return pageMetadata(service.seo, `/services/${service.slug}/`);
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  const View = pages[service.slug] ?? ServicePage;
  return <View service={service} />;
}
