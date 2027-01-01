import type { Metadata } from "next";
import { ogImages, site } from "@/content/site";
import type { Seo } from "@/content/types";

/**
 * A page's complete metadata from its own title and description. Next replaces `openGraph` and `twitter` whole
 * (no deep merge with the layout's), so both are always written out here and no page inherits the homepage's text.
 * `path` is root-relative with a trailing slash, e.g. "/about/"; metadataBase makes it absolute.
 */
export function pageMetadata({ title, description }: Seo, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_US", url: path, title, description, images: ogImages },
    twitter: { card: "summary_large_image", title, description, images: ogImages },
  };
}
