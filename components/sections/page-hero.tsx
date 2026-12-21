import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Photo } from "@/components/ui/photo";
import { TwoPart } from "@/components/ui/two-part";
import type { Photo as PhotoData } from "@/content/types";
import { cn } from "@/lib/utils";

/** Top padding for a section that follows a "rise" hero: the usual section padding plus the overlap. */
export const RISE_PAD = "pt-[calc(var(--spacing-section)+var(--spacing-overlap))]";

/**
 * Inner-page hero, built like the homepage's: ink with the cobalt light field, copy on the left, and the
 * page's visual coming up from the bottom.
 * - rise: the visual is a full-width shot or panel under the copy. It overlaps the next section by
 *   --spacing-overlap, so that section has to pad for it (NameStrip does; others use RISE_PAD).
 * - split: the visual stands on the hero's bottom edge, right of the copy.
 * - plain: copy only.
 * - photo: `photo` fills the whole hero and dissolves into ink where the copy sits, at the bottom left.
 * The headline is claim + payoff ("Claim. Payoff."), the one place the grey second line is allowed.
 */
export function PageHero({
  id,
  crumbs,
  eyebrow,
  status,
  title,
  lede,
  actions,
  note,
  layout = "plain",
  tall = false,
  photo,
  children,
}: {
  id: string;
  crumbs?: { label: string; href: string }[];
  eyebrow?: string;
  /** A chip beside the breadcrumb, e.g. the product's status. */
  status?: React.ReactNode;
  title: string;
  lede: string;
  /** Buttons under the lede. */
  actions?: React.ReactNode;
  note?: string;
  layout?: "rise" | "split" | "plain" | "photo";
  /** For layout="plain": a taller hero when the headline is all there is, so the light field gets its room. */
  tall?: boolean;
  /** For layout="photo". It is the page's LCP image, so it loads eagerly. */
  photo?: PhotoData;
  children?: React.ReactNode;
}) {
  const split = layout === "split";
  const rise = layout === "rise";

  const copy = (
    <>
      {crumbs || status ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {crumbs ? <Breadcrumb items={crumbs} /> : null}
          {status}
        </div>
      ) : null}
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h1 id={id} className={cn("mt-6 text-h1 text-balance text-foreground", split ? "lg:text-[clamp(3.25rem,4.6vw,4.25rem)]" : "max-w-[75rem]")}>
        <TwoPart text={title} breakLine balance={tall} payoffClassName="text-stone" />
      </h1>
      <p className="mt-6 max-w-[34rem] text-body text-pretty text-foreground/75 sm:text-lede">{lede}</p>
      {actions ? <div className="mt-9 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">{actions}</div> : null}
      {note ? <p className="mt-5 text-small text-foreground/70">{note}</p> : null}
    </>
  );

  if (layout === "photo" && photo) {
    return (
      <section data-tone="dark" aria-labelledby={id} className="relative isolate overflow-hidden">
        {/* Phones: the photo stands above the copy. From lg it covers the hero. */}
        <div className="absolute inset-x-0 top-0 -z-10 h-[30rem] lg:h-full">
          <Photo image={photo} sizes="100vw" priority className="size-full" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_2%,color-mix(in_oklab,var(--color-ink)_58%,transparent)_30%,transparent_62%)]" />
          <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(to_right,color-mix(in_oklab,var(--color-ink)_80%,transparent),color-mix(in_oklab,var(--color-ink)_46%,transparent)_38%,transparent_64%)] lg:block" />
        </div>
        <Container className="flex min-h-[min(100svh,54rem)] [&_nav_ol]:text-foreground/85 flex-col items-start justify-end pt-72 pb-16 lg:pt-40 lg:pb-20">{copy}</Container>
      </section>
    );
  }

  return (
    // flow-root: the visual's negative bottom margin must not collapse through the section.
    <section data-tone="dark" aria-labelledby={id} className={cn("relative isolate z-10 flow-root", rise ? "overflow-x-clip" : "overflow-hidden")}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className={cn(
            "absolute inset-x-0 top-[22rem] h-[44rem]",
            split ? "lg:top-0 lg:h-full" : rise ? "lg:top-32 lg:h-[56rem]" : "lg:top-[14%] lg:h-[120%]",
          )}
        >
          <AtmosphereBg image="hero-field-dark" priority fade={rise ? "both" : "top"} position="72% 50%" />
          <div className="absolute inset-y-0 left-0 hidden w-[68%] bg-[linear-gradient(to_right,var(--color-ink)_0%,color-mix(in_oklab,var(--color-ink)_86%,transparent)_50%,transparent)] lg:block" />
        </div>
      </div>

      {split ? (
        <Container className="grid grid-cols-1 gap-14 pt-32 sm:pt-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-16 lg:pt-[8.5rem]">
          <div className="flex flex-col items-start lg:self-center lg:pb-20">{copy}</div>
          <div className="min-w-0 self-end">{children}</div>
        </Container>
      ) : (
        <Container className={cn("flex flex-col items-start pt-32 sm:pt-36 lg:pt-[9.5rem]", rise ? "pb-14 lg:pb-16" : "pb-24 sm:pb-32 lg:pb-40", tall && "min-h-[42rem] lg:min-h-[min(92svh,50rem)] lg:justify-center lg:pt-[11rem] lg:pb-28")}>{copy}</Container>
      )}

      {rise ? (
        <Container className="relative max-w-wide -mb-overlap">
          <div className="motion-safe:animate-rise">{children}</div>
        </Container>
      ) : null}
    </section>
  );
}
