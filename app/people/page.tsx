import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Hero from "@/components/people/Hero";
import { Deal, PhotoBand } from "@/components/people/Sections";

export const metadata: Metadata = {
  title: "Zdrawer for people: keep your rewards together",
  description: "One digital card for every local shop you love. Join with your phone number. No app, no plastic card, no PIN, no ID number.",
};

// Route "/people": the approved 3D drawer hero, then what we keep and never do, then the neighbourhood.
export default function PeoplePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Deal />
        <PhotoBand />
      </main>
      <SiteFooter audience="people" />
    </>
  );
}
