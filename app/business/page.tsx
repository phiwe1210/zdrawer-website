import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import BusinessHero from "@/components/business/Hero";
import Programmes from "@/components/business/Programmes";
import ServeScroller from "@/components/business/ServeScroller";
import MerchantSignup from "@/components/business/MerchantSignup";

export const metadata: Metadata = {
  title: "Zdrawer for businesses: a rewards programme for your shop",
  description:
    "Pick a programme your customers already know, set the numbers and serve customers in seconds. No app, no plastic cards. Concept website, all examples fictional.",
};

// Route "/business": full-bleed hero (approved) → programme setup (approved) → serving a customer,
// told by the merchant's screen as you scroll → talk to us + footer.
export default function BusinessPage() {
  return (
    <>
      <SiteNav showConcept />
      <main>
        <BusinessHero />
        <Programmes />
        <ServeScroller />
        <MerchantSignup />
      </main>
      <SiteFooter hideCta />
    </>
  );
}
