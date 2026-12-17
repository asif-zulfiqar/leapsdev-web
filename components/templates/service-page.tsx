import { ArrowRight } from "lucide-react";
import { FlowDiagram } from "@/components/services/flow-diagram";
import { ProcessTimeline } from "@/components/services/process-timeline";
import { ServiceHeroVisual, serviceKind, type ServiceKind } from "@/components/services/hero-visuals";
import { StackLayers } from "@/components/services/stack-layers";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow, numbered } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { LeadForm } from "@/components/ui/lead-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { TwoPart } from "@/components/ui/two-part";
import { StatusBadge } from "@/components/ui/status-badge";
import { forms } from "@/content/forms";
import { productBySlug, productsCopy } from "@/content/products";
import { site } from "@/content/site";
import { groupById, serviceBySlug, servicesCopy as copy } from "@/content/services";
import type { Service } from "@/content/types";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

/**
 * /services/[slug]. Three variants chosen by the service's group (see serviceKind):
 *  build    – engineering services: large group visual, capabilities bento, stack cross-section,
 *             delivery timeline, the service's own flow, use cases.
 *  advisory – reviews and studies: sample report, deliverables as documents, scope checklist, phases.
 *  team     – people and operations: team roster, engagement options, weekly rhythm, skills, what you keep.
 * Every page: hero with a large visual → quote band (form right under the hero) → variant sections
 * → related → FAQ (+ FAQPage JSON-LD) → closing CTA.
 */
type TitleKey = "intro" | "capabilities" | "process" | "useCases" | "faq" | "related";

const KIND_TITLES: Record<ServiceKind, Partial<Record<TitleKey, string>>> = {
  build: { related: "Often built together." },
  advisory: {
    intro: "What we look at. Line by line.",
    capabilities: "What you get. In writing.",
    process: "How the review runs.",
    useCases: "When teams ask for it.",
    faq: "Before you book a review.",
    related: "Where a review usually leads.",
  },
  team: {
    capabilities: "Ways to work with us.",
    process: "How we work with your team.",
    useCases: "When teams bring us in.",
    faq: "Working with our engineers.",
    related: "Pairs well with.",
  },
};

const QUOTE_POINTS: Record<ServiceKind, string[]> = {
  build: ["An engineer replies, not a sales script", "A free discovery call on your real calls", "A plan for your stack and where it runs"],
  advisory: ["A clear scope before any work starts", "Findings you can act on, in writing", "No commitment to build with us afterwards"],
  team: ["Engineers matched to the gap you describe", "You meet them before they start", "Start small and scale up or down"],
};

const SKILLS = [
  { t: "Voice AI agents", d: "Prompts, tools, guardrails, hand-off rules" },
  { t: "Speech models", d: "STT and TTS tuning on your audio" },
  { t: "Real-time media", d: "WebRTC, LiveKit, media servers" },
  { t: "Telephony", d: "SIP, PBX, dialers, VICIdial" },
  { t: "Backend and data", d: "CRM, APIs, call analytics" },
  { t: "DevOps", d: "Deploys, monitoring, on-call" },
];

const KEEP = [
  { t: "The code", d: "In your repositories from day one." },
  { t: "The documentation", d: "Runbooks and decisions written down as we go." },
  { t: "The access", d: "Your accounts, your keys, your infrastructure." },
  { t: "The knowledge", d: "Your team learns the stack while we build it." },
];

export function ServicePage({ service: s }: { service: Service }) {
  const group = groupById(s.group);
  const kind = serviceKind(s.group);
  const related = s.related.map(serviceBySlug).filter((x): x is Service => Boolean(x));
  const products = (group?.products ?? []).map(productBySlug).filter((p) => p !== undefined);
  const [primary, secondary] = copy.heroCtas;
  const title = (k: TitleKey) =>
    (k !== "related" ? s.titles?.[k] : undefined) ?? KIND_TITLES[kind][k] ?? (k === "related" ? copy.titles.related : copy.titles[k]);
  const L = copy.labels;
  let n = 0;
  const num = (label: string) => numbered(++n, label);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.summary,
          serviceType: group?.name ?? s.name,
          url: `${site.url}/services/${s.slug}/`,
          areaServed: "Worldwide",
          provider: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
        }}
      />
      {/* Hero: copy left, large group visual right */}
      <section data-tone="dark" aria-labelledby="service-title" className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:75%_45%]" />
        <Container className="grid grid-cols-1 items-center gap-12 pt-32 pb-16 sm:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:pt-40 lg:pb-24">
          <div>
            <Breadcrumb
              items={[
                { label: copy.breadcrumb, href: "/services" },
                ...(group ? [{ label: group.name, href: `/services#${group.id}` }] : []),
                { label: s.name, href: `/services/${s.slug}` },
              ]}
            />
            <h1 id="service-title" className="mt-6 text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.035em] text-foreground">
              {s.name}
            </h1>
            <p className="mt-5 max-w-[36rem] text-lede text-muted-foreground">{s.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink cta={primary} size="lg" className="w-full rounded-full sm:w-auto" />
              <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-white/15 bg-white/5 sm:w-auto" />
            </div>
          </div>
          <ServiceHeroVisual group={s.group} className="mx-auto w-full max-w-[34rem] lg:max-w-none" />
        </Container>
      </section>

      {/* Quote band, right under the hero */}
      <section data-tone="white" aria-labelledby="quote-title" className="relative border-b border-border">
        <Container className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <h2 id="quote-title" className="text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.05] font-bold tracking-[-0.03em] text-foreground">
              {copy.quote.title}
            </h2>
            <p className="mt-4 max-w-prose text-lede text-muted-foreground">{copy.quote.body}</p>
            <ul className="mt-7 flex flex-col gap-3">
              {QUOTE_POINTS[kind].map((q) => (
                <li key={q} className="flex items-center gap-3 text-body text-foreground/85">
                  <span aria-hidden className="grid size-5 place-items-center rounded-full bg-brand-600 text-[11px] text-white">✓</span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div id="quote" className="scroll-mt-28 rounded-[1.5rem] border border-border bg-paper p-6 shadow-[0_30px_60px_-40px_rgb(10_26_22/0.35)] sm:p-8">
            <LeadForm copy={forms.quote} initial={{ service: s.name }} />
          </div>
        </Container>
      </section>

      {kind === "build" ? (
        <>
          <section data-tone="dark" aria-labelledby="service-capabilities" className="cv-auto relative isolate">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:80%_30%]" />
            <Container className="py-section">
              <SectionHeading id="service-capabilities" eyebrow={num(L.capabilities)} title={title("capabilities")} />
              <Bento items={s.capabilities} icon={group?.icon ?? "agents"} />
            </Container>
          </section>
          <section data-tone="paper" aria-labelledby="service-intro" className="cv-auto relative">
            <Container className="grid grid-cols-1 items-center gap-12 py-section lg:grid-cols-2 lg:gap-20">
              <div>
                <SectionHeading id="service-intro" eyebrow={num(L.intro)} title={title("intro")} />
                <div className="mt-6 flex max-w-prose flex-col gap-5 text-lede text-muted-foreground">
                  {s.intro.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
              <StackLayers active={s.layers} label={copy.layersLabel} />
            </Container>
          </section>
          <section data-tone="dark" aria-labelledby="service-process" className="relative isolate">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:15%_50%]" />
            <Container className="py-section">
              <ProcessTimeline id="service-process" eyebrow={num(L.process)} title={title("process")} steps={s.process} cta={copy.processCta} />
            </Container>
          </section>
          <section data-tone="paper" aria-labelledby="service-flow" className="cv-auto relative">
            <Container className="py-section">
              <SectionHeading id="service-flow" eyebrow={num(L.flow)} title={s.flow.title} lede={s.flow.body} />
              <FlowDiagram nodes={s.flow.nodes} className="mt-12 sm:mt-14" />
            </Container>
          </section>
        </>
      ) : null}

      {kind === "advisory" ? (
        <>
          <section data-tone="dark" aria-labelledby="service-capabilities" className="cv-auto relative isolate">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:20%_30%]" />
            <Container className="py-section">
              <SectionHeading id="service-capabilities" eyebrow={num("Deliverables")} title={title("capabilities")} />
              <ul className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
                {s.capabilities.map((c, i) => (
                  <li key={c.title} className="relative flex min-h-[15rem] flex-col rounded-[1.1rem] border border-white/10 bg-white/[0.03] p-6 [clip-path:polygon(0_0,calc(100%-2.2rem)_0,100%_2.2rem,100%_100%,0_100%)]">
                    <span aria-hidden className="absolute top-0 right-0 size-[2.2rem] rounded-bl-[0.6rem] bg-white/10" />
                    <span className="font-mono text-[11px] tracking-[0.12em] text-brand-300 uppercase">Document {String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-6 text-h3 text-foreground">{c.title}</h3>
                    <p className="mt-2 text-small text-muted-foreground">{c.body}</p>
                    <span aria-hidden className="mt-auto flex flex-col gap-1.5 pt-6">
                      <span className="h-1 w-4/5 rounded-full bg-white/8" />
                      <span className="h-1 w-3/5 rounded-full bg-white/8" />
                    </span>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
          <section data-tone="paper" aria-labelledby="service-intro" className="cv-auto relative">
            <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
              <div>
                <SectionHeading id="service-intro" eyebrow={num("Scope")} title={title("intro")} />
                <div className="mt-6 flex max-w-prose flex-col gap-5 text-lede text-muted-foreground">
                  {s.intro.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
              <ul className="flex flex-col divide-y divide-border rounded-[1.25rem] border border-border bg-white">
                {s.flow.nodes.map((node) => (
                  <li key={node.label} className="flex gap-4 p-5 sm:p-6">
                    <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 border-brand-600 text-[12px] font-bold text-brand-700">✓</span>
                    <span>
                      <span className="block text-body font-semibold text-foreground">{node.label}</span>
                      <span className="mt-1 block text-small text-muted-foreground">{node.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
          <section data-tone="dark" aria-labelledby="service-process" className="cv-auto relative isolate">
            <Container className="py-section">
              <SectionHeading id="service-process" eyebrow={num("Phases")} title={title("process")} />
              <Phases steps={s.process} />
            </Container>
          </section>
        </>
      ) : null}

      {kind === "team" ? (
        <>
          <section data-tone="dark" aria-labelledby="service-capabilities" className="cv-auto relative isolate">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:70%_20%]" />
            <Container className="py-section">
              <SectionHeading id="service-capabilities" eyebrow={num("Engagement")} title={title("capabilities")} />
              <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/10 sm:mt-14 md:grid-cols-2">
                {s.capabilities.map((c, i) => (
                  <li key={c.title} className={cn("flex gap-6 bg-ink-950 p-7 sm:p-9", i === 0 && "md:col-span-2")}>
                    <span className="font-display text-[2.6rem] leading-none font-bold text-brand-300/35">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <h3 className="text-h3 text-foreground">{c.title}</h3>
                      <p className="mt-2 max-w-[52ch] text-body text-muted-foreground">{c.body}</p>
                    </span>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
          <section data-tone="paper" aria-labelledby="service-process" className="cv-auto relative">
            <Container className="py-section">
              <SectionHeading id="service-process" eyebrow={num("How we work")} title={title("process")} lede={s.intro[0]} />
              <Phases steps={s.process} light />
            </Container>
          </section>
          <section data-tone="dark" aria-labelledby="service-skills" className="cv-auto relative isolate">
            <Container className="grid grid-cols-1 gap-14 py-section lg:grid-cols-2 lg:gap-20">
              <div>
                <SectionHeading id="service-skills" eyebrow={num("Skills")} title="Skills on the team." />
                <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SKILLS.map((k) => (
                    <li key={k.t} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="block text-body font-semibold text-foreground">{k.t}</span>
                      <span className="mt-1 block text-small text-muted-foreground">{k.d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-mono text-eyebrow tracking-[0.14em] text-muted-foreground uppercase lg:mt-2">What you keep</h2>
                <ul className="mt-6 flex flex-col border-t border-white/10">
                  {KEEP.map((k) => (
                    <li key={k.t} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-5">
                      <span className="font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-foreground">{k.t}</span>
                      <span className="max-w-[24ch] text-right text-small text-muted-foreground">{k.d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        </>
      ) : null}

      {/* Use cases */}
      <section data-tone="tint" aria-labelledby="service-uses" className="cv-auto relative">
        <Container className="py-section">
          <SectionHeading id="service-uses" eyebrow={num(L.useCases)} title={title("useCases")} />
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2">
            {s.useCases.map((u, i) => (
              <li key={u.title} className="flex flex-col gap-3 rounded-[1.25rem] border border-border bg-white p-7 sm:p-8">
                <span className="font-mono text-[11px] tracking-[0.12em] text-brand-700 uppercase">Case {String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] leading-tight font-bold tracking-[-0.02em] text-foreground">{u.title}</h3>
                <p className="max-w-[46ch] text-body text-muted-foreground">{u.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Related services and products */}
      <section data-tone="dark" aria-labelledby="service-related" className="cv-auto relative isolate">
        <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
          <div>
            <SectionHeading id="service-related" eyebrow={num(L.related)} title={title("related")} />
            <ul className="mt-10 border-b border-white/10">
              {related.map((r) => (
                <li key={r.slug} className="border-t border-white/10">
                  <SmartLink href={`/services/${r.slug}`} className="group flex items-center justify-between gap-6 py-6">
                    <span>
                      <span className="block font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.02em] text-foreground group-hover:text-brand-300">
                        {r.name}
                      </span>
                      <span className="mt-1 block text-small text-muted-foreground">{r.line}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand-300" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
          {products.length > 0 ? (
            <div>
              <h2 className="font-mono text-eyebrow tracking-[0.14em] text-muted-foreground uppercase">{copy.productsTitle}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {products.map((p) => (
                  <li key={p.slug}>
                    <SmartLink
                      href={`/products/${p.slug}`}
                      className="flex items-start gap-4 rounded-[1.1rem] border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-brand-300/40"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600/15 text-brand-300">
                        <Icon name={p.icon} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-body font-semibold text-foreground">{p.name}</span>
                          <StatusBadge status={productsCopy.statusLabel[p.status]} />
                        </span>
                        <span className="mt-1 block text-small text-muted-foreground">{p.line}</span>
                      </span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Container>
      </section>

      {/* FAQ (+ FAQPage structured data) */}
      <section data-tone="paper" aria-labelledby="service-faq" className="cv-auto relative">
        <Container className="grid grid-cols-1 gap-10 py-section lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading id="service-faq" eyebrow={num(L.faq)} title={title("faq")} />
          <FaqList items={s.faq} />
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}

/** Process steps as a horizontal phase strip (advisory phases, team weekly rhythm). */
function Phases({ steps, light }: { steps: Service["process"]; light?: boolean }) {
  return (
    <ol className="relative mt-12 grid grid-cols-1 gap-8 sm:mt-14 md:grid-cols-5 md:gap-5">
      <span aria-hidden className={cn("absolute top-5 right-[10%] left-[10%] hidden h-px md:block", light ? "bg-border" : "bg-white/12")} />
      {steps.map((st, i) => (
        <li key={st.title} className="relative flex gap-4 md:flex-col md:gap-0">
          <span
            className={cn(
              "relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-mono text-[12px]",
              light ? "border-brand-600 bg-white text-brand-700" : "border-brand-300/50 bg-ink-950 text-brand-300",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="md:mt-5">
            <span className="block text-body font-semibold text-foreground">{st.title}</span>
            <span className="mt-1.5 block text-small text-muted-foreground">{st.body}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Five capabilities as a bento: one large lead card, two compact cards beside it, and a wide pair
 * below, each with its own treatment (tinted, glass, dashed, solid) so no two cards read the same.
 */
function Bento({ items, icon }: { items: Service["capabilities"]; icon: IconKey }) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  const styles = [
    "lg:col-span-2 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6 sm:p-7",
    "lg:col-span-2 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6 sm:p-7",
    "lg:col-span-3 rounded-[1.25rem] border border-dashed border-white/20 p-6 sm:p-7",
    "lg:col-span-3 rounded-[1.25rem] bg-ink-800 p-6 sm:p-7",
  ];
  return (
    <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
      <li className="flex min-h-[19rem] flex-col justify-between gap-10 rounded-[1.75rem] border border-brand-300/25 bg-[linear-gradient(150deg,color-mix(in_oklab,var(--color-brand-600)_30%,transparent),transparent_72%)] p-7 sm:p-10 md:col-span-2 lg:col-span-4 lg:row-span-2">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-300 text-ink-950">
          <Icon name={icon} className="size-7" />
        </span>
        <span>
          <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-bold tracking-[-0.025em] text-foreground">{lead.title}</h3>
          <p className="mt-4 max-w-[44ch] text-lede text-muted-foreground">{lead.body}</p>
        </span>
      </li>
      {rest.map((c, i) => (
        <li key={c.title} className={cn("flex flex-col", styles[i])}>
          <span aria-hidden className={cn("mb-5 block h-1 w-8 rounded-full", i === 3 ? "bg-brand-300" : "bg-brand-300/60")} />
          <h3 className="text-h3 text-foreground">{c.title}</h3>
          <p className="mt-2 text-small text-muted-foreground">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Teal band with the closing question and both CTAs (also /services, industries, about). Pass eyebrow={null} to drop the label. */
export function ClosingCta({ eyebrow = copy.eyebrow }: { eyebrow?: string | null }) {
  const [primary, secondary] = copy.closing.ctas;
  return (
    <section aria-labelledby="closing-cta" className="cv-auto relative bg-brand-600 text-ink-950">
      <Container className="flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? <Eyebrow className="mb-4 text-ink-950/70 [&>span:first-child]:bg-ink-950 [&>span:last-child]:text-current">{eyebrow}</Eyebrow> : null}
          <h2 id="closing-cta" className="text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.03em]">
            <TwoPart text={copy.closing.title} payoffClassName="text-ink-950/60" />
          </h2>
          <p className="mt-4 max-w-prose text-lede text-ink-950/80">{copy.closing.body}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CtaLink cta={primary} size="lg" className="w-full rounded-full bg-ink-950 text-white hover:bg-ink-800 sm:w-auto" />
          <CtaLink cta={secondary} size="lg" className="w-full rounded-full border-ink-950/30 bg-transparent text-ink-950 hover:bg-ink-950/10 sm:w-auto" />
        </div>
      </Container>
    </section>
  );
}
