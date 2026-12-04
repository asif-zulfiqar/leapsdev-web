import { IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import { Mail } from "lucide-react";
import type { ComponentType } from "react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { home } from "@/content/home";
import type { SocialIcon } from "@/content/types";
import { cn } from "@/lib/utils";

const { footer } = home;

const socialIcons: Record<SocialIcon, ComponentType<{ className?: string }>> = {
  whatsapp: WhatsAppIcon,
  email: (p) => <Mail strokeWidth={1.75} {...p} />,
  linkedin: (p) => <IconBrandLinkedin stroke={1.75} {...p} />,
  instagram: (p) => <IconBrandInstagram stroke={1.75} {...p} />,
  facebook: (p) => <IconBrandFacebook stroke={1.75} {...p} />,
  x: (p) => <IconBrandX stroke={1.75} {...p} />,
};

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SiteFooter() {
  return (
    <footer data-tone="dark" className="relative isolate overflow-hidden border-t border-white/10">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-glow [--glow-at:50%_120%]" />
      <Container className="pt-16 pb-10 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <Logo variant="light" imgClassName="h-8" />
            <p className="max-w-[34ch] text-small text-muted-foreground">{footer.blurb}</p>
            {footer.socials.length > 0 ? (
              <ul aria-label={footer.socialsLabel} className="flex gap-2">
                {footer.socials.map((s) => {
                  const Glyph = socialIcons[s.icon];
                  return (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        aria-label={s.label}
                        {...(s.external ? external : {})}
                        className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/5 text-foreground/80 transition-colors hover:border-brand-300/50 hover:text-brand-300"
                      >
                        <Glyph className="size-[18px]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto] lg:gap-x-8"
          >
            {footer.columns.map((col, i) => (
              // The last column holds phone numbers and the email: full width on phones so they never break.
              <div key={col.title} className={i === footer.columns.length - 1 ? "col-span-2 sm:col-span-1" : undefined}>
                <h2 className="font-mono text-eyebrow font-medium text-link uppercase">{col.title}</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={`${col.title}-${l.label}`}>
                      <a
                        href={l.href}
                        {...(l.external ? external : {})}
                        className={cn(
                          "text-small text-muted-foreground transition-colors hover:text-foreground",
                          l.href.startsWith("#") ? "break-words" : "whitespace-nowrap",
                        )}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-mock text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          {footer.legal.length > 0 ? (
            <ul className="flex gap-5">
              {footer.legal.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
