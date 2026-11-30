import type { Metadata } from "next";
import { Inter_Tight, Source_Sans_3 } from "next/font/google";
import "./globals.css";

// Next downloads the fonts at build time and serves them from our own site (no call to Google per visit).
// Main pairing chosen by Phiwe, 30 Nov: Inter Tight for headings (free stand-in for Helvetica Neue),
// Source Sans 3 (formerly Source Sans Pro) for body text. Both are variable fonts, so every weight is available.
const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
});
const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zdrawer: keep your rewards together",
  description:
    "A rewards wallet for everyday South Africans, with more ways for small businesses to reward their customers.",
};

// The layout wraps every page. Anything here (fonts, nav later) appears on all routes.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
