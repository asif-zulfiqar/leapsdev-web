import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Section, type SectionTone } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { productsCopy } from "@/content/products";
import type { Product, Service } from "@/content/types";

/** Where to go next: services as a ruled list, products as cards beside it (service, use-case and industry pages). */
export function Related({
  id,
  title,
  services,
  products,
  productsTitle,
  tone = "ink",
}: {
  id: string;
  title: string;
  services: Service[];
  products: Product[];
  productsTitle: string;
  tone?: SectionTone;
}) {
  if (services.length + products.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id} className="cv-auto">
      <SectionHeading id={id} title={title} />
      <div className="mt-visual grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <ul className="flex flex-col self-start border-b border-border">
          {services.map((r) => (
            <li key={r.slug} className="border-t border-border">
              <SmartLink
                href={`/services/${r.slug}`}
                className="group flex items-center justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span>
                  <span className="block font-display text-h3 text-foreground">{r.name}</span>
                  <span className="mt-1.5 block text-body text-muted-foreground">{r.line}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground/7 text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">
                  <ArrowRight aria-hidden className="size-5" />
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
        {products.length > 0 ? (
          <div>
            <h3 className="text-body text-muted-foreground">{productsTitle}</h3>
            <ul className="mt-5 flex flex-col gap-4">
              {products.map((p) => (
                <li key={p.slug}>
                  <SmartLink
                    href={`/products/${p.slug}`}
                    className="group flex flex-col gap-8 rounded-card border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="grid size-11 place-items-center rounded-control bg-foreground/10 text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">
                        <Icon name={p.icon} />
                      </span>
                      <StatusBadge status={productsCopy.statusLabel[p.status]} />
                    </span>
                    <span>
                      <span className="block font-display text-h3 text-foreground">{p.name}</span>
                      <span className="mt-1.5 block text-body text-muted-foreground">{p.line}</span>
                    </span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
