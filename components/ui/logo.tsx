import Image from "next/image";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

/**
 * Brand logo from site.logo (PNG or SVG; change the path in content/home.ts).
 * Height drives the size; width follows the file's aspect ratio.
 */
export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  const { logo, name } = home.site;
  return (
    <a href="#top" className={cn("inline-flex shrink-0 items-center rounded-sm", className)}>
      <Image
        src={logo.src}
        alt={`${name}, back to top`}
        width={logo.width}
        height={logo.height}
        priority={priority}
        className="h-10 w-auto"
      />
    </a>
  );
}
