import { PageHero } from "@/components/sections/page-hero";
import { CtaLink } from "@/components/ui/cta-link";
import { IconPanel } from "@/components/ui/icon-panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { productsCopy } from "@/content/products";
import type { Product } from "@/content/types";

/**
 * Hero of a product that isn't out yet: the shared page hero, with the product's icon on an aura panel where
 * Opsode shows its screens. The next section has to pad for the overlap (NameStrip, or RISE_PAD).
 */
export function ComingSoonHero({ product: p }: { product: Product }) {
  return (
    <PageHero
      id="product-title"
      layout="rise"
      crumbs={[
        { label: productsCopy.breadcrumb, href: "/#products" },
        { label: p.name, href: `/products/${p.slug}` },
      ]}
      status={<StatusBadge status={productsCopy.statusLabel[p.status]} />}
      title={p.headline}
      lede={p.summary}
      actions={productsCopy.comingSoonCtas.map((cta, i) => (
        <CtaLink key={cta.label} cta={cta} accent={i === 0} size="lg" className={i === 0 ? "w-full sm:w-auto" : "w-full border-white/20 sm:w-auto"} />
      ))}
    >
      <IconPanel icon={p.icon} />
    </PageHero>
  );
}
