import { Check } from "lucide-react";
import { CallMockup } from "@/components/mockups/call-mockup";
import { ChatMockup } from "@/components/mockups/chat-mockup";
import { DocsMockup } from "@/components/mockups/docs-mockup";
import { FlowMockup } from "@/components/mockups/flow-mockup";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

const { products } = home;

/** Four products as a bento: Voice Agents is the wide feature cell, the other three sit below it. */
export function AiProducts() {
  if (products.items.length === 0) return null;
  const titleId = `${products.id}-title`;

  return (
    <section id={products.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:15%_10%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={products.eyebrow} title={products.title} lede={products.lede} />

        <BentoGrid className="mt-12 sm:mt-16">
          {products.items.map((p, i) => {
            const feature = i === 0;
            return (
              <BentoGridItem
                key={p.id}
                id={`product-${p.id}`}
                aria-labelledby={`product-${p.id}-title`}
                className={cn(feature && "lg:col-span-3")}
                innerClassName={cn(feature && "lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12 lg:p-10")}
              >
                <ProductText product={p} feature={feature} />
                <div className={cn("mt-7", feature ? "lg:mt-0" : "mt-auto pt-7")}>
                  <ProductMockup product={p} />
                </div>
              </BentoGridItem>
            );
          })}
        </BentoGrid>
      </Container>
    </section>
  );
}

function ProductText({ product, feature }: { product: Product; feature: boolean }) {
  return (
    <div className="flex flex-col">
      <span className="grid size-11 place-items-center rounded-control border border-brand-600/40 bg-brand-600/15 text-brand-300 shadow-[0_0_32px_-12px_var(--color-brand-600)]">
        <Icon name={product.icon} className="size-5" />
      </span>
      <h3 id={`product-${product.id}-title`} className={cn("mt-5 text-foreground", feature ? "text-h3 lg:text-[1.75rem]" : "text-h3")}>
        {product.name}
      </h3>
      <p className={cn("mt-2 text-muted-foreground", feature ? "text-body lg:text-lede" : "text-small")}>{product.value}</p>
      <ul className="mt-5 flex flex-col gap-2.5">
        {product.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2.5 text-small text-foreground/90">
            <span className="mt-[3px] grid size-4 shrink-0 place-items-center rounded-full bg-brand-600/20 text-brand-300">
              <Check className="size-2.5" strokeWidth={3} />
            </span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductMockup({ product }: { product: Product }) {
  const m = product.mockup;
  switch (m.kind) {
    case "call":
      return <CallMockup script={m.script} caption={m.caption} startAtLine={3} variant="compact" />;
    case "chat":
      return <ChatMockup header={m.header} messages={m.messages} capture={m.capture} />;
    case "flow":
      return <FlowMockup trigger={m.trigger} nodes={m.nodes} status={m.status} />;
    case "docs":
      return <DocsMockup header={m.header} question={m.question} answer={m.answer} sources={m.sources} />;
  }
}
