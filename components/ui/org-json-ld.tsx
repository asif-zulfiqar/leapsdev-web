import { JsonLd } from "@/components/ui/json-ld";
import { site, socials } from "@/content/site";

const ORG_ID = `${site.url}/#organization`;

/** Organization structured data, on every page (app/layout.tsx). Only what the footer shows on every page. */
export function OrganizationJsonLd() {
  const sameAs: string[] = Object.values(socials);
  const phone = site.phones[0]!; // the number in the footer
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        legalName: site.legalName,
        url: `${site.url}/`,
        logo: new URL(site.logo.src, site.url).toString(),
        email: site.email,
        telephone: phone.e164,
        contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: phone.e164 },
        ...(sameAs.length ? { sameAs } : {}),
      }}
    />
  );
}

/** WebSite structured data (homepage only), published by the Organization above. */
export function WebSiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en",
      }}
    />
  );
}
