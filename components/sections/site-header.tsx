"use client";

import { useLenis } from "lenis/react";
import { ArrowRight, Menu } from "lucide-react";
import { useEffect, useState } from "react";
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
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { industries } from "@/content/industries";
import { products, productsCopy } from "@/content/products";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { nav } from "@/content/site";
import { useCases } from "@/content/use-cases";
import { cn } from "@/lib/utils";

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
        className="pointer-events-auto mx-auto flex h-14 max-w-5xl items-center gap-6 rounded-full border border-white/10 bg-ink-950/80 pr-2 pl-5 shadow-[0_8px_32px_-12px_color-mix(in_oklab,var(--color-ink-950)_70%,transparent)] backdrop-blur-xl transition-[background-color,border-color] duration-300 data-[scrolled=true]:border-white/15 data-[scrolled=true]:bg-ink-950/90 lg:h-16 lg:pl-6"
      >
        <Logo priority imgClassName="h-6 lg:h-7" />
        <DesktopNav />

        <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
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
const panelClass = "rounded-card! border border-border bg-popover! p-2 shadow-frame! ring-0! backdrop-blur-xl";

function DesktopNav() {
  return (
    <NavigationMenu viewport={false} aria-label={nav.label} className="hidden lg:flex">
      <NavigationMenuList className="gap-0.5">
        {/* Products: each with its status badge */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.products.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-[30rem] md:w-[30rem]")}>
            <ul className="flex flex-col gap-1">
              {products.map((p) => (
                <li key={p.slug}>
                  <NavigationMenuLink asChild className="items-start gap-3.5 rounded-control p-3.5 hover:bg-muted">
                    <SmartLink href={`/products/${p.slug}`}>
                      <span className="grid size-10 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                        <Icon name={p.icon} className="size-5" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-small font-semibold text-foreground">{p.name}</span>
                          <StatusBadge status={productsCopy.statusLabel[p.status]} />
                        </span>
                        <span className="text-mock text-muted-foreground">{p.line}</span>
                      </span>
                    </SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Services: the groups with their services (mega menu) */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.services.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "max-h-[calc(100dvh-6rem)] w-[56rem] overflow-y-auto md:w-[56rem]")}>
            <div className="grid grid-cols-3 gap-x-1">
              {serviceGroups.map((g) => (
                <div key={g.id} className="flex flex-col gap-2 rounded-control px-3.5 py-3">
                  <span className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                      <Icon name={g.icon} className="size-4" />
                    </span>
                    <span className="text-small leading-snug font-semibold text-foreground">{g.name}</span>
                  </span>
                  <ul className="flex flex-col pl-[2.625rem]">
                    {servicesInGroup(g.id).map((s) => (
                      <li key={s.slug}>
                        <NavigationMenuLink
                          asChild
                          className="-mx-2 rounded-md px-2 py-1 text-mock text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          <SmartLink href={`/services/${s.slug}`}>{s.name}</SmartLink>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-1 flex justify-end rounded-control bg-foreground/5 px-3.5 py-3">
              <NavigationMenuLink asChild className="p-0 text-mock font-semibold text-link hover:bg-transparent hover:underline">
                <SmartLink href={nav.services.all.href}>
                  {nav.services.all.label}
                  <ArrowRight className="size-3.5" />
                </SmartLink>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Use cases: two columns, each with its one line */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.useCases.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-[40rem] md:w-[40rem]")}>
            <ul className="grid grid-cols-2 gap-1">
              {useCases.map((u) => (
                <li key={u.slug}>
                  <NavigationMenuLink asChild className="items-start gap-3 rounded-control p-3 hover:bg-muted">
                    <SmartLink href={`/use-cases/${u.slug}`}>
                      <span className="grid size-8 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                        <Icon name={u.icon} className="size-4" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="text-small font-semibold text-foreground">{u.name}</span>
                        <span className="text-mock text-muted-foreground">{u.line}</span>
                      </span>
                    </SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
            <div className="mt-1 flex justify-end rounded-control bg-foreground/5 px-3.5 py-3">
              <NavigationMenuLink asChild className="p-0 text-mock font-semibold text-link hover:bg-transparent hover:underline">
                <SmartLink href={nav.useCases.all.href}>
                  {nav.useCases.all.label}
                  <ArrowRight className="size-3.5" />
                </SmartLink>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.industries.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-[32rem] md:w-[32rem]")}>
            <ul className="grid grid-cols-2 gap-0.5">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <NavigationMenuLink asChild className="gap-3 rounded-control px-3 py-2.5 text-small font-medium text-foreground hover:bg-muted">
                    <SmartLink href={`/industries/${ind.slug}`}>
                      <Icon name={ind.icon} className="size-4 text-brand-300" />
                      {ind.name}
                    </SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.company.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-52 md:w-52")}>
            <ul className="flex flex-col gap-0.5">
              {nav.company.links.map((link) => (
                <li key={link.href}>
                  <NavigationMenuLink asChild className="rounded-control px-3.5 py-2.5 text-small font-medium text-foreground hover:bg-muted">
                    <SmartLink href={link.href}>{link.label}</SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/* ------------------------------------------------------------------------- */

function MobileNav() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  // Any link closes the sheet. In-page hashes wait for it to close (its scroll lock would swallow the jump).
  const onNavigate = (e: React.MouseEvent<HTMLElement>) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    const href = a.getAttribute("href") ?? "";
    setOpen(false);
    if (!href.startsWith("#")) return;
    e.preventDefault();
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
          <Logo imgClassName="h-7" />
        </SheetHeader>

        <nav aria-label={nav.label} className="flex-1 overflow-y-auto px-5 py-6">
          <p className="font-mono text-eyebrow text-muted-foreground uppercase">{nav.products.label}</p>
          <ul className="mt-3 flex flex-col gap-0.5">
            {products.map((p) => (
              <li key={p.slug}>
                <SmartLink href={`/products/${p.slug}`} className="-mx-2 flex items-center gap-3 rounded-control p-2 hover:bg-muted">
                  <span className="grid size-8 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                    <Icon name={p.icon} className="size-4" />
                  </span>
                  <span className="text-small font-medium">{p.name}</span>
                  <StatusBadge status={productsCopy.statusLabel[p.status]} className="ml-auto" />
                </SmartLink>
              </li>
            ))}
          </ul>

          <p className="mt-7 font-mono text-eyebrow text-muted-foreground uppercase">{nav.services.label}</p>
          <ul className="mt-3 flex flex-col gap-4">
            {serviceGroups.map((g) => (
              <li key={g.id}>
                <span className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-control bg-brand-600/15 text-brand-300">
                    <Icon name={g.icon} className="size-4" />
                  </span>
                  <span className="text-small font-semibold">{g.name}</span>
                </span>
                <ul className="mt-1 flex flex-col pl-11">
                  {servicesInGroup(g.id).map((s) => (
                    <li key={s.slug}>
                      <SmartLink
                        href={`/services/${s.slug}`}
                        className="-mx-2 flex rounded-control px-2 py-1.5 text-small text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        {s.name}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <p className="mt-7 font-mono text-eyebrow text-muted-foreground uppercase">{nav.useCases.label}</p>
          <ul className="mt-3 flex flex-col gap-0.5">
            {useCases.map((u) => (
              <li key={u.slug}>
                <SmartLink
                  href={`/use-cases/${u.slug}`}
                  className="-mx-2 flex items-center gap-3 rounded-control p-2 text-small font-medium hover:bg-muted"
                >
                  <Icon name={u.icon} className="size-4 text-brand-300" />
                  {u.name}
                </SmartLink>
              </li>
            ))}
            <li>
              <SmartLink
                href={nav.useCases.all.href}
                className="-mx-2 flex items-center gap-3 rounded-control p-2 text-small font-medium text-link hover:bg-muted"
              >
                <ArrowRight aria-hidden className="size-4" />
                {nav.useCases.all.label}
              </SmartLink>
            </li>
          </ul>

          <p className="mt-7 font-mono text-eyebrow text-muted-foreground uppercase">{nav.industries.label}</p>
          <ul className="mt-3 flex flex-col gap-0.5">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <SmartLink
                  href={`/industries/${ind.slug}`}
                  className="-mx-2 flex items-center gap-3 rounded-control p-2 text-small font-medium hover:bg-muted"
                >
                  <Icon name={ind.icon} className="size-4 text-brand-300" />
                  {ind.name}
                </SmartLink>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-col border-t border-border pt-4">
            {nav.company.links.map((link) => (
              <li key={link.href}>
                <SmartLink href={link.href} className="-mx-2 flex rounded-control px-2 py-3 font-display text-h3 hover:bg-muted">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <SheetFooter className="border-t border-border px-5 py-5">
          <CtaLink cta={nav.cta} size="lg" className="w-full" />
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
