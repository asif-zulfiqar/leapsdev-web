import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { SmartLink } from "@/components/ui/smart-link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { serviceGroups } from "@/content/services";
import { footer, site, socials } from "@/content/site";
import { useCases } from "@/content/use-cases";
import { mailHref, telHref, waHref } from "@/lib/links";

const linkClass = "text-small text-muted-foreground transition-colors hover:text-foreground";
const titleClass = "font-mono text-eyebrow font-medium text-link uppercase";

/** Mirrors the navbar: Products, Services (by group), Use cases, Industries, Company, plus one short contact line. */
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
              <li>
                <SmartLink
                  href={socials.linkedin}
                  external
                  aria-label="LinkedIn"
                  className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/5 text-foreground/80 transition-colors hover:border-brand-300/50 hover:text-brand-300"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[17px]" fill="currentColor">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
                  </svg>
                </SmartLink>
              </li>
            </ul>
          </div>

          <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
            <Column title={footer.columns.products}>
              {products.map((p) => (
                <li key={p.slug}>
                  <SmartLink href={`/products/${p.slug}`} className={`${linkClass} whitespace-nowrap`}>
                    {p.name}
                  </SmartLink>
                </li>
              ))}
            </Column>

            <Column title={footer.columns.services}>
              {serviceGroups.map((g) => (
                <li key={g.id}>
                  <SmartLink href={`/services#${g.id}`} className={linkClass}>
                    {g.name}
                  </SmartLink>
                </li>
              ))}
            </Column>

            <Column title={footer.columns.useCases}>
              {useCases.map((u) => (
                <li key={u.slug}>
                  <SmartLink href={`/use-cases/${u.slug}`} className={linkClass}>
                    {u.name}
                  </SmartLink>
                </li>
              ))}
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

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-mock text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          {/* One short contact line (every number is on /contact) */}
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <SmartLink href={mailHref(site.email)} className="hover:text-foreground">
              {site.email}
            </SmartLink>
            <span aria-hidden>·</span>
            <SmartLink href={telHref(site.phones[0]!.e164)} className="whitespace-nowrap hover:text-foreground">
              {site.phones[0]!.label} {site.phones[0]!.display}
            </SmartLink>
          </p>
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
