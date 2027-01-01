import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/ui/json-ld";
import { SmartLink } from "@/components/ui/smart-link";
import { site, ui } from "@/content/site";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href: string };

/**
 * Hero breadcrumb: every crumb links except the last (the current page). Also emits the matching
 * BreadcrumbList JSON-LD, so the two never drift apart.
 */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <nav aria-label={ui.breadcrumbLabel} className={className}>
        <ol className="flex flex-wrap items-center gap-1.5 text-small text-muted-foreground">
          {items.map((c, i) => {
            const last = i === items.length - 1;
            return (
              <li key={c.href} className={cn(i > 0 && "flex items-center gap-1.5")}>
                {i > 0 ? <ChevronRight aria-hidden className="size-3.5" /> : null}
                {last ? (
                  <span aria-current="page" className="text-foreground">
                    {c.label}
                  </span>
                ) : (
                  <SmartLink href={c.href} className="hover:text-foreground">
                    {c.label}
                  </SmartLink>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

/** BreadcrumbList JSON-LD on its own, for pages whose design shows no breadcrumb. */
export function BreadcrumbJsonLd({ items }: { items: Crumb[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: new URL(c.href.includes("#") || c.href.endsWith("/") ? c.href : `${c.href}/`, site.url).toString(),
        })),
      }}
    />
  );
}
