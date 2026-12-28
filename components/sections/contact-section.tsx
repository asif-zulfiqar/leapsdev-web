import { AtmosphereBg } from "@/components/ui/atmosphere-bg";
import { Container } from "@/components/ui/container";
import { LeadForm } from "@/components/ui/lead-form";
import { SmartLink } from "@/components/ui/smart-link";
import { TwoPart } from "@/components/ui/two-part";
import { forms } from "@/content/forms";
import { contactPage as copy } from "@/content/pages";
import { site } from "@/content/site";
import { mailHref, telHref, waHref } from "@/lib/links";

const linkClass = "text-foreground underline decoration-current/25 underline-offset-[5px] transition-colors hover:decoration-current";

/**
 * /contact (REDESIGN-V2): one screen on the paper aura. Left: the headline, what happens after you send, and the
 * email. Right: the form in a white card. Under both, the other ways in as one hairline row.
 * On phones the form comes straight after the headline.
 */
export function ContactSection() {
  const { labels } = copy;
  return (
    <section data-tone="paper" aria-labelledby="page-title" className="relative isolate overflow-hidden">
      {/* Blurred: at this size the image is scaled up and its grain would turn blotchy */}
      <AtmosphereBg image="aura-paper" fade="none" priority className="[&_img]:scale-[1.02] [&_img]:blur-[4px]" />

      <Container className="pt-32 pb-24 sm:pt-36 lg:pt-[10.5rem] lg:pb-28">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-14">
          <div>
            <h1 id="page-title" className="text-h1 text-balance text-foreground lg:text-[clamp(3.25rem,4.6vw,4.25rem)]">
              <TwoPart text={copy.title} balance />
            </h1>
            <p className="mt-6 max-w-[30rem] text-body text-foreground/75 sm:text-lede">{copy.lede}</p>
          </div>

          <div data-tone="paper" className="rounded-large border border-border bg-white p-6 sm:p-9 lg:row-span-2 lg:self-start">
            {/* The one place signal is an outline: the focus ring of these fields (accessibility). */}
            <div className="[--field-focus:color-mix(in_oklab,var(--color-signal)_5%,var(--color-white))] [--ring:var(--color-signal)]">
              <h2 className="mb-2 text-h3 text-foreground">{copy.formTitle}</h2>
              <LeadForm copy={forms.contact} />
            </div>
          </div>

          <div>
            <h2 className="text-h3 text-foreground">{copy.next.title}</h2>
            <ol className="mt-5 max-w-[30rem]">
              {copy.next.steps.map((s, i) => (
                <li key={s.title} className="flex gap-6 border-t border-ink/15 py-4">
                  <span aria-hidden className="w-4 shrink-0 font-display text-body font-medium text-foreground/70 tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-sans text-body font-medium text-foreground">{s.title}</h3>
                    <p className="mt-0.5 text-[0.9375rem] leading-normal text-foreground/70">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-small text-foreground/70">{labels.email}</p>
            <SmartLink href={mailHref(site.email)} className={`mt-1 inline-block font-display text-h3 ${linkClass}`}>
              {site.email}
            </SmartLink>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-ink/15 pt-8 text-[0.9375rem] leading-relaxed sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          <Detail label={labels.phone}>
            {site.phones.map((p) => (
              <span key={p.e164} className="block">
                {p.label}{" "}
                <SmartLink href={telHref(p.e164)} className={linkClass}>
                  {p.display}
                </SmartLink>
              </span>
            ))}
          </Detail>
          <Detail label={labels.whatsapp}>
            <SmartLink href={waHref(site.whatsapp.digits)} external className={linkClass}>
              {site.whatsapp.display}
            </SmartLink>
          </Detail>
          <Detail label={labels.hours}>
            {site.hours.map((h) => (
              <span key={h.days} className="block tabular-nums">
                {h.days}, {h.time}
              </span>
            ))}
          </Detail>
          <Detail label={labels.offices}>
            {site.offices.map((o) => (
              <span key={o.city} className="block">
                {o.city}, {o.region}
              </span>
            ))}
          </Detail>
        </dl>
      </Container>
    </section>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-small text-foreground/70">{label}</dt>
      <dd className="mt-2 text-foreground">{children}</dd>
    </div>
  );
}
