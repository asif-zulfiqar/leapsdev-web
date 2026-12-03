/** tel: link from an E.164 number, e.g. "+17869520251". */
export function telHref(e164: string) {
  return `tel:${e164.replace(/[^\d+]/g, "")}`;
}

/** wa.me link from digits only (country code, no "+"), optional prefilled text. */
export function waHref(digits: string, text?: string) {
  const base = `https://wa.me/${digits.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mailHref(address: string, subject?: string) {
  return subject ? `mailto:${address}?subject=${encodeURIComponent(subject)}` : `mailto:${address}`;
}

/** "Priya Singh" → "PS" */
export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}
