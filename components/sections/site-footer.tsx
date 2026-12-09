import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { SmartLink } from "@/components/ui/smart-link";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { footer, site } from "@/content/site";
import { mailHref, telHref, waHref } from "@/lib/links";

const linkClass = "text-small text-muted-foreground transition-colors hover:text-foreground";

/** Mirrors the navbar: Products · Services (by group) · Industries · Company, plus every contact detail. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start gap-5 lg:col-span-3">
            <Logo imgClassName="h-6" />
            <p className="max-w-[30ch] text-small text-muted-foreground">{footer.blurb}</p>
          </div>

          <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-9">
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
          </nav>
        </div>

        {/* Contact: every number, labelled */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <h2 className="text-small font-medium text-foreground">{footer.columns.contact}</h2>
          </div>
          <ul className="flex flex-col gap-2.5 lg:col-span-3">
            {site.phones.map((p) => (
              <li key={p.e164}>
                <SmartLink href={telHref(p.e164)} className={linkClass}>
                  <span className="text-foreground">{p.label}</span> {p.display}
                </SmartLink>
              </li>
            ))}
            <li>
              <SmartLink href={waHref(site.whatsapp.digits)} external className={linkClass}>
                <span className="text-foreground">{site.whatsapp.label}</span> {site.whatsapp.display}
              </SmartLink>
            </li>
            <li>
              <SmartLink href={mailHref(site.email)} className={linkClass}>
                {site.email}
              </SmartLink>
            </li>
          </ul>
          <div className="lg:col-span-3">
            <h3 className="text-small text-foreground">{footer.hoursLabel}</h3>
            <ul className="mt-2.5 flex flex-col gap-1.5 text-small text-muted-foreground">
              {site.hours.map((h) => (
                <li key={h.days}>
                  {h.days} <span className="tabular-nums">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="text-small text-foreground">{footer.officesLabel}</h3>
            <ul className="mt-2.5 flex flex-col gap-1.5 text-small text-muted-foreground">
              {site.offices.map((o) => (
                <li key={o.city}>
                  {o.city}, {o.region}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-label text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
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
    </footer>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-small font-medium text-foreground">{title}</h2>
      <ul className="mt-4 flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}
