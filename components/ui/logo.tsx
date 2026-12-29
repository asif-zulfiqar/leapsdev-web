import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { SmartLink } from "./smart-link";

type LogoProps = {
  /** The surface it sits on: "light" = ink name, "dark" = paper name. The mark is signal orange on both. */
  surface?: "light" | "dark";
  className?: string;
};

/** The LeapsDev lockup (name and arrows mark), linking home. */
export function Logo({ surface = "light", className }: LogoProps) {
  const { src, alt, width, height } = site.logo;
  return (
    <SmartLink href="/" aria-label={`${site.name} home`} className={cn("inline-flex shrink-0 items-center rounded-sm", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are served as they are */}
      <img src={surface === "dark" ? site.logoLight : src} alt={alt} width={width} height={height} className="h-[1.375rem] w-auto" />
    </SmartLink>
  );
}
