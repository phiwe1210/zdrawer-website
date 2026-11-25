import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import HomeHero from "@/components/home/HomeHero";
import About from "@/components/home/About";
import SwapHands from "@/components/home/SwapHands";
import CardScroller from "@/components/people/CardScroller";

// Route "/": Home. 3D drawer hero → About (what Zdrawer is; moved above how it works, Phiwe 25 Nov)
// → how it works (approved scroll card story) → the future swap concept.
export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <HomeHero />
        <About />
        <CardScroller />
        <SwapHands />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
