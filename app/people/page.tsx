import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PeopleHero from "@/components/people/PeopleHero";
import Value, { CtaBand } from "@/components/people/Value";
import { CafeBand, NumberPromise } from "@/components/people/Sections";
import ProfileSection from "@/components/people/ProfileSection";

export const metadata: Metadata = {
  title: "Zdrawer for people: keep your rewards together",
  description: "One digital card for every local shop you love. Save every time you pay, earn cashback in rands, keep it all in one place.",
};

// Route "/people": hero → value slideshow → café band → "From number to saving." (plum)
// → profile ("Your rewards, all together." with an example profile card) → call to action "Want Zdrawer at your favourite shop?" (purple). Phiwe, 30 Nov.
export default function PeoplePage() {
  return (
    <>
      <SiteNav />
      <main>
        <PeopleHero />
        <Value />
        <CafeBand />
        <NumberPromise />
        <ProfileSection />
        <CtaBand />
      </main>
      <SiteFooter audience="people" hideCta />
    </>
  );
}
