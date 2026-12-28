import { AtmosphereBg, type AtmosphereName } from "@/components/ui/atmosphere-bg";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { ScreenCrop, screenPart } from "@/components/ui/screen-panel";
import { SmartLink } from "@/components/ui/smart-link";
import { screenById, type ScreenId } from "@/content/screens";
import type { Photo as PhotoData } from "@/content/types";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

/**
 * One card of a bento grid, in the homepage's card style (components/sections/products.tsx): hairline, 20px
 * radius, icon tile on top, title and one line at the bottom. `atmos` or `photo` turns it into the grid's
 * dark, image-backed card. `children` is a visual between the two. `screen` puts a product screen under the text,
 * running off the right and bottom edges. With `href` the whole card is the link.
 */
export function BentoCard({
  title,
  body,
  icon,
  aside,
  atmos,
  photo,
  screen,
  lead = false,
  href,
  heading: Heading = "h3",
  sizes = "(min-width: 1024px) 800px, 100vw",
  className,
  children,
}: {
  title: string;
  body?: string;
  icon?: IconKey;
  /** Short text opposite the icon, e.g. a call direction. */
  aside?: React.ReactNode;
  atmos?: AtmosphereName;
  photo?: PhotoData;
  screen?: ScreenId;
  /** Larger title and body, for the one big card. */
  lead?: boolean;
  href?: string;
  heading?: "h2" | "h3";
  sizes?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const dark = Boolean(atmos || photo);
  const inner = (
    <>
      {atmos ? <AtmosphereBg image={atmos} fade="none" wash={atmos === "aura-signal"} sizes={sizes} /> : null}
      {photo ? (
        <>
          <Photo image={photo} sizes={sizes} className="absolute inset-0 -z-10 size-full transition-transform duration-700 ease-out-quart group-hover:scale-[1.02]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/45 to-ink/55" />
        </>
      ) : null}
      {icon || aside ? (
        <span className="flex items-center justify-between gap-4">
          {icon ? (
            <span
              className={cn(
                "grid size-11 place-items-center rounded-control text-foreground transition-colors duration-200",
                dark ? "bg-white/14 backdrop-blur-md" : "bg-foreground/7",
                href && "group-hover:bg-foreground group-hover:text-background",
              )}
            >
              <Icon name={icon} />
            </span>
          ) : null}
          {aside ? <span className={cn("ml-auto text-small", dark ? "text-foreground" : "text-muted-foreground")}>{aside}</span> : null}
        </span>
      ) : null}
      {children}
      <span className={cn("flex flex-col gap-2", !screen && "mt-auto")}>
        <Heading className={cn("text-foreground", lead ? "text-[2rem] leading-[1.08] tracking-[-0.025em] sm:text-[2.5rem]" : "text-h3")}>{title}</Heading>
        {body ? (
          <span className={cn(lead ? "max-w-[46ch] text-body" : "max-w-[42ch] text-[0.9375rem] leading-normal", dark ? "text-foreground" : "text-muted-foreground")}>
            {body}
          </span>
        ) : null}
      </span>
      {screen ? (
        <span className="-mr-6 -mb-6 block h-72 sm:-mr-9 sm:-mb-9 lg:h-auto lg:min-h-64 lg:flex-1 lg:basis-0">
          <ScreenCrop src={screenById(screen).src} alt={screenById(screen).alt} {...screenPart(screen)} sizes="(min-width: 1024px) 1300px, 250vw" />
        </span>
      ) : null}
    </>
  );
  const card = cn(
    "group relative isolate flex h-full min-h-52 flex-col gap-10 overflow-hidden rounded-card p-6 sm:p-7",
    dark ? "bg-ink" : "border border-border bg-card",
    lead && "sm:p-9",
    href && !dark && "transition-colors duration-200 hover:border-foreground/30",
  );
  const tone = dark ? "dark" : undefined;

  return (
    <li className={className}>
      {href ? (
        <SmartLink href={href} data-tone={tone} className={card}>
          {inner}
        </SmartLink>
      ) : (
        <div data-tone={tone} className={card}>
          {inner}
        </div>
      )}
    </li>
  );
}
