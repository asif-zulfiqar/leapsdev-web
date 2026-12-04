import type { Metadata, Viewport } from "next";
import { home } from "@/content/home";
import { MotionProvider } from "@/components/ui/motion-provider";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { fontVariables } from "./fonts";
import "lenis/dist/lenis.css";
import "./globals.css";

const { site, seo } = home;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.title,
  description: seo.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: seo.title,
    description: seo.description,
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

export const viewport: Viewport = {
  themeColor: "#0a1a16", // --color-ink-950: the page opens on the dark hero (metadata can't read CSS variables)
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SmoothScroll />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
