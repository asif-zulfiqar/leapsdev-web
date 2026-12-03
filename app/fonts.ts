import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";

/** Satoshi variable (Fontshare, ITF Free Font License): needed for the 600 weight. */
export const satoshi = localFont({
  src: "../public/fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const geistSans = GeistSans; // --font-geist-sans
export const geistMono = GeistMono; // --font-geist-mono

export const fontVariables = [satoshi.variable, geistSans.variable, geistMono.variable].join(" ");
