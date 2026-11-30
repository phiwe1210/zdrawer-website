import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import HomeHero from "@/components/home/HomeHero";
import About from "@/components/home/About";
import SwapHands from "@/components/home/SwapHands";
import CardScroller from "@/components/people/CardScroller";
import MerchantSignup from "@/components/business/MerchantSignup";

// Route "/": Home. 3D drawer hero → About (what Zdrawer is; moved above how it works, Phiwe 25 Nov)
// → how it works (approved scroll card story) → the future swap concept → shop sign-up (Phiwe, 30 Nov).
export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <HomeHero />
        <About />
        <CardScroller />
        <SwapHands />
        <MerchantSignup tone="white" />
      </main>
      <SiteFooter audience="people" hideCta />
    </>
  );
}
