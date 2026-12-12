import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { SmartLink } from "@/components/ui/smart-link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { footer, site } from "@/content/site";
import { mailHref, telHref, waHref } from "@/lib/links";

const linkClass = "text-small text-muted-foreground transition-colors hover:text-foreground";
const titleClass = "font-mono text-eyebrow font-medium text-link uppercase";

/** Mirrors the navbar: Products · Services (by group) · Industries · Company, plus every contact detail. */
export function SiteFooter() {
  return (
    <footer data-tone="dark" className="relative isolate overflow-x-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:50%_75%]" />
      <Container className="pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,3.25fr)] lg:gap-12">
          <div className="flex flex-col items-start gap-5">
            <Logo imgClassName="h-8" />
            <p className="max-w-[34ch] text-small text-muted-foreground">{footer.blurb}</p>
            <ul aria-label={footer.columns.contact} className="flex gap-2">
              <li>
                <SmartLink
                  href={waHref(site.whatsapp.digits)}
                  external
                  aria-label={site.whatsapp.label}
                  className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/5 text-foreground/80 transition-colors hover:border-brand-300/50 hover:text-brand-300"
                >
                  <WhatsAppIcon className="size-[18px]" />
                </SmartLink>
              </li>
              <li>
                <SmartLink
                  href={mailHref(site.email)}
                  aria-label={site.email}
                  className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/5 text-foreground/80 transition-colors hover:border-brand-300/50 hover:text-brand-300"
                >
                  <Mail className="size-[18px]" strokeWidth={1.75} />
                </SmartLink>
              </li>
            </ul>
          </div>

          <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.35fr)] lg:gap-x-7">
            <Column title={footer.columns.products}>
              {products.map((p) => (
                <li key={p.slug}>
                  <SmartLink href={`/products/${p.slug}`} className={linkClass}>
                    {p.name}
                  </SmartLink>
                </li>
              ))}
            </Column>

            <Column title={footer.columns.services}>
              {serviceGroups.map((g) => {
                const first = servicesInGroup(g.id)[0];
                return first ? (
                  <li key={g.id}>
                    <SmartLink href={`/services/${first.slug}`} className={linkClass}>
                      {g.name}
                    </SmartLink>
                  </li>
                ) : null;
              })}
            </Column>

            <Column title={footer.columns.industries}>
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <SmartLink href={`/industries/${ind.slug}`} className={linkClass}>
                    {ind.name}
                  </SmartLink>
                </li>
              ))}
            </Column>

            <Column title={footer.columns.company}>
              {footer.companyLinks.map((l) => (
                <li key={l.label}>
                  <SmartLink href={l.href} className={linkClass}>
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </Column>

            {/* Every number, labelled: full width on phones so nothing breaks */}
            <div className="col-span-2 sm:col-span-1">
              <h2 className={titleClass}>{footer.columns.contact}</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {site.phones.map((p) => (
                  <li key={p.e164}>
                    <SmartLink href={telHref(p.e164)} className={`${linkClass} whitespace-nowrap`}>
                      {p.label} {p.display}
                    </SmartLink>
                  </li>
                ))}
                <li>
                  <SmartLink href={waHref(site.whatsapp.digits)} external className={`${linkClass} whitespace-nowrap`}>
                    {site.whatsapp.label} {site.whatsapp.display}
                  </SmartLink>
                </li>
                <li>
                  <SmartLink href={mailHref(site.email)} className={`${linkClass} whitespace-nowrap`}>
                    {site.email}
                  </SmartLink>
                </li>
              </ul>
              <ul className="mt-5 flex flex-col gap-1 text-mock text-muted-foreground">
                {site.hours.map((h) => (
                  <li key={h.days}>
                    {h.days} {h.time}
                  </li>
                ))}
                {site.offices.map((o) => (
                  <li key={o.city}>
                    {o.city}, {o.region}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-mock text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          {footer.legal.length > 0 ? (
            <ul className="flex gap-5">
              {footer.legal.map((l) => (
                <li key={l.href}>
                  <SmartLink href={l.href} className="hover:text-foreground">
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>

      {/* The giant wordmark across the bottom, cropped by the page edge */}
      <div aria-hidden className="pointer-events-none h-[15vw] overflow-hidden select-none">
        <p className="text-center font-display text-[21vw] leading-[0.8] font-bold tracking-[-0.055em] text-ink-800">
          {site.name}
        </p>
      </div>
    </footer>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className={titleClass}>{title}</h2>
      <ul className="mt-4 flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}
