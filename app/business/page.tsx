import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import BusinessHero from "@/components/business/Hero";
import Programmes from "@/components/business/Programmes";
import Features from "@/components/business/Features";
import HowItWorks from "@/components/business/HowItWorks";

export const metadata: Metadata = {
  title: "Zdrawer for businesses: a rewards programme for your shop",
  description:
    "Give your regulars a digital rewards card on their phone. No app, no plastic cards. Concept website, all examples fictional.",
};

// Route "/business": the merchant landing page (Phase 1 is for small businesses).
// Sections: human hero → programme setup preview → features → how it works → talk to us + footer.
export default function BusinessPage() {
  return (
    <>
      <SiteNav showConcept />
      <main>
        <BusinessHero />
        <Programmes />
        <Features />
        <HowItWorks />
      </main>
      <SiteFooter />
    </>
  );
}
