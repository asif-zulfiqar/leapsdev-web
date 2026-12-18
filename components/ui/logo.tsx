import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo-mark";
import { SmartLink } from "./smart-link";

type LogoProps = {
  className?: string;
};

/**
 * The LeapsDev lockup, linking home: the arrows mark and the name in Inter Tight, both in currentColor,
 * so it reads on linen and on ink alike (the PNG wordmarks carry the old teal).
 */
export function Logo({ className }: LogoProps) {
  return (
    <SmartLink
      href="/"
      aria-label={`${site.name} home`}
      className={cn("inline-flex shrink-0 items-center gap-2 rounded-sm text-foreground", className)}
    >
      <LogoMark className="size-[1.375rem]" />
      <span aria-hidden className="font-display text-[1.1875rem] leading-none font-semibold tracking-[-0.035em]">
        {site.name}
      </span>
    </SmartLink>
  );
}
