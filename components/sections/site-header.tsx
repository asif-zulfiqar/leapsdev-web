"use client";

import { useLenis } from "lenis/react";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { AnnouncementBar } from "@/components/sections/announcement-bar";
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
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SmartLink } from "@/components/ui/smart-link";
import { StatusBadge } from "@/components/ui/status-badge";
import { developers, startBuilding } from "@/content/chrome";
import { industries } from "@/content/industries";
import { opsodePage } from "@/content/product-pages/opsode";
import { products, productsCopy } from "@/content/products";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { nav } from "@/content/site";
import { useCases } from "@/content/use-cases";
import { cn } from "@/lib/utils";

/**
 * Fixed header (DESIGN-BRIEF §7.1, §7.2): the ink announcement bar, then the linen nav. On scroll the whole
 * header slides up by the bar's height, so only the nav stays, with a hairline under it.
 */
export function SiteHeader() {
  const scrolled = useScrolled(8);

  return (
    <header
      data-scrolled={scrolled}
      className="group/header fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out-quart data-[scrolled=true]:-translate-y-9"
    >
      <a
        href="#main"
        data-native-anchor
        className="sr-only rounded-full bg-ink px-4 py-2 text-small font-medium text-linen focus:not-sr-only focus:absolute focus:top-12 focus:left-4 focus:z-[60]"
      >
        {nav.skip}
      </a>

      <AnnouncementBar />

      <div
        data-tone="light"
        className="border-b border-transparent bg-linen transition-[border-color] duration-300 group-data-[scrolled=true]/header:border-fog"
      >
        <div className="mx-auto flex h-16 w-full max-w-page items-center gap-8 px-gutter">
          <Logo />
          <DesktopNav />

          <div className="ml-auto flex items-center gap-1">
            <SmartLink
              href={nav.cta.href}
              className="hidden h-10 items-center rounded-full px-3.5 text-small font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground xl:inline-flex"
            >
              {nav.cta.label}
            </SmartLink>
            <CtaLink cta={startBuilding} className="hidden sm:inline-flex" />
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------------- */

const navLinkClass = cn(
  navigationMenuTriggerStyle(),
  "h-9 rounded-full bg-transparent px-3 text-small font-normal text-muted-foreground hover:bg-transparent hover:text-foreground focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-foreground",
);
const panelClass = "mt-5! rounded-card! border border-fog bg-paper! p-2 shadow-frame! ring-0!";
const rowClass = "rounded-control px-3 py-2.5 hover:bg-linen focus:bg-linen";
const groupLabel = "px-3 pt-2 pb-1.5 text-[0.8125rem] text-muted-foreground";
const allLinkClass =
  "w-fit rounded-control px-3 py-2 text-mock font-medium text-foreground underline decoration-current/30 underline-offset-4 hover:bg-transparent hover:decoration-current";

function DesktopNav() {
  const api = opsodePage.bento.api;
  return (
    <NavigationMenu viewport={false} aria-label={nav.label} className="hidden lg:flex">
      <NavigationMenuList className="gap-0">
        {/* Products: each with its status */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.products.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-[28rem] md:w-[28rem]")}>
            <ul className="flex flex-col">
              {products.map((p) => (
                <li key={p.slug}>
                  <NavigationMenuLink asChild className={cn(rowClass, "flex-col items-start gap-1")}>
                    <SmartLink href={`/products/${p.slug}`}>
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="text-small font-medium text-foreground">{p.name}</span>
                        <StatusBadge status={productsCopy.statusLabel[p.status]} />
                      </span>
                      <span className="text-mock text-muted-foreground">{p.line}</span>
                    </SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Developers: what the API does today, then where to start */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{developers.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-[40rem] md:w-[40rem]")}>
            <div className="grid grid-cols-[15rem_1fr] gap-2">
              <div data-tone="dark" className="flex flex-col justify-between gap-5 rounded-[0.75rem] p-4">
                <p className="text-mock text-foreground">{developers.intro}</p>
                <pre aria-hidden className="overflow-hidden font-mono text-[0.6875rem] leading-[1.7] text-muted-foreground">
                  <span className="text-foreground">{api.method}</span> {api.path}
                  {"\n{\n"}
                  {api.body.map((line) => `  ${line}\n`).join("")}
                  {"}\n"}
                  <span className="text-foreground">{api.response}</span>
                </pre>
              </div>
              <ul className="flex flex-col">
                {developers.links.map((l) => (
                  <li key={l.label}>
                    <NavigationMenuLink asChild className={cn(rowClass, "flex-col items-start gap-0.5")}>
                      <SmartLink href={l.href}>
                        <span className="text-small font-medium text-foreground">{l.label}</span>
                        <span className="text-mock text-muted-foreground">{l.line}</span>
                      </SmartLink>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Services: the groups with their services (mega menu) */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.services.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "max-h-[calc(100dvh-6rem)] w-[52rem] overflow-y-auto md:w-[52rem]")}>
            <div className="grid grid-cols-3 gap-x-2 gap-y-3 p-1">
              {serviceGroups.map((g) => (
                <div key={g.id} className="flex flex-col">
                  <span className={groupLabel}>{g.name}</span>
                  <ul className="flex flex-col">
                    {servicesInGroup(g.id).map((s) => (
                      <li key={s.slug}>
                        <NavigationMenuLink asChild className={cn(rowClass, "py-1.5 text-mock text-foreground")}>
                          <SmartLink href={`/services/${s.slug}`}>{s.name}</SmartLink>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-end border-t border-fog pt-2">
              <NavigationMenuLink asChild className={allLinkClass}>
                <SmartLink href={nav.services.all.href}>{nav.services.all.label}</SmartLink>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Use cases: two columns, each with its one line */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.useCases.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-[38rem] md:w-[38rem]")}>
            <ul className="grid grid-cols-2">
              {useCases.map((u) => (
                <li key={u.slug}>
                  <NavigationMenuLink asChild className={cn(rowClass, "flex-col items-start gap-0.5")}>
                    <SmartLink href={`/use-cases/${u.slug}`}>
                      <span className="text-small font-medium text-foreground">{u.name}</span>
                      <span className="text-mock text-muted-foreground">{u.line}</span>
                    </SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex justify-end border-t border-fog pt-2">
              <NavigationMenuLink asChild className={allLinkClass}>
                <SmartLink href={nav.useCases.all.href}>{nav.useCases.all.label}</SmartLink>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.industries.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-[30rem] md:w-[30rem]")}>
            <ul className="grid grid-cols-2">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <NavigationMenuLink asChild className={cn(rowClass, "text-small text-foreground")}>
                    <SmartLink href={`/industries/${ind.slug}`}>{ind.name}</SmartLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className={navLinkClass}>{nav.company.label}</NavigationMenuTrigger>
          <NavigationMenuContent className={cn(panelClass, "w-48 md:w-48")}>
            <ul className="flex flex-col">
              {nav.company.links.map((link) => (
                <li key={link.href}>
                  <NavigationMenuLink asChild className={cn(rowClass, "text-small text-foreground")}>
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

const sheetLabel = "text-[0.8125rem] text-muted-foreground";
const sheetRow = "-mx-2 flex items-center gap-3 rounded-control px-2 py-2 text-small text-foreground hover:bg-muted";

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
        <Button variant="ghost" size="icon" className="-mr-2 lg:hidden" aria-label={nav.menuLabel}>
          <Menu className="size-5" strokeWidth={1.75} />
        </Button>
      </SheetTrigger>
      <SheetContent data-tone="light" side="right" className="gap-0 border-fog bg-linen p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-sm" onClick={onNavigate}>
        <SheetHeader className="h-16 justify-center border-b border-fog px-5 py-0">
          <SheetTitle className="sr-only">{nav.menuTitle}</SheetTitle>
          <Logo />
        </SheetHeader>

        <nav aria-label={nav.label} className="flex-1 overflow-y-auto px-5 pt-6 pb-8">
          <p className={sheetLabel}>{nav.products.label}</p>
          <ul className="mt-2 flex flex-col">
            {products.map((p) => (
              <li key={p.slug}>
                <SmartLink href={`/products/${p.slug}`} className={sheetRow}>
                  <span className="font-medium">{p.name}</span>
                  <StatusBadge status={productsCopy.statusLabel[p.status]} className="ml-auto" />
                </SmartLink>
              </li>
            ))}
          </ul>

          <p className={cn(sheetLabel, "mt-8")}>{developers.label}</p>
          <ul className="mt-2 flex flex-col">
            {developers.links.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className={cn(sheetRow, "font-medium")}>
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>

          <p className={cn(sheetLabel, "mt-8")}>{nav.services.label}</p>
          <ul className="mt-2 flex flex-col gap-4">
            {serviceGroups.map((g) => (
              <li key={g.id}>
                <span className="text-small font-medium">{g.name}</span>
                <ul className="mt-1 flex flex-col border-l border-fog pl-3">
                  {servicesInGroup(g.id).map((s) => (
                    <li key={s.slug}>
                      <SmartLink href={`/services/${s.slug}`} className={cn(sheetRow, "mx-0 py-1.5 text-muted-foreground hover:text-foreground")}>
                        {s.name}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <p className={cn(sheetLabel, "mt-8")}>{nav.useCases.label}</p>
          <ul className="mt-2 flex flex-col">
            {useCases.map((u) => (
              <li key={u.slug}>
                <SmartLink href={`/use-cases/${u.slug}`} className={cn(sheetRow, "font-medium")}>
                  {u.name}
                </SmartLink>
              </li>
            ))}
            <li>
              <SmartLink href={nav.useCases.all.href} className={cn(sheetRow, "underline decoration-current/30 underline-offset-4")}>
                {nav.useCases.all.label}
              </SmartLink>
            </li>
          </ul>

          <p className={cn(sheetLabel, "mt-8")}>{nav.industries.label}</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <SmartLink href={`/industries/${ind.slug}`} className={cn(sheetRow, "font-medium")}>
                  {ind.name}
                </SmartLink>
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-col border-t border-fog pt-4">
            {nav.company.links.map((link) => (
              <li key={link.href}>
                <SmartLink href={link.href} className="-mx-2 flex rounded-control px-2 py-2.5 font-display text-h3 hover:bg-muted">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <SheetFooter className="grid grid-cols-2 gap-2 border-t border-fog px-5 py-4">
          <CtaLink cta={{ ...nav.cta, variant: "secondary" }} size="lg" className="w-full" />
          <CtaLink cta={startBuilding} size="lg" className="w-full" />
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
