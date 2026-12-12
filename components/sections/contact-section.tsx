import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { KeepHyphenated } from "@/components/ui/keep-hyphenated";
import { LeadForm } from "@/components/ui/lead-form";
import { SmartLink } from "@/components/ui/smart-link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { forms } from "@/content/forms";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { mailHref, telHref, waHref } from "@/lib/links";

const { contact } = home;

/** Light closing section: the claim and every way to reach the team on the left, the form in a white card. */
export function ContactSection() {
  const titleId = `${contact.id}-title`;
  const channels = [
    ...site.phones.map((p) => ({ label: p.label, value: p.display, href: telHref(p.e164), icon: "phone" as const })),
    { label: site.whatsapp.label, value: site.whatsapp.display, href: waHref(site.whatsapp.digits), icon: "whatsapp" as const },
    { label: contact.emailLabel, value: site.email, href: mailHref(site.email), icon: "email" as const },
  ];

  return (
    <section id={contact.id} data-tone="paper" aria-labelledby={titleId} className="cv-auto relative isolate">
      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2 id={titleId} className="mt-4 text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.03em] text-foreground">
            <KeepHyphenated text={contact.title} />
          </h2>
          {contact.lede ? <p className="mt-5 max-w-prose text-lede text-muted-foreground">{contact.lede}</p> : null}

          <h3 className="mt-12 font-mono text-eyebrow tracking-[0.14em] text-muted-foreground uppercase">{contact.detailsTitle}</h3>
          <ul className="mt-3 flex flex-col border-t border-border">
            {channels.map((c) => (
              <li key={c.href} className="border-b border-border">
                <SmartLink
                  href={c.href}
                  external={c.icon === "whatsapp"}
                  className="group flex items-center gap-4 py-3.5 transition-colors hover:text-link"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    {c.icon === "whatsapp" ? (
                      <WhatsAppIcon className="size-[18px]" />
                    ) : c.icon === "email" ? (
                      <Mail className="size-[18px]" strokeWidth={1.75} />
                    ) : (
                      <Phone className="size-[18px]" strokeWidth={1.75} />
                    )}
                  </span>
                  <span className="w-20 shrink-0 text-small text-muted-foreground">{c.label}</span>
                  <span className="min-w-0 text-[15px] font-medium [overflow-wrap:anywhere] sm:text-body text-foreground group-hover:text-link">{c.value}</span>
                </SmartLink>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 text-small font-semibold text-foreground">
                <Clock aria-hidden className="size-4 text-brand-700" strokeWidth={1.75} />
                {contact.hoursLabel}
              </h3>
              <dl className="mt-2 flex flex-col gap-1 text-small">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex gap-3">
                    <dt className="w-16 shrink-0 text-muted-foreground">{h.days}</dt>
                    <dd className="text-foreground tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-small font-semibold text-foreground">
                <MapPin aria-hidden className="size-4 text-brand-700" strokeWidth={1.75} />
                {contact.officesLabel}
              </h3>
              <ul className="mt-2 flex flex-col gap-1 text-small">
                {site.offices.map((o) => (
                  <li key={o.city}>
                    <span className="text-foreground">{o.city}</span>
                    <span className="text-muted-foreground">, {o.region}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-border bg-white p-6 shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--color-ink-950)_35%,transparent)] sm:p-9" data-tone="white">
          <LeadForm copy={forms.contact} />
        </div>
      </Container>
    </section>
  );
}
