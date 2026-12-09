"use client";

import { useLenis } from "lenis/react";
import { ArrowRight, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/ui/cta-link";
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
import { ProductStatus } from "@/components/ui/product-status";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SmartLink } from "@/components/ui/smart-link";
import { industries } from "@/content/industries";
import { products } from "@/content/products";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { nav } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Full-width bar with a hairline bottom edge (no floating pill). Products and Services open
 * full-width mega-menus anchored to the bar; Industries and Company are small dropdowns.
 */
export function SiteHeader() {
  const scrolled = useScrolled(8);

  return (
    <header
      data-scrolled={scrolled}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-ink-950/0 transition-[background-color,border-color] duration-300 data-[scrolled=true]:border-border data-[scrolled=true]:bg-ink-950/85 data-[scrolled=true]:backdrop-blur-md"
    >
      <a
        href="#main"
        data-native-anchor
        className="sr-only rounded-control bg-primary px-4 py-2 text-small font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        {nav.skip}
      </a>

      <div className="relative mx-auto flex h-16 max-w-page items-center gap-8 px-5 md:px-8">
        <Logo priority imgClassName="h-6" />
        <DesktopNav />
        <div className="ml-auto flex items-center gap-2">
          <CtaLink cta={nav.cta} size="sm" className="hidden sm:inline-flex" />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------------- */

const triggerClass = cn(
  navigationMenuTriggerStyle(),
  "h-9 rounded-control bg-transparent px-3 text-small font-medium text-foreground/75 hover:bg-white/[0.05] hover:text-foreground data-[state=open]:bg-white/[0.05] data-[state=open]:text-foreground",
);
/* Panels: matte ink-900, one hairline, 12px radius; no glow, no ring. */
const panelClass = "rounded-frame! border border-border-strong bg-ink-900! p-0 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]! ring-0!";
/* Full-width panels: fixed under the bar and aligned to the page container's content edges
   (Radix wraps the list in a position:relative box, so absolute panels would be as narrow as the nav). */
const widePanel = "md:fixed md:top-[4.25rem]! md:mt-0! md:inset-x-[max(2rem,calc((100vw-76rem)/2+2rem))] md:w-auto";

function DesktopNav() {
  const [lead, ...next] = products;

  return (
    <NavigationMenu viewport={false} aria-label={nav.label} className="static hidden max-w-none justify-start lg:flex">
      <NavigationMenuList className="flex-none justify-start gap-0.5">
        {/* Products */}
        <NavigationMenuItem className="static">
          <NavigationMenuTrigger className={triggerClass}>{nav.products.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, widePanel)}>
            <div className="grid grid-cols-12">
              {lead ? (
                <div className="col-span-5 flex flex-col border-r border-border p-7">
                  <p className="text-label text-muted-foreground">{nav.products.featuredLabel}</p>
                  <NavigationMenuLink asChild className="group/lead mt-4 flex-col items-start gap-0 rounded-control p-0 hover:bg-transparent">
                    <SmartLink href={`/products/${lead.slug}`}>
                      <ProductStatus status={lead.status} />
                      <span className="mt-2 block font-display text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-foreground group-hover/lead:text-link">
                        {lead.name}
                      </span>
                      <span className="mt-2 block max-w-[30ch] text-small text-muted-foreground">{lead.line}</span>
                    </SmartLink>
                  </NavigationMenuLink>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                    {lead.ctas.map((cta) => (
                      <NavigationMenuLink asChild key={cta.label} className="inline-flex items-center gap-1.5 p-0 text-small text-foreground hover:bg-transparent hover:text-link">
                        <SmartLink
                          href={cta.href}
                          external={cta.external}>
                          {cta.label}
                          <ArrowRight aria-hidden className="size-3.5" />
                        </SmartLink>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="col-span-7 p-7">
                <p className="text-label text-muted-foreground">{nav.products.moreLabel}</p>
                <ul className="mt-4 grid grid-cols-2 gap-1">
                  {next.map((p) => (
                    <li key={p.slug}>
                      <NavigationMenuLink asChild className="flex flex-col items-start gap-1 rounded-control p-3 hover:bg-white/[0.05]">
                        <SmartLink href={`/products/${p.slug}`}>
                          <span className="text-small font-medium text-foreground">{p.name}</span>
                          <span className="text-label text-muted-foreground">{p.line}</span>
                        </SmartLink>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Services: six columns, like a directory */}
        <NavigationMenuItem className="static">
          <NavigationMenuTrigger className={triggerClass}>{nav.services.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, widePanel)}>
            <div className="grid grid-cols-6">
              {serviceGroups.map((g) => (
                <div key={g.id} className="border-r border-border p-5 last:border-r-0">
                  <p className="text-small font-semibold text-foreground">{g.name}</p>
                  <ul className="mt-3 flex flex-col">
                    {servicesInGroup(g.id).map((s) => (
                      <li key={s.slug}>
                        <NavigationMenuLink asChild className="-mx-2 rounded-control px-2 py-1.5 text-label text-muted-foreground hover:bg-white/[0.05] hover:text-foreground">
                          <SmartLink
                            href={`/services/${s.slug}`}>
                            {s.name}
                          </SmartLink>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="flex justify-end border-t border-border px-5 py-3.5">
              <NavigationMenuLink asChild className="inline-flex items-center gap-1.5 p-0 text-small text-foreground hover:bg-transparent hover:text-link">
                <SmartLink
                  href={nav.services.all.href}>
                  {nav.services.all.label}
                  <ArrowRight aria-hidden className="size-3.5" />
                </SmartLink>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Industries */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerClass}>{nav.industries.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-80 md:w-80")}>
            <ul className="flex flex-col p-2">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <NavigationMenuLink asChild className="rounded-control px-3 py-2.5 text-small text-foreground hover:bg-white/[0.05]">
                    <SmartLink href={`/industries/${ind.slug}`}>
                      {ind.name}
                    </SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Company */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={triggerClass}>{nav.company.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-48 md:w-48")}>
            <ul className="flex flex-col p-2">
              {nav.company.links.map((link) => (
                <li key={link.href}>
                  <NavigationMenuLink asChild className="rounded-control px-3 py-2.5 text-small text-foreground hover:bg-white/[0.05]">
                    <SmartLink href={link.href}>
                      {link.label}
                    </SmartLink>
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
      else target?.scrollIntoView();
      history.pushState(null, "", href);
    }, 320);
  };

  const groupTrigger = "py-4 text-body font-medium text-foreground hover:no-underline";
  const subLink = "-mx-2 flex rounded-control px-2 py-2 text-small text-muted-foreground hover:bg-white/[0.05] hover:text-foreground";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={nav.menuLabel}>
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="gap-0 border-border bg-ink-950 p-0" onClick={onNavigate}>
        <SheetHeader className="h-16 justify-center border-b border-border px-5 py-0">
          <SheetTitle className="sr-only">{nav.menuTitle}</SheetTitle>
          <Logo imgClassName="h-6" />
        </SheetHeader>

        <nav aria-label={nav.label} className="flex-1 overflow-y-auto px-5 py-2">
          <Accordion type="single" collapsible>
            <AccordionItem value="products" className="border-b border-border">
              <AccordionTrigger className={groupTrigger}>{nav.products.label}</AccordionTrigger>
              <AccordionContent className="pb-4 [&_a]:no-underline">
                <ul className="flex flex-col">
                  {products.map((p) => (
                    <li key={p.slug}>
                      <SmartLink href={`/products/${p.slug}`} className={cn(subLink, "items-center justify-between gap-3")}>
                        {p.name}
                        <ProductStatus status={p.status} />
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="services" className="border-b border-border">
              <AccordionTrigger className={groupTrigger}>{nav.services.label}</AccordionTrigger>
              <AccordionContent className="pb-4 [&_a]:no-underline">
                <div className="flex flex-col gap-5">
                  {serviceGroups.map((g) => (
                    <div key={g.id}>
                      <p className="text-label font-medium text-foreground">{g.name}</p>
                      <ul className="mt-1 flex flex-col">
                        {servicesInGroup(g.id).map((s) => (
                          <li key={s.slug}>
                            <SmartLink href={`/services/${s.slug}`} className={subLink}>
                              {s.name}
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <SmartLink href={nav.services.all.href} className="inline-flex items-center gap-1.5 text-small text-foreground">
                    {nav.services.all.label}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </SmartLink>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="industries" className="border-b border-border">
              <AccordionTrigger className={groupTrigger}>{nav.industries.label}</AccordionTrigger>
              <AccordionContent className="pb-4 [&_a]:no-underline">
                <ul className="flex flex-col">
                  {industries.map((ind) => (
                    <li key={ind.slug}>
                      <SmartLink href={`/industries/${ind.slug}`} className={subLink}>
                        {ind.name}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="company" className="border-b border-border">
              <AccordionTrigger className={groupTrigger}>{nav.company.label}</AccordionTrigger>
              <AccordionContent className="pb-4 [&_a]:no-underline">
                <ul className="flex flex-col">
                  {nav.company.links.map((link) => (
                    <li key={link.href}>
                      <SmartLink href={link.href} className={subLink}>
                        {link.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
