import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { OrganizationJsonLd } from "@/components/ui/org-json-ld";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import Script from "next/script";
import { defaultSeo, ogImages, site } from "@/content/site";
import { fontVariables } from "./fonts";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultSeo.title, template: `%s` },
  description: defaultSeo.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US", url: "/", images: ogImages, title: defaultSeo.title, description: defaultSeo.description },
  twitter: { card: "summary_large_image", title: defaultSeo.title, description: defaultSeo.description, images: ogImages },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Search Console / Bing ownership: set the codes as env vars before `npm run build`.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
};

/** Google Analytics 4, only when NEXT_PUBLIC_GA_ID is set at build time. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  themeColor: "#f2f1ed", // --color-linen (metadata can't read CSS variables)
};

/** Every page: announcement bar and nav (fixed), main, footer, on the linen page (DESIGN-BRIEF §3). */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <OrganizationJsonLd />
        <SmoothScroll />
        <SiteHeader />
        {/* Dark until the page sections are rebuilt: older sections without their own data-tone were
            designed on the dark page. New sections set data-tone themselves (components/ui/section.tsx). */}
        <main id="main" data-tone="dark">
          {children}
        </main>
        <SiteFooter />
        {GA_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
