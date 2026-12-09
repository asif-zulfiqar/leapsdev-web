import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { SmartLink } from "./smart-link";

type LogoProps = {
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

/** The light wordmark (the whole site is dark), linking home. Paths live in content/site.ts. */
export function Logo({ priority = false, className, imgClassName }: LogoProps) {
  const { logo, logoLight, name } = site;
  return (
    <SmartLink href="/" className={cn("inline-flex shrink-0 items-center rounded-sm", className)}>
      <Image
        src={logoLight}
        alt={`${name} home`}
        width={logo.width}
        height={logo.height}
        priority={priority}
        className={cn("h-7 w-auto", imgClassName)}
      />
    </SmartLink>
  );
}
