"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Scroll-driven step: the index of the list row at the middle of the screen (the last direct child whose
 * top has passed `line`, a share of the viewport height). Once the list's end is on screen, the last row,
 * so a final step lights up without empty space after it; `endEarly: false` turns that off for short rows, where
 * the last two fit on one screen. Used by the stack and the call timeline.
 */
export function useActiveRow(listRef: RefObject<HTMLElement | null>, line = 0.5, endEarly = true) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rows = Array.from(list.children) as HTMLElement[];
      const y = window.innerHeight * line;
      let next = 0;
      rows.forEach((row, i) => {
        if (row.getBoundingClientRect().top <= y) next = i;
      });
      if (endEarly && list.getBoundingClientRect().bottom <= window.innerHeight * 0.92) next = rows.length - 1;
      setActive(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [listRef, line, endEarly]);
  return active;
}
