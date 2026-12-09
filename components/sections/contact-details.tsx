import { SmartLink } from "@/components/ui/smart-link";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { mailHref, telHref, waHref } from "@/lib/links";
import { cn } from "@/lib/utils";

const { contact } = home;

/** Every way to reach the team, as a ruled definition list (reused on /contact). */
export function ContactDetails({ className }: { className?: string }) {
  const rows = [
    ...site.phones.map((p) => ({ label: p.label, value: p.display, href: telHref(p.e164), external: false })),
    { label: site.whatsapp.label, value: site.whatsapp.display, href: waHref(site.whatsapp.digits), external: true },
    { label: contact.emailLabel, value: site.email, href: mailHref(site.email), external: false },
  ];

  return (
    <div className={cn("flex flex-col gap-10", className)}>
      <section aria-label={contact.detailsTitle}>
        <h3 className="text-small font-medium text-muted-foreground">{contact.detailsTitle}</h3>
        <dl className="mt-3 border-b border-border">
          {rows.map((r) => (
            <div key={r.href} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 border-t border-border py-3">
              <dt className="text-small text-muted-foreground">{r.label}</dt>
              <dd className="min-w-0">
                <SmartLink href={r.href} external={r.external} className="text-small break-words text-foreground hover:text-link">
                  {r.value}
                </SmartLink>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-1">
        <section aria-label={contact.hoursLabel}>
          <h3 className="text-small font-medium text-muted-foreground">{contact.hoursLabel}</h3>
          <dl className="mt-3 flex flex-col gap-1.5 text-small">
            {site.hours.map((h) => (
              <div key={h.days} className="flex gap-3">
                <dt className="w-16 shrink-0 text-muted-foreground">{h.days}</dt>
                <dd className="whitespace-nowrap text-foreground tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-label={contact.officesLabel}>
          <h3 className="text-small font-medium text-muted-foreground">{contact.officesLabel}</h3>
          <ul className="mt-3 flex flex-col gap-1.5 text-small">
            {site.offices.map((o) => (
              <li key={o.city}>
                <span className="text-foreground">{o.city}</span>
                <span className="text-muted-foreground">, {o.region}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
