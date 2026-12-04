import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";
import { ContactForm } from "@/components/ui/contact-form";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";
import { mailHref, telHref, waHref } from "@/lib/links";

const { contact, site } = home;

/** Glass form card + clearly labeled ways to reach the team, hours and offices. */
export function ContactSection() {
  const titleId = `${contact.id}-title`;
  const channels = [
    ...site.phones.map((p) => ({ label: p.label, value: p.display, href: telHref(p.e164), icon: "phone" as const })),
    { label: site.whatsapp.label, value: site.whatsapp.display, href: waHref(site.whatsapp.digits), icon: "whatsapp" as const },
    { label: contact.emailLabel, value: site.email, href: mailHref(site.email), icon: "email" as const },
  ];

  return (
    <section id={contact.id} data-tone="dark" aria-labelledby={titleId} className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:30%_20%]" />
      <Container className="py-section">
        <SectionHeading id={titleId} eyebrow={contact.eyebrow} title={contact.title} lede={contact.lede} />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-6">
          <div className="relative rounded-frame border border-white/10 bg-ink-800/50 p-5 shadow-[0_40px_120px_-40px_color-mix(in_oklab,var(--color-brand-600)_45%,transparent)] backdrop-blur-md sm:p-8">
            <ContactForm />
            <BorderBeam size={220} duration={12} borderWidth={1.5} />
          </div>

          <div className="flex flex-col gap-5">
            <InfoCard title={contact.channelsTitle}>
              <ul className="flex flex-col gap-1">
                {channels.map((c) => (
                  <li key={c.href}>
                    <a
                      href={c.href}
                      {...(c.icon === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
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
                    </a>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <InfoCard title={contact.hoursTitle} icon={<Clock className="size-4" strokeWidth={1.75} />}>
                <dl className="flex flex-col gap-2 text-small">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{h.days}</dt>
                      <dd className="text-right text-foreground tabular-nums">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </InfoCard>
              <InfoCard title={contact.officesTitle} icon={<MapPin className="size-4" strokeWidth={1.75} />}>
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
