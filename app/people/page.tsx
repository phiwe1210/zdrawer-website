import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PeopleHero from "@/components/people/PeopleHero";
import Value from "@/components/people/Value";
import { Deal, PhotoBand } from "@/components/people/Sections";

export const metadata: Metadata = {
  title: "Zdrawer for people: keep your rewards together",
  description: "One digital card for every local shop you love. Save every time you pay, earn cashback in rands, keep it all in one place.",
};

// Route "/people": Iridescent hero → value (save, cashback, one place) → the deal → the neighbourhood.
export default function PeoplePage() {
  return (
    <>
      <SiteNav />
      <main>
        <PeopleHero />
        <Value />
        <Deal />
        <PhotoBand />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
