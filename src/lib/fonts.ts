import { Bricolage_Grotesque, Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const fontVariables = [
  bricolage.variable,
  inter.variable,
  jetbrainsMono.variable,
  devanagari.variable,
].join(" ");
