import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Orb } from "@/components/mockups/voice-orb";
import { BorderBeam } from "@/components/ui/border-beam";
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

/**
 * The closing call to action and the contact form in one section: the voice orb's glow behind a
 * big centred headline, then the glass form card and clearly labeled ways to reach the team.
 */
export function ContactSection() {
  const titleId = `${contact.id}-title`;
  const channels = [
    ...site.phones.map((p) => ({ label: p.label, value: p.display, href: telHref(p.e164), icon: "phone" as const })),
    { label: site.whatsapp.label, value: site.whatsapp.display, href: waHref(site.whatsapp.digits), icon: "whatsapp" as const },
    { label: contact.emailLabel, value: site.email, href: mailHref(site.email), icon: "email" as const },
  ];

  return (
    <section id={contact.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-x-clip">
      {/* Big soft glow the headline sits on; the wrapper fades it out before the section edges. */}
      <div aria-hidden className="glow-fade pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[16rem] left-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-brand-600)_34%,transparent),transparent)] blur-3xl" />
      </div>
      <Container className="py-section">
        <header className="flex flex-col items-center text-center">
          <div aria-hidden className="grid h-36 place-items-center [--orb:4.25rem] sm:h-44 sm:[--orb:5.5rem]">
            <Orb speaking="agent" />
          </div>
          <Eyebrow className="mt-4">{contact.eyebrow}</Eyebrow>
          <h2 id={titleId} className="mt-4 max-w-4xl text-h2 text-balance text-foreground sm:text-[clamp(2.5rem,4.6vw,3.75rem)]">
            <KeepHyphenated text={contact.title} />
          </h2>
          {contact.lede ? <p className="mt-5 max-w-prose text-lede text-muted-foreground">{contact.lede}</p> : null}
        </header>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-6">
          <div className="relative rounded-frame border border-white/10 bg-ink-800/50 p-5 shadow-[0_40px_120px_-40px_color-mix(in_oklab,var(--color-brand-600)_45%,transparent)] backdrop-blur-md sm:p-8">
            <LeadForm copy={forms.contact} />
            <BorderBeam size={220} duration={12} borderWidth={1.5} />
          </div>

          <div className="flex flex-col gap-5">
            <InfoCard title={contact.detailsTitle}>
              <ul className="flex flex-col gap-1">
                {channels.map((c) => (
                  <li key={c.href}>
                    <SmartLink
                      href={c.href}
                      external={c.icon === "whatsapp"}
                      className="-mx-2 flex items-center gap-3 rounded-control p-2 transition-colors hover:bg-white/5"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                        {c.icon === "whatsapp" ? (
                          <WhatsAppIcon className="size-[18px]" />
                        ) : c.icon === "email" ? (
                          <Mail className="size-[18px]" strokeWidth={1.75} />
                        ) : (
                          <Phone className="size-[18px]" strokeWidth={1.75} />
                        )}
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{c.label}</span>
                        <span className="truncate text-small font-medium text-foreground">{c.value}</span>
                      </span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <InfoCard title={contact.hoursLabel} icon={<Clock className="size-4" strokeWidth={1.75} />}>
                <dl className="flex flex-col gap-2 text-small">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{h.days}</dt>
                      <dd className="text-right text-foreground tabular-nums">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </InfoCard>
              <InfoCard title={contact.officesLabel} icon={<MapPin className="size-4" strokeWidth={1.75} />}>
                <ul className="flex flex-col gap-2 text-small">
                  {site.offices.map((o) => (
                    <li key={o.city}>
                      <span className="font-medium text-foreground">{o.city}</span>
                      <span className="text-muted-foreground">, {o.region}</span>
                    </li>
                  ))}
                </ul>
              </InfoCard>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function InfoCard({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-card border border-white/10 bg-ink-800/40 p-5 backdrop-blur-sm sm:p-6">
      <h3 className="flex items-center gap-2 font-mono text-eyebrow font-medium text-link uppercase">
        {icon}
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}
