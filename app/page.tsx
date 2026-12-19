"use client";

// Homepage — rebuilt 2026-12 in Rohit's own visual language (people in
// notched frames, floating UI, dashed connectors). Pitch: "In the age of AI,
// anyone can build a product. The real game is getting people to keep using it."

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import SiteNav from "@/components/home/SiteNav";
import Hero from "@/components/home/Hero";
import Built from "@/components/home/Built";
import Work from "@/components/home/Work";
import Story from "@/components/home/Story";
import Belief from "@/components/home/Belief";
import Contact from "@/components/home/Contact";

import ExploreChooser, { Persona } from "@/components/sections/ExploreChooser";
import Educator from "@/components/sections/Educator";
import Personal from "@/components/sections/Personal";

const Professional = () => (
  <>
    <Work />
    <Story />
  </>
);

const Home = () => {
  const [persona, setPersona] = useState<Persona>("professional");

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-white text-ink antialiased selection:bg-mark">
      <SiteNav />
      <Hero />
      <Built />
      <ExploreChooser active={persona} onChange={setPersona} />

      <AnimatePresence mode="wait">
        <motion.div
          key={persona}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="flex w-full flex-col items-center"
        >
          {persona === "professional" && <Professional />}
          {persona === "educator" && <Educator />}
          {persona === "personal" && <Personal />}
        </motion.div>
      </AnimatePresence>

      <Belief />
      <Contact />
    </main>
  );
};

export default Home;
