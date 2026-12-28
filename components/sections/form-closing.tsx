import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { LeadForm } from "@/components/ui/lead-form";
import { TwoPart } from "@/components/ui/two-part";
import type { FormCopy } from "@/content/types";

/**
 * A page's last section when it ends on a form (early access, waitlist): the light field again, the claim on
 * its dark side and the form in one white card over the streaks. `id` is the target of the hero's button.
 */
export function FormClosing({
  id,
  title,
  lede,
  actions,
  form,
  product,
  formTitle,
  formBody,
}: {
  id: string;
  title: string;
  lede: string;
  actions?: React.ReactNode;
  form: FormCopy;
  product: string;
  formTitle?: string;
  formBody?: string;
}) {
  const titleId = `${id}-title`;
  return (
    <section id={id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-hidden">
      <AtmosphereBg image="hero-field-dark" fade="none" position="72% 50%" className="max-lg:top-[45%]" />
      {/* A left scrim, as in the hero: keeps the copy on near-black from lg */}
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 hidden w-[62%] bg-[linear-gradient(to_right,var(--color-ink)_0%,color-mix(in_oklab,var(--color-ink)_60%,transparent)_55%,transparent)] lg:block" />
      <Container className="grid grid-cols-1 items-center gap-12 py-section lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="flex flex-col items-start">
          <h2 id={titleId} className="text-h1 text-balance text-foreground">
            <TwoPart text={title} payoffClassName="" />
          </h2>
          <p className="mt-6 max-w-[28rem] text-lede text-foreground">{lede}</p>
          {actions ? <div className="mt-9">{actions}</div> : null}
        </div>
        <div data-tone="paper" className="rounded-large bg-white p-6 sm:p-9">
          {formTitle ? <h3 className="text-h3 text-foreground">{formTitle}</h3> : null}
          {formBody ? <p className="mt-2 mb-6 text-small text-muted-foreground">{formBody}</p> : null}
          <LeadForm copy={form} product={product} />
        </div>
      </Container>
    </section>
  );
}
