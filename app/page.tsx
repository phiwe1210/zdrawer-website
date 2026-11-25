import SiteNav from "@/components/SiteNav";
import Hero from "@/components/people/Hero";

// Route "/": the "for people" page. Each section is its own component, added one step at a time:
//   1. Hero (done)  2. Scan. Recognise. Save.  3. Three-step band  4. Photo  5. Future swap concept
export default function PeoplePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
      </main>
    </>
  );
}
