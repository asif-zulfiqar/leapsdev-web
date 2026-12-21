import { opsodeDashboard } from "./landing";

/* The four Opsode app screens (REDESIGN-V2 §3), for the product and service templates. Files and alt text are
   the homepage's, so a new screenshot or a better description only changes in content/landing.ts. */

export type ScreenId = "calls" | "agent-builder" | "analytics" | "providers";

export type Screen = (typeof opsodeDashboard)["screens"][number];

/** A raw app screen (3200×1760). */
export const screenById = (id: ScreenId): Screen => {
  const screen = opsodeDashboard.screens.find((s) => s.id === id);
  if (!screen) throw new Error(`No product screen "${id}" in content/landing.ts`);
  return screen;
};
