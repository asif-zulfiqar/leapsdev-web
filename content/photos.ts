import type { Photo, PhotoKey } from "./types";

/* The photo library: every Unsplash photo on the site, by key. Files and credits are in docs/IMAGES.md.
   Industry pages pick from here, so a new photo only has to be added once. */

export const photos: Record<PhotoKey, Photo> = {
  "server-room": { src: "/images/on-prem/server-room", alt: "Long data center corridor between glass-walled server rooms" },
  "call-centers": { src: "/images/industries/call-centers", alt: "Contact center advisor with a headset working at his desk" },
  banking: { src: "/images/industries/banking", alt: "Person using a cash machine on a city street" },
  insurance: { src: "/images/industries/insurance", alt: "Colleagues reviewing documents at an office desk" },
  healthcare: { src: "/images/industries/healthcare", alt: "Clinic reception with staff reviewing paperwork" },
  agencies: { src: "/images/industries/agencies", alt: "Team working together on laptops around a table" },
  "debt-collection": { src: "/images/industries/debt-collection", alt: "Man on a desk phone in an open-plan office" },
  logistics: { src: "/images/industries/logistics", alt: "Workers walking through a large warehouse between rows of shelving" },
  education: { src: "/images/industries/education", alt: "Students walking through a stone archway on a university campus" },
  "travel-hospitality": { src: "/images/industries/travel-hospitality", alt: "Hotel lobby with a long wooden reception desk and staff behind it" },
  retail: { src: "/images/industries/retail", alt: "Shopkeeper behind the glass counter of a small store, with a customer in the foreground" },
  telecom: { src: "/images/industries/telecom", alt: "Technician on a lift working on a mobile phone mast" },
};
