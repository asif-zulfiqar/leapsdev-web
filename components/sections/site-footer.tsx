import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SmartLink } from "@/components/ui/smart-link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { developers, footerDevelopers } from "@/content/chrome";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { serviceGroups } from "@/content/services";
import { footer, site, socials } from "@/content/site";
import { useCases } from "@/content/use-cases";
import { mailHref, telHref, waHref } from "@/lib/links";

const linkClass = "text-[0.875rem] leading-snug text-foreground/75 transition-colors duration-200 hover:text-foreground";
const iconClass =
  "grid size-9 place-items-center rounded-full border border-graphite text-muted-foreground transition-colors duration-200 hover:bg-carbon hover:text-foreground";

/**
 * Ink footer (DESIGN-BRIEF §7.15): the brand line and contact, the same columns as the nav, one meta
 * row, then the "LeapsDev." wordmark across the full width, cut off by the bottom of the page.
 */
export function SiteFooter() {
  return (
    <footer data-tone="dark" className="relative isolate overflow-hidden">
      <Container className="pt-20 sm:pt-28">
        <div className="flex flex-col gap-16 lg:gap-20">
          <div className="flex flex-col items-start gap-6 border-b border-graphite pb-12 sm:flex-row sm:items-end sm:justify-between lg:pb-16">
            <p className="max-w-[24ch] font-display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.08] font-medium tracking-[-0.035em] text-foreground">
              {footer.blurb}
            </p>
            <ul aria-label={footer.columns.contact} className="flex gap-2">
              <li>
                <SmartLink href={waHref(site.whatsapp.digits)} external aria-label={site.whatsapp.label} className={iconClass}>
                  <WhatsAppIcon className="size-4" />
                </SmartLink>
              </li>
              <li>
                <SmartLink href={mailHref(site.email)} aria-label={site.email} className={iconClass}>
                  <Mail className="size-4" strokeWidth={1.75} />
                </SmartLink>
              </li>
              <li>
                <SmartLink href={socials.linkedin} external aria-label="LinkedIn" className={iconClass}>
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[15px]" fill="currentColor">
                    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
                  </svg>
                </SmartLink>
              </li>
            </ul>
          </div>

          <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-10">
            <Column title={footer.columns.products}>
              {products.map((p) => (
                <li key={p.slug}>
                  <SmartLink href={`/products/${p.slug}`} className={linkClass}>
                    {p.name}
                  </SmartLink>
                </li>
              ))}
            </Column>

            <Column title={footerDevelopers.title}>
              {developers.links.map((l) => (
                <li key={l.label}>
                  <SmartLink href={l.href} className={linkClass}>
                    {l.label}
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

        <div className="mt-20 flex flex-col gap-3 pt-6 text-mock text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-col gap-1">
            <span>{footer.copyright}</span>
            {/* The site's one note on product screens (REDESIGN-V2 §4): sections carry no "sample" captions. */}
            <span>{footer.sampleNote}</span>
          </p>
          {/* One short contact line (every number is on /contact) */}
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <SmartLink href={mailHref(site.email)} className="hover:text-foreground">
              {site.email}
            </SmartLink>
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

      {/* The wordmark spans the container and is cropped by the page edge just above its baseline. */}
      <Container aria-hidden className="pointer-events-none mt-12 select-none sm:mt-16">
        <div className="footer-wordmark overflow-hidden">
          <p className="font-display leading-[0.8] font-semibold whitespace-nowrap text-linen">
            {site.name}
            <span className="text-cobalt">.</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <Eyebrow as="h2">{title}</Eyebrow>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  );
}
