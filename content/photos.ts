import type { Photo, PhotoKey } from "./types";

/* The photo library: every Unsplash photo on the site, by key. Files and credits are in docs/IMAGES.md.
   Service use-case cards pick from here, so a new photo only has to be added once. */

export const photos: Record<PhotoKey, Photo> = {
  "server-room": { src: "/images/on-prem/server-room", alt: "Long data center corridor between glass-walled server rooms" },
  agents: { src: "/images/services/agents", alt: "Open-plan contact center floor with people working at their desks" },
  "on-premises": { src: "/images/services/on-premises", alt: "Server rack with rows of drives and green status lights" },
  speech: { src: "/images/services/speech", alt: "Studio microphone hanging in a quiet recording room" },
  "real-time": { src: "/images/services/real-time", alt: "Streaks of light from fiber optic strands" },
  telephony: { src: "/images/services/telephony", alt: "Old telephone switchboard with patch cables" },
  migration: { src: "/images/services/migration", alt: "Server room aisle between rows of equipment racks" },
  integrations: { src: "/images/services/integrations", alt: "Developer working at a screen in a dark room" },
  advisory: { src: "/images/services/advisory", alt: "Two people planning at a whiteboard" },
  operate: { src: "/images/services/operate", alt: "Engineer working at a desk with several monitors" },
  "call-centers": { src: "/images/industries/call-centers", alt: "Contact center advisor with a headset working at his desk" },
  banking: { src: "/images/industries/banking", alt: "Person using a cash machine on a city street" },
  insurance: { src: "/images/industries/insurance", alt: "Colleagues reviewing documents at an office desk" },
  healthcare: { src: "/images/industries/healthcare", alt: "Clinic reception with staff reviewing paperwork" },
  agencies: { src: "/images/industries/agencies", alt: "Team working together on laptops around a table" },
};
