import { LiveDot } from "@/components/ui/chip";
import { SmartLink } from "@/components/ui/smart-link";
import { announcement } from "@/content/chrome";

/**
 * Ink bar above the nav (DESIGN-BRIEF §7.1). The whole bar is one link, so on phones (where the link
 * label is hidden to keep one line) it still goes somewhere. Collapses with the header on scroll.
 */
export function AnnouncementBar() {
  return (
    <aside data-tone="dark" aria-label={announcement.label} className="h-9">
      <SmartLink
        href={announcement.link.href}
        className="group/ann flex h-full items-center justify-center gap-2.5 px-gutter text-[0.8125rem] leading-none text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:-outline-offset-2"
      >
        <LiveDot />
        <span className="truncate text-foreground">{announcement.text}</span>
        <span className="hidden underline decoration-current/40 underline-offset-4 transition-colors group-hover/ann:decoration-current sm:inline">
          {announcement.link.label}
        </span>
      </SmartLink>
    </aside>
  );
}
