import { createCn } from "cn/config";

/**
 * Class merging aware of our custom theme scales (globals.css @theme).
 * Without this, `text-body` is read as a text COLOR and silently removes
 * `text-primary-foreground` (and similar) when classes are merged.
 * shadcn components must import cn from here, not from "cn".
 */
export const cn = createCn({
  extend: {
    theme: {
      text: ["hero", "h1", "h2", "h3", "lede", "body", "small", "eyebrow", "mock"],
      radius: ["control", "card", "frame", "shot", "photo", "panel"],
      shadow: ["card", "frame", "shot"],
      container: ["page", "wide", "prose"],
    },
  },
});
