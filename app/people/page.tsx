import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PeopleHero from "@/components/people/PeopleHero";
import Value from "@/components/people/Value";
import { CafeBand, NumberPromise } from "@/components/people/Sections";

export const metadata: Metadata = {
  title: "Zdrawer for people: keep your rewards together",
  description: "One digital card for every local shop you love. Save every time you pay, earn cashback in rands, keep it all in one place.",
};

// Route "/people": hero (3D shop cards + hand) → value row → "All your rewards in one place" band
// → café band → "Your number. Nothing else." (purple ad style).
export default function PeoplePage() {
  return (
    <>
      <SiteNav />
      <main>
        <PeopleHero />
        <Value />
        <CafeBand />
        <NumberPromise />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
