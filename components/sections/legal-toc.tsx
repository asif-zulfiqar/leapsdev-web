"use client";

import { useEffect, useRef } from "react";
import { useActiveRow } from "@/hooks/use-active-row";
import { cn } from "@/lib/utils";

/** Sticky table of contents (from lg). The section being read carries the signal dot. */
export function LegalToc({ label, items, contentId }: { label: string; items: { id: string; title: string }[]; contentId: string }) {
  const contentRef = useRef<HTMLElement | null>(null);
  // Declared before useActiveRow, so its effect finds the element.
  useEffect(() => {
    contentRef.current = document.getElementById(contentId);
  }, [contentId]);
  const active = useActiveRow(contentRef, 0.3, false);

  return (
    <nav aria-label={label} className="hidden lg:sticky lg:top-28 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block lg:self-start">
      <p className="text-small text-muted-foreground">{label}</p>
      <ol className="mt-4 flex flex-col">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={i === active ? "location" : undefined}
              className={cn(
                "flex items-center gap-3 py-2 text-[0.9375rem] leading-snug transition-colors duration-200 hover:text-foreground",
                i === active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-200", i === active ? "bg-highlight" : "bg-border")} />
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
