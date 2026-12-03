import { icons, type IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Decorative icon by content key. Always aria-hidden: the text next to it carries the meaning. */
export function Icon({ name, className }: { name: IconKey; className?: string }) {
  const Glyph = icons[name];
  return <Glyph aria-hidden focusable={false} strokeWidth={1.75} className={cn("size-5", className)} />;
}
