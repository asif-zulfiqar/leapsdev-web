import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const { stack } = home;
const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The stack as a ruled spec sheet, top of the pipeline to the bottom: layer, what we build there,
 * the technology. Numbered because the layers are a real sequence (audio flows through them in order).
 */
export function OurStack() {
  if (stack.layers.length === 0) return null;
  const titleId = `${stack.id}-title`;

  return (
    <Section id={stack.id} labelledBy={titleId}>
      <SectionHeading id={titleId} title={stack.title} lede={stack.lede} split />

      <Reveal className="mt-16 sm:mt-20">
        <div aria-hidden className="hidden grid-cols-12 gap-8 border-b border-border pb-3 text-label text-muted-foreground lg:grid">
          <span className="col-span-4">{stack.columns.layer}</span>
          <span className="col-span-5">{stack.columns.build}</span>
          <span className="col-span-3">{stack.columns.tech}</span>
        </div>
        <ol>
          {stack.layers.map((l, i) => (
            <li
              key={l.id}
              id={`layer-${l.id}`}
              className="grid grid-cols-1 gap-x-8 gap-y-3 border-b border-border py-7 lg:grid-cols-12 lg:items-baseline lg:py-8"
            >
              <h3 className="flex items-baseline gap-4 text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-foreground lg:col-span-4">
                <span className="font-mono text-label font-normal tracking-normal text-muted-foreground">{num(i)}</span>
                {l.name}
              </h3>
              <p className="max-w-[46ch] text-body text-muted-foreground lg:col-span-5">{l.body}</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:col-span-3 lg:flex-col" aria-label={`${l.name}: ${stack.columns.tech}`}>
                {l.tech.map((t) => (
                  <li key={t} className="font-mono text-label text-foreground/80">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
