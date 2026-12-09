import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { MotionProvider } from "@/components/ui/motion-provider";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { defaultSeo, site } from "@/content/site";
import { fontVariables } from "./fonts";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultSeo.title, template: `%s` },
  description: defaultSeo.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, title: defaultSeo.title, description: defaultSeo.description },
  twitter: { card: "summary_large_image", title: defaultSeo.title, description: defaultSeo.description },
};

export const viewport: Viewport = {
  themeColor: "#0a1a16", // --color-ink-950 (metadata can't read CSS variables)
};

/** Every page: header, main, footer, on the dark matte page (BRIEF §3). */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body data-tone="dark">
        <SmoothScroll />
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
