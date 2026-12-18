"use client";

import { ArrowRight, Check } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { industries } from "@/content/industries";
import { industriesSection as copy } from "@/content/landing";
import { cn } from "@/lib/utils";

/**
 * Industries (DESIGN-BRIEF §7.9): all industries from content/industries as a selectable list (vertical
 * tabs; a scrolling row of chips on phones) and one detail panel: the industry's summary, where agents
 * fit, its sample call and a link to its page. Dark section; the selected industry is the cobalt fill.
 */
export function Industries() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  if (industries.length === 0) return null;
  const ind = industries[active]!;
  const titleId = `${copy.id}-title`;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = industries.length;
    const keys: Record<string, number> = {
      ArrowDown: (i + 1) % n,
      ArrowRight: (i + 1) % n,
      ArrowUp: (i - 1 + n) % n,
      ArrowLeft: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = keys[e.key]!;
    setActive(next);
    tabs.current[next]?.focus();
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} title={copy.title} lede={copy.lede} layout="split" />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[19rem_minmax(0,1fr)]">
          {/* The list: chips that scroll sideways on phones, a column from lg */}
          <div
            role="tablist"
            aria-label={copy.listLabel}
            aria-orientation="vertical"
            className="-mx-gutter flex gap-1.5 overflow-x-auto px-gutter pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {industries.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.slug}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${base}-tab-${item.slug}`}
                  aria-selected={on}
                  aria-controls={`${base}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left text-small font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:rounded-control lg:px-3.5 lg:py-3",
                    on
                      ? "bg-highlight text-highlight-foreground"
                      : "bg-carbon text-muted-foreground hover:text-foreground lg:bg-transparent lg:hover:bg-carbon",
                  )}
                >
                  <Icon name={item.icon} className="hidden size-4 shrink-0 lg:block" />
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* The panel */}
          <div
            role="tabpanel"
            id={`${base}-panel`}
            aria-labelledby={`${base}-tab-${ind.slug}`}
            className="grid grid-cols-1 overflow-hidden rounded-frame bg-carbon ring-1 ring-graphite xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
          >
            <div key={`about-${ind.slug}`} className="flex flex-col gap-6 p-6 sm:p-8 xl:border-r xl:border-graphite">
              <div className="flex flex-col gap-4 motion-safe:animate-line-in">
                <span className="grid size-10 place-items-center rounded-control bg-ink text-foreground">
                  <Icon name={ind.icon} className="size-5" />
                </span>
                <h3 className="font-display text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.03em] text-foreground sm:text-[2rem]">
                  {ind.name}
                </h3>
                <p className="max-w-[44ch] text-body text-muted-foreground">{ind.summary}</p>
              </div>

              {ind.useCases.length > 0 ? (
                <div className="motion-safe:animate-line-in [animation-delay:80ms]">
                  <p className="label-mono text-muted-foreground">{copy.useCasesLabel}</p>
                  <ul className="mt-3 border-t border-graphite">
                    {ind.useCases.map((u) => (
                      <li key={u.title} className="border-b border-graphite py-3">
                        <p className="text-small font-medium text-foreground">{u.title}</p>
                        <p className="mt-0.5 text-[0.875rem] leading-snug text-muted-foreground">{u.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <SmartLink
                href={`/industries/${ind.slug}`}
                className="group mt-auto inline-flex w-fit items-center gap-2 text-small font-medium text-link underline decoration-current/30 underline-offset-[5px] transition-colors hover:decoration-current"
              >
                {copy.pageLink(ind.name)}
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </SmartLink>
            </div>

            {/* The sample call */}
            <div className="flex flex-col border-t border-graphite bg-ink/40 p-6 sm:p-8 xl:border-t-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <Chip size="sm">{copy.sampleLabel}</Chip>
                <span className="label-mono text-muted-foreground">{ind.sampleCall.context}</span>
              </div>
              <ol key={`call-${ind.slug}`} aria-label={`${copy.sampleLabel}: ${ind.sampleCall.context}`} className="mt-6 flex flex-col gap-3.5">
                {ind.sampleCall.lines.map((line, i) =>
                  line.who === "action" ? (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 pl-[4.25rem] motion-safe:animate-line-in sm:pl-[4.75rem]"
                      style={{ animationDelay: `${i * 45}ms` }}
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-highlight text-highlight-foreground">
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      <span className="font-mono text-[0.75rem] leading-snug text-foreground/85">{line.text}</span>
                    </li>
                  ) : (
                    <li
                      key={i}
                      className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-3 motion-safe:animate-line-in sm:grid-cols-[4rem_minmax(0,1fr)]"
                      style={{ animationDelay: `${i * 45}ms` }}
                    >
                      <span className={cn("label-mono", line.who === "agent" ? "text-foreground" : "text-muted-foreground")}>
                        {copy.speakers[line.who]}
                      </span>
                      <span
                        className={cn(
                          "text-[0.9375rem] leading-snug",
                          line.who === "agent" ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {line.text}
                      </span>
                    </li>
                  ),
                )}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
