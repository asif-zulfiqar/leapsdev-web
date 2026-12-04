"use client";

import { useLenis } from "lenis/react";
import { ArrowRight, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { home } from "@/content/home";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { waHref } from "@/lib/links";
import { cn } from "@/lib/utils";

const { nav, products, site, hero } = home;
const whatsappUrl = waHref(site.whatsapp.digits);

export function SiteHeader() {
  const scrolled = useScrolled(8);

  return (
    // Floating glass pill (BRIEF §3). data-tone="dark" flips every token inside; bg-transparent
    // stops the tone from painting a full-width bar, the pill paints itself.
    <header data-tone="dark" className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-transparent px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#main"
        data-native-anchor
        className="pointer-events-auto sr-only rounded-control bg-primary px-4 py-2 text-small font-semibold text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        {nav.skip}
      </a>

      <div
        data-scrolled={scrolled}
        className="pointer-events-auto mx-auto flex h-14 max-w-5xl items-center gap-6 rounded-full border border-white/10 bg-ink-950/45 pr-2 pl-5 shadow-[0_8px_32px_-12px_color-mix(in_oklab,var(--color-ink-950)_70%,transparent)] backdrop-blur-xl transition-[background-color,border-color] duration-300 data-[scrolled=true]:border-white/15 data-[scrolled=true]:bg-ink-950/75 lg:h-16 lg:pl-6"
      >
        <Logo variant="light" priority imgClassName="h-6 lg:h-7" />
        <DesktopNav />

        <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
          <Button asChild variant="ghost" size="icon" className="rounded-full text-foreground">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={nav.whatsappLabel}>
              <WhatsAppIcon className="size-5" />
            </a>
          </Button>
          <CtaLink cta={nav.cta} className="hidden rounded-full sm:inline-flex" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------------- */

const navLinkClass = cn(
  navigationMenuTriggerStyle(),
  "h-10 rounded-full bg-transparent px-3.5 text-small font-medium text-foreground/80 hover:bg-muted hover:text-foreground data-[state=open]:bg-muted data-[state=open]:text-foreground",
);

function DesktopNav() {
  return (
    <NavigationMenu viewport={false} aria-label={nav.label} className="hidden lg:flex">
      <NavigationMenuList className="gap-0.5">
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.productsLabel}</NavigationMenuTrigger>
          <NavigationMenuContent className="w-[40rem] rounded-card! border border-border bg-popover! p-2 shadow-frame! ring-0! backdrop-blur-xl md:w-[40rem]">
            <ul className="grid grid-cols-2 gap-1">
              {products.items.map((p) => (
                <li key={p.id}>
                  <NavigationMenuLink asChild>
                    <a
                      href={`#product-${p.id}`}
                      className="flex h-full items-start gap-3.5 rounded-control p-3.5 hover:bg-muted"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                        <Icon name={p.icon} className="size-5" />
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="text-small font-semibold text-foreground">{p.name}</span>
                        <span className="text-mock text-muted-foreground">{p.value}</span>
                      </span>
                    </a>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
            <div className="mt-1 flex items-center justify-between gap-4 rounded-control bg-foreground/5 px-3.5 py-3">
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                {hero.proof.label} {hero.proof.tools.join(" · ")}
              </p>
              <NavigationMenuLink asChild>
                <a
                  href={nav.productsAll.href}
                  className="shrink-0 p-0 text-mock font-semibold text-link hover:bg-transparent hover:underline"
                >
                  {nav.productsAll.label}
                  <ArrowRight className="size-3.5" />
                </a>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {nav.links.map((link) => (
          <NavigationMenuItem key={link.href}>
            <NavigationMenuLink asChild className={navLinkClass}>
              <a href={link.href}>{link.label}</a>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/* ------------------------------------------------------------------------- */

function MobileNav() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  // Close first, then jump: the sheet's scroll lock would otherwise swallow the hash jump.
  const onNavigate = (e: React.MouseEvent<HTMLElement>) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (!href?.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(href.slice(1));
      if (lenis) lenis.scrollTo(target ?? 0);
      else target?.scrollIntoView(); // reduced motion: instant (scroll-padding-top keeps the offset)
      history.pushState(null, "", href);
    }, 320);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label={nav.menuLabel}>
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent data-tone="dark" side="right" className="gap-0 border-white/10 p-0" onClick={onNavigate}>
        <SheetHeader className="h-16 justify-center border-b border-border px-5 py-0">
          <SheetTitle className="sr-only">{nav.menuTitle}</SheetTitle>
          <Logo variant="light" imgClassName="h-7" />
        </SheetHeader>

        <nav aria-label={nav.label} className="flex-1 overflow-y-auto px-5 py-6">
          <p className="font-mono text-eyebrow text-muted-foreground uppercase">{nav.productsLabel}</p>
          <ul className="mt-3 flex flex-col gap-1">
            {products.items.map((p) => (
              <li key={p.id}>
                <a href={`#product-${p.id}`} className="-mx-2 flex items-center gap-3 rounded-control p-2 hover:bg-muted">
                  <span className="grid size-9 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                    <Icon name={p.icon} className="size-[18px]" />
                  </span>
                  <span className="text-body font-medium">{p.name}</span>
                </a>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-col border-t border-border pt-4">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="-mx-2 flex rounded-control px-2 py-3 font-display text-h3 hover:bg-muted"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <SheetFooter className="border-t border-border px-5 py-5">
          <CtaLink cta={nav.cta} size="lg" className="w-full" />
          <Button asChild variant="secondary" size="lg" className="w-full">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-[18px]" />
              {nav.whatsappCta}
            </a>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}
