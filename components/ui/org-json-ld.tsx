import { JsonLd } from "@/components/ui/json-ld";
import { defaultSeo, site, socials } from "@/content/site";

/** Organization + WebSite structured data (homepage). Social profiles go in `sameAs` once they exist. */
export function OrganizationJsonLd() {
  const sameAs: string[] = Object.values(socials);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${site.url}/#organization`,
            name: site.name,
            legalName: site.legalName,
            url: `${site.url}/`,
            logo: new URL(site.logo.src, site.url).toString(),
            email: site.email,
            description: defaultSeo.description,
            contactPoint: [
              ...site.phones.map((p) => ({ "@type": "ContactPoint", telephone: p.e164, contactType: "sales", areaServed: p.label === "UK" ? "GB" : "US" })),
              { "@type": "ContactPoint", telephone: `+${site.whatsapp.digits}`, contactType: "customer support" },
            ],
            address: site.offices.map((o) => ({ "@type": "PostalAddress", addressLocality: o.city, addressRegion: o.region })),
            ...(sameAs.length ? { sameAs } : {}),
          },
          {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: `${site.url}/`,
            name: site.name,
            publisher: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
          },
        ],
      }}
    />
  );
}
