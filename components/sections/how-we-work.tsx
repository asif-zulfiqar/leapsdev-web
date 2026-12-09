import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

const how = home.how;
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Four steps in four ruled columns (numbered: it is a real sequence), with the start-time note below. */
export function HowWeWork() {
  if (how.steps.length === 0) return null;
  const titleId = `${how.id}-title`;

  return (
    <Section id={how.id} labelledBy={titleId}>
      <SectionHeading id={titleId} title={how.title} lede={how.lede} />

      <Reveal>
        <ol className="mt-14 grid grid-cols-1 gap-x-8 sm:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {how.steps.map((s, i) => (
            <li key={s.title} className="border-t border-border-strong pt-6 pb-10 first:border-brand-300 lg:pb-0">
              <span className="font-mono text-label text-muted-foreground">{num(i)}</span>
              <h3 className="mt-6 text-h3 text-foreground">{s.title}</h3>
              <p className="mt-3 max-w-[34ch] text-small text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 border-t border-border pt-6 text-small text-muted-foreground lg:mt-16">{how.note}</p>
      </Reveal>
    </Section>
  );
}
