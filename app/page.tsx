// Homepage — rebuilt 2026-12 in Rohit's own visual language (people in
// notched frames, floating UI, dashed connectors). Pitch: "In the age of AI,
// anyone can build a product. The real game is getting people to keep using it."

import SiteNav from "@/components/home/SiteNav";
import Hero from "@/components/home/Hero";
import Built from "@/components/home/Built";
import Work from "@/components/home/Work";
import Belief from "@/components/home/Belief";
import Contact from "@/components/home/Contact";

const Home = () => {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-white text-ink antialiased selection:bg-mark">
      <SiteNav />
      <Hero />
      <Built />
      <Work />
      <Belief />
      <Contact />
    </main>
  );
};

export default Home;
