import type { BrandTheme } from "@/content/product-pages/types";
import { cn } from "@/lib/utils";

/* Three agency brands, drawn only from the site palette: a dark brand, an orange brand, a stone brand.
   Each changes the sidebar, the accent, the logo mark, the name and the domain. */
export const THEME = {
  ink: {
    side: "bg-ink-950 text-white/65 border-ink-950",
    sideActive: "bg-white/10 text-white",
    name: "text-white",
    button: "bg-ink-950 text-white",
    mark: "bg-brand-300",
    bar: "bg-ink-950",
    barSoft: "bg-ink-950/15",
    swatch: "bg-ink-950",
  },
  signal: {
    side: "bg-white text-ink-500 border-border",
    sideActive: "bg-brand-50 text-brand-700",
    name: "text-ink-950",
    button: "bg-signal text-on-signal",
    mark: "bg-brand-700",
    bar: "bg-brand-600",
    barSoft: "bg-brand-600/20",
    swatch: "bg-brand-600",
  },
  stone: {
    side: "bg-brand-50 text-ink-500 border-brand-50",
    sideActive: "bg-white text-ink-950",
    name: "text-ink-950",
    button: "bg-brand-300 text-ink-950",
    mark: "bg-brand-500",
    bar: "bg-brand-500",
    barSoft: "bg-brand-300/35",
    swatch: "bg-brand-300",
  },
} as const;

export function BrandMark({ mark, className }: { mark: BrandTheme["mark"]; className: string }) {
  if (mark === "circle") return <span aria-hidden className={cn("size-5 rounded-full transition-colors duration-500", className)} />;
  if (mark === "square") return <span aria-hidden className={cn("size-5 rotate-45 rounded-[4px] transition-colors duration-500", className)} />;
  return <span aria-hidden className={cn("size-5 transition-colors duration-500 [clip-path:polygon(50%_0,100%_100%,0_100%)]", className)} />;
}
