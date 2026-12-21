import { CallExcerpt, type ExcerptLine } from "@/components/home/call-excerpt";
import { Icon } from "@/components/ui/icon";
import { Photo } from "@/components/ui/photo";
import { SmartLink } from "@/components/ui/smart-link";
import type { Photo as PhotoData } from "@/content/types";
import type { IconKey } from "@/lib/icons";
import { cn } from "@/lib/utils";

/**
 * A photo as a link card: icon on top, title and one line at the bottom (the homepage's industry cards). With
 * `lines`, a snippet of a call opens under the text on hover and keyboard focus; on touch screens, which have
 * no hover, it is always open. `open` keeps it open everywhere, for the one wide card
 * that shows what the others do; from lg it stands beside the text.
 */
export function PhotoCard({
  href,
  photo,
  icon,
  title,
  line,
  lines,
  speakers,
  open = false,
  sizes = "(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw",
  heading: Heading = "h3",
  className,
}: {
  href: string;
  photo: PhotoData;
  icon?: IconKey;
  title: string;
  line: string;
  lines?: ExcerptLine[];
  speakers?: { caller: string; agent: string };
  open?: boolean;
  sizes?: string;
  heading?: "h2" | "h3";
  className?: string;
}) {
  return (
    <SmartLink
      href={href}
      data-tone="dark"
      className={cn(
        "group relative isolate flex h-full flex-col justify-between gap-10 overflow-hidden rounded-card bg-ink p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        className,
      )}
    >
      {/* The photo keeps to the upper part and dissolves into the ink the text stands on, so it stays bright */}
      <span className={cn("absolute inset-x-0 top-0 -z-20 h-[82%] overflow-hidden", lines && "[@media(hover:none)]:h-[64%]")}>
        <Photo image={photo} sizes={sizes} className="size-full transition-transform duration-700 ease-out-quart motion-safe:group-hover:scale-[1.03]" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink),color-mix(in_oklab,var(--color-ink)_78%,transparent)_24%,transparent_62%)]" />
      </span>
      {/* Rises with the text while the snippet is open, so the words stay readable */}
      {lines ? <span aria-hidden className={cn("absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-linear-to-t from-ink from-45% to-transparent transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100", open ? "lg:hidden" : "opacity-0 [@media(hover:none)]:opacity-100")} /> : null}

      {icon ? (
        <span className="grid size-11 place-items-center rounded-control bg-ink/45 text-foreground backdrop-blur-md transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">
          <Icon name={icon} />
        </span>
      ) : (
        <span />
      )}

      <div className={cn("flex flex-col", open && "lg:flex-row lg:items-end lg:justify-between lg:gap-8")}>
        <div>
          <Heading className="text-h3 text-foreground">{title}</Heading>
          <span className="mt-2 block max-w-[44ch] text-[0.9375rem] leading-normal text-foreground/85">{line}</span>
        </div>
        {lines && speakers ? (
          <div
            className={cn(
              "grid",
              open && "lg:w-[25rem] lg:shrink-0",
              !open &&
                "grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-400 ease-out-quart group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className={cn("mt-5", open && "lg:mt-0", "max-w-[34rem] rounded-control border border-white/20 bg-ink/45 p-4 backdrop-blur-lg")}>
                <CallExcerpt lines={lines} speakers={speakers} />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </SmartLink>
  );
}
