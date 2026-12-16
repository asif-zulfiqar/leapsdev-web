import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Catalog } from "@/components/products/inference/catalog";
import { Code } from "@/components/products/inference/code";
import { CodePanel } from "@/components/products/inference/code-panel";
import { FrameSection, InfHead } from "@/components/products/inference/frame";
import { Pipeline } from "@/components/products/inference/pipeline";
import { Router } from "@/components/products/inference/router";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CtaLink } from "@/components/ui/cta-link";
import { FaqJsonLd } from "@/components/ui/faq-list";
import { LeadForm } from "@/components/ui/lead-form";
import { StatusBadge } from "@/components/ui/status-badge";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { inferencePage as c } from "@/content/product-pages/inference";
import { productsCopy } from "@/content/products";
import type { Product } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * /products/inference: the "developer" page (docs/PRODUCT-DESIGN.md). The darkest page on the site,
 * held between two hairlines that run its full length, with mono labels and code in place of
 * illustrations: a request and its streamed response, the pipeline, a filterable catalog, a failover
 * run, keys, SDK snippets, deployment, then the questions and the waitlist.
 */
export function InferencePage({ product: p }: { product: Product }) {
  return (
    <>
      {/* Hero: text left, the request and its response as two overlapping cards on the right */}
      <FrameSection first aria-labelledby="product-title" innerClassName="pt-32 pb-16 sm:pt-36 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          <div className="lg:pt-6">
            <Breadcrumb
              items={[
                { label: productsCopy.breadcrumb, href: "/#products" },
                { label: p.name, href: `/products/${p.slug}` },
              ]}
            />
            <p className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[14px] text-brand-300">{p.name}</span>
              <StatusBadge status={productsCopy.statusLabel[p.status]} className="px-2.5 py-1 text-[12px]" />
            </p>
            <h1 id="product-title" className="mt-5 text-[clamp(2.5rem,4.8vw,4.5rem)] leading-[0.96] font-bold tracking-[-0.045em] text-white">
              <TwoPart text={p.headline} payoffClassName="text-white/35" />
            </h1>
            <p className="mt-6 max-w-[32rem] text-lede text-white/65">{p.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {productsCopy.comingSoonCtas.map((cta) => (
                <CtaLink key={cta.label} cta={cta} size="lg" className={cn("w-full rounded-full sm:w-auto", cta.variant === "secondary" && "border-white/15 bg-white/5")} />
              ))}
            </div>
          </div>
          <CodePanel h={c.hero} note={c.codeNote} />
        </div>
      </FrameSection>

      {/* Pipeline */}
      <FrameSection aria-labelledby="inf-pipeline" className="cv-auto" innerClassName="py-section">
        <InfHead id="inf-pipeline" eyebrow={c.pipeline.eyebrow} title={c.pipeline.title} lede={c.pipeline.lede} />
        <div className="mt-12 sm:mt-14">
          <Pipeline p={c.pipeline} />
        </div>
      </FrameSection>

      {/* Model catalog */}
      <FrameSection aria-labelledby="inf-catalog" className="cv-auto" innerClassName="py-section">
        <InfHead id="inf-catalog" eyebrow={c.catalog.eyebrow} title={c.catalog.title} lede={c.catalog.lede} />
        <div className="mt-10 sm:mt-12">
          <Catalog c={c.catalog} labelledBy="inf-catalog" />
        </div>
      </FrameSection>

      {/* Routing and failover: heading and the two rules side by side, the run underneath */}
      <FrameSection aria-labelledby="inf-routing" className="cv-auto" innerClassName="py-section">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <InfHead id="inf-routing" eyebrow={c.routing.eyebrow} title={<TwoPart text={c.routing.title} payoffClassName="text-white/35" />} lede={c.routing.lede} />
          <dl className="flex flex-col">
            {c.routing.points.map((pt) => (
              <div key={pt.title} className="border-t border-white/10 py-4">
                <dt className="font-semibold text-white">{pt.title}</dt>
                <dd className="mt-1 text-small text-white/60">{pt.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-12 sm:mt-14">
          <Router r={c.routing} />
        </div>
      </FrameSection>

      {/* Keys: two cells split by an "or" */}
      <FrameSection aria-labelledby="inf-keys" className="cv-auto" innerClassName="px-0 md:px-0">
        <div className="px-5 pt-20 pb-12 text-center sm:pt-24 md:px-8">
          <h2 id="inf-keys" className="mx-auto max-w-[20ch] text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white">
            {c.keys.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[34rem] text-lede text-white/65">{c.keys.lede}</p>
        </div>
        <div className="relative grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2">
          {c.keys.options.map((o, i) => (
            <div key={o.title} className={cn("flex flex-col gap-5 px-5 py-10 sm:px-10 sm:py-12", i === 1 && "border-t border-white/[0.08] md:border-t-0 md:border-l")}>
              <div>
                <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] text-white">{o.title}</h3>
                <p className="mt-2 max-w-[26rem] text-body text-white/60">{o.body}</p>
              </div>
              <div className="rounded-[10px] border border-white/10 bg-ink-950 px-4 py-3.5">
                <Code lines={o.code} />
              </div>
            </div>
          ))}
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 hidden size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-950 font-mono text-[12px] text-white/60 md:grid"
          >
            {c.keys.or}
          </span>
        </div>
      </FrameSection>

      {/* SDKs: four cells sharing their rules, snippets in each */}
      <FrameSection aria-labelledby="inf-sdks" className="cv-auto" innerClassName="px-0 md:px-0">
        <div className="flex flex-col gap-8 px-5 py-20 sm:py-24 md:px-8 lg:flex-row lg:items-end lg:justify-between">
          <InfHead id="inf-sdks" eyebrow={c.sdks.eyebrow} title={c.sdks.title} lede={c.sdks.lede} />
          <p className="flex flex-wrap items-center gap-2 text-small text-white/60">
            {c.sdks.guidesLabel}
            {c.sdks.guides.map((g) => (
              <span key={g} className="rounded-full border border-white/15 px-3 py-1 font-display text-[14px] font-bold text-white/85">
                {g}
              </span>
            ))}
          </p>
        </div>
        <ul className="grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2">
          {c.sdks.items.map((s, i) => (
            <li
              key={s.title}
              className={cn(
                "flex flex-col gap-4 border-white/[0.08] px-5 py-8 sm:px-8 sm:py-10",
                i > 0 && "border-t md:border-t-0",
                i % 2 === 1 && "md:border-l",
                i >= 2 && "md:border-t",
              )}
            >
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-[1.25rem] font-bold tracking-[-0.015em] text-white">{s.title}</span>
              </p>
              <p className="-mt-2 text-small text-white/60">{s.body}</p>
              <div className="rounded-[10px] border border-white/10 bg-ink-950 px-4 py-3.5">
                <Code lines={s.code} />
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-white/[0.08] px-5 py-4 font-mono text-[11px] text-white/40 md:px-8">{c.codeNote}</p>
      </FrameSection>

      {/* Deploy: a tinted band, title and the two places in columns */}
      <FrameSection aria-labelledby="inf-deploy" className="cv-auto bg-ink-800/60" innerClassName="px-0 md:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="px-5 py-12 sm:py-14 md:px-8">
            <h2 id="inf-deploy" className="text-[clamp(1.875rem,3vw,2.5rem)] leading-[1.05] font-bold tracking-[-0.03em] text-white">
              {c.deploy.title}
            </h2>
            <p className="mt-4 max-w-[26rem] text-body text-white/65">{c.deploy.lede}</p>
          </div>
          {c.deploy.items.map((d) => (
            <div key={d.title} className="flex flex-col gap-3 border-t border-white/[0.08] px-5 py-10 sm:py-14 md:px-8 lg:border-t-0 lg:border-l">
              <h3 className="font-mono text-[14px] text-brand-300">{d.title}</h3>
              <p className="text-body text-white/80">{d.body}</p>
              {d.link ? (
                <Link href={d.link.href} className="mt-auto inline-flex w-fit items-center gap-1 pt-2 text-small font-semibold text-white underline-offset-4 hover:underline">
                  {d.link.label}
                  <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </FrameSection>

      {/* FAQ: every answer open, question and answer side by side on a ruled grid */}
      {p.faq.length > 0 ? (
        <FrameSection aria-labelledby="inf-faq" className="cv-auto" innerClassName="py-section">
          <FaqJsonLd items={p.faq} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <h2 id="inf-faq" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white">
              {c.faq.title}
            </h2>
            <p className="max-w-[34rem] text-body text-white/60 lg:pt-3">{c.faq.lede}</p>
          </div>
          <dl className="mt-12 border-b border-white/10">
            {p.faq.map((f) => (
              <div key={f.q} className="grid grid-cols-1 gap-2 border-t border-white/10 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
                <dt className="text-[1.0625rem] font-semibold text-white">{f.q}</dt>
                <dd className="text-body text-white/65">{f.a}</dd>
              </div>
            ))}
          </dl>
        </FrameSection>
      ) : null}

      {/* Waitlist: heading left, the form right of a rule */}
      <FrameSection id="waitlist" aria-labelledby="inf-waitlist" className="cv-auto scroll-mt-20" innerClassName="px-0 md:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="px-5 pt-20 pb-10 sm:pt-24 md:px-8 lg:pb-24">
            <h2 id="inf-waitlist" className="max-w-[14ch] text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] font-bold tracking-[-0.04em] text-white">
              {c.waitlist.title}
            </h2>
            <p className="mt-5 max-w-[28rem] text-lede text-white/65">{c.waitlist.lede}</p>
          </div>
          <div className="border-t border-white/[0.08] px-5 pt-10 pb-20 sm:pb-24 md:px-8 lg:border-t-0 lg:border-l lg:pt-24 lg:pl-12">
            <LeadForm copy={forms.waitlist} product={p.name} />
          </div>
        </div>
      </FrameSection>
    </>
  );
}
