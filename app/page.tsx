import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Hero from "@/components/people/Hero";
import CardScroller from "@/components/people/CardScroller";
import { Deal, FutureSwap, JoinShowSave, PhotoBand } from "@/components/people/Sections";

// Route "/": the "for people" page. Hero with the 3D drawer → how it works, told by one card as you
// scroll → the card in a phone's browser → neighbourhood photo → the deal → future swaps.
export default function PeoplePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <CardScroller />
        <JoinShowSave />
        <PhotoBand />
        <Deal />
        <FutureSwap />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
