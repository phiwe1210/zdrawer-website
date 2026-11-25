import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import HomeHero from "@/components/home/HomeHero";
import About from "@/components/home/About";
import SwapHands from "@/components/home/SwapHands";
import CardScroller from "@/components/people/CardScroller";

// Route "/": Home. 3D drawer hero → how it works (approved scroll card story) → About (what Zdrawer is)
// → the future swap concept.
export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <HomeHero />
        <CardScroller />
        <About />
        <SwapHands />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
