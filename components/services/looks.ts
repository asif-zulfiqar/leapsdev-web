import { photos } from "@/content/photos";
import type { ScreenId } from "@/content/screens";
import type { ServiceKind } from "@/content/services/variants";
import type { Photo } from "@/content/types";

/** The pictures of a service group: what stands in the page hero, the lead capability card and the use cases. */
type Look = { hero: { screen: ScreenId } | { photo: Photo }; lead: ScreenId; uses: Photo };

const LOOKS: Record<string, Look> = {
  "voice-ai-agents": { hero: { screen: "agent-builder" }, lead: "calls", uses: photos.healthcare },
  "speech-ai": { hero: { screen: "calls" }, lead: "agent-builder", uses: photos["call-centers"] },
  integrations: { hero: { screen: "providers" }, lead: "agent-builder", uses: photos.agencies },
  "real-time": { hero: { screen: "analytics" }, lead: "calls", uses: photos.telecom },
  telephony: { hero: { photo: photos["call-centers"] }, lead: "calls", uses: photos["debt-collection"] },
  migration: { hero: { photo: photos.telecom }, lead: "providers", uses: photos["call-centers"] },
  "on-premises": { hero: { photo: photos["server-room"] }, lead: "providers", uses: photos.banking },
  advisory: { hero: { screen: "analytics" }, lead: "calls", uses: photos.insurance },
  operate: { hero: { photo: photos.agencies }, lead: "analytics", uses: photos["call-centers"] },
};

export const lookFor = (group: string): Look => LOOKS[group] ?? LOOKS["voice-ai-agents"]!;

/** Which of the three page variants a service uses. */
export function serviceKind(group: string): ServiceKind {
  if (group === "advisory") return "advisory";
  if (group === "operate") return "team";
  return "build";
}
