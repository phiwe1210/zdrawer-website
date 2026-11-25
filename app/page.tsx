import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import HomeHero from "@/components/home/HomeHero";
import Difference from "@/components/home/Difference";
import SwapHands from "@/components/home/SwapHands";
import CardScroller from "@/components/people/CardScroller";

// Route "/": Home. What Zdrawer is → how it works (the approved scroll card story) → what makes it
// different → the future swap concept.
export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <HomeHero />
        <CardScroller />
        <Difference />
        <SwapHands />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
