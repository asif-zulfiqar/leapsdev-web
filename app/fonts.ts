import { Geist_Mono, Inter, Inter_Tight } from "next/font/google";

/* DESIGN-BRIEF §4: Inter Tight for display, Inter for body, Geist Mono for labels, prices and code. */

export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const fontVariables = [interTight.variable, inter.variable, geistMono.variable].join(" ");
