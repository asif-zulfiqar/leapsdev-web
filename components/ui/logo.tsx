import Image from "next/image";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "dark" text for light sections, "light" text for dark sections / footer. */
  variant?: "dark" | "light";
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

/** Brand logo (PNG or SVG; paths live in content/home.ts → site.logo / site.logoLight). */
export function Logo({ variant = "dark", priority = false, className, imgClassName }: LogoProps) {
  const { logo, logoLight, name } = home.site;
  return (
    <a href="#top" className={cn("inline-flex shrink-0 items-center rounded-sm", className)}>
      <Image
        src={variant === "light" ? logoLight : logo.src}
        alt={`${name} home`}
        width={logo.width}
        height={logo.height}
        priority={priority}
        className={cn("h-10 w-auto", imgClassName)}
      />
    </a>
  );
}
