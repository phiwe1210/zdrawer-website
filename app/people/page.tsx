import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import PeopleHero from "@/components/people/PeopleHero";
import Value, { OnePlaceBand } from "@/components/people/Value";
import { CafeBand, JoinBanner, NumberPromise } from "@/components/people/Sections";

export const metadata: Metadata = {
  title: "Zdrawer for people: keep your rewards together",
  description: "One digital card for every local shop you love. Save every time you pay, earn cashback in rands, keep it all in one place.",
};

// Route "/people": hero → value row → café band → "Your number. Nothing else." (plum banner)
// → join banner (lilac) → "All your rewards in one place" band (moved last, Phiwe 26 Nov).
export default function PeoplePage() {
  return (
    <>
      <SiteNav />
      <main>
        <PeopleHero />
        <Value />
        <CafeBand />
        <NumberPromise />
        <JoinBanner />
        <OnePlaceBand />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
