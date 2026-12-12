import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { industries } from "@/content/industries";
import { cn } from "@/lib/utils";

const copy = home.industries;

/** Five photo cards (3 + 2 on desktop), dark overlay, name and one line; the photo eases in on hover. */
export function Industries() {
  if (industries.length === 0) return null;
  const titleId = `${copy.id}-title`;

  return (
    <section id={copy.id} data-tone="dark" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {industries.map((ind, i) => (
            <li key={ind.slug} className={cn(i < 3 ? "lg:col-span-2" : "lg:col-span-3", i === 4 && "sm:col-span-2 lg:col-span-3")}>
              <SmartLink
                href={`/industries/${ind.slug}`}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.25rem] sm:aspect-[4/3] lg:aspect-auto lg:h-[26rem]"
              >
                <Photo
                  image={ind.image}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="absolute inset-0 -z-20 size-full transition-transform duration-700 ease-out-quart group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-linear-to-t from-ink-950 via-ink-950/55 to-ink-950/5 transition-colors duration-500 group-hover:via-ink-950/40"
                />
                <span className="flex items-end justify-between gap-4 p-6 sm:p-7">
                  <span>
                    <span className="block font-display text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-foreground">{ind.name}</span>
                    <span className="mt-2 block max-w-[40ch] text-small text-foreground/75">{ind.line}</span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-foreground backdrop-blur-sm transition-colors group-hover:border-brand-300 group-hover:bg-brand-600 group-hover:text-ink-950">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
