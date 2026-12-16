import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { industries, industryBySlug } from "@/content/industries";
import type { Industry } from "@/content/types";
import { cn } from "@/lib/utils";

const copy = home.industries;

/**
 * The featured industries as tiles (3 + 2 on desktop): a large line icon, the name, one line and the calls
 * an agent takes there, as a short ruled list. Every other industry is a link in one row underneath.
 * Photos live on the industry pages themselves.
 */
export function Industries() {
  if (industries.length === 0) return null;
  const featured = copy.featured.map(industryBySlug).filter((i): i is Industry => Boolean(i));
  const more = industries.filter((i) => !copy.featured.includes(i.slug));
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="tint" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {featured.map((ind, i) => (
            <li key={ind.slug} className={cn(i < 3 ? "lg:col-span-2" : "lg:col-span-3", i === 4 && "sm:col-span-2 lg:col-span-3")}>
              <SmartLink
                href={`/industries/${ind.slug}`}
                className="group flex h-full flex-col gap-8 rounded-[1.25rem] border border-border bg-card p-6 shadow-[0_1px_0_var(--color-line)] transition-colors hover:border-brand-600/50 sm:p-7"
              >
                <span className="flex items-start justify-between gap-4">
                  <Icon name={ind.icon} className="size-10 text-link" />
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-foreground transition-colors group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </span>
                <span className="flex-1">
                  <span className="block font-display text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-foreground">{ind.name}</span>
                  <span className="mt-2 block max-w-[44ch] text-small text-muted-foreground">{ind.line}</span>
                </span>
                <span className="flex flex-col border-t border-border">
                  {ind.useCases.map((u) => (
                    <span key={u.title} className="border-b border-border py-2.5 font-mono text-[12px] text-foreground/75">
                      {u.title}
                    </span>
                  ))}
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>

        {more.length > 0 ? (
          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-baseline sm:gap-6">
            <p className="shrink-0 font-mono text-[12px] text-muted-foreground uppercase">{copy.moreLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {more.map((ind) => (
                <li key={ind.slug}>
                  <SmartLink
                    href={`/industries/${ind.slug}`}
                    className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-small font-medium text-foreground transition-colors hover:border-brand-600/50 hover:text-link"
                  >
                    <Icon name={ind.icon} className="size-4 text-link" />
                    {ind.name}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
