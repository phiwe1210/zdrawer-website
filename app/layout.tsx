import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

// Next downloads the font at build time and serves it from our own site (no call to Google per visit).
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Zdrawer: keep your rewards together",
  description:
    "A rewards wallet for everyday South Africans, with more ways for small businesses to reward their customers.",
};

// The layout wraps every page. Anything here (fonts, nav later) appears on all routes.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
