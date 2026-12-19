"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { Mark, Pill } from "./kit";
import PeopleWeb from "./PeopleWeb";

const Hero = () => (
  <>
  {/* Hero: exactly one screen tall on lg+ */}
  <section id="top" className="relative flex w-full flex-col justify-center overflow-hidden bg-white px-5 pb-12 pt-28 md:px-10 lg:h-[100svh] lg:min-h-[620px] lg:pb-6 lg:pt-20">
    <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
      {/* Copy */}
      <div className="relative z-10">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <a href="https://archinza.com" target="_blank" rel="noopener noreferrer" className="group inline-block">
            <Pill tone="soft" className="transition-colors group-hover:bg-brand group-hover:text-white">
              <span className="h-2 w-2 rounded-full bg-brand group-hover:bg-white" />
              Head of Product at <span className="underline decoration-brand/40 underline-offset-2">Archinza</span>
              <ArrowUpRight size={14} />
            </Pill>
          </a>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.03em] text-ink md:text-6xl lg:text-[clamp(2.75rem,6.6vh,4.5rem)]"
        >
          In the age of AI, anyone can build a product.
          <span className="mt-3 block text-ink-soft">
            The real game is getting people to <Mark>keep using it.</Mark>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft lg:mt-[2.5vh]"
        >
          Hi, I&apos;m Rohit. I trained as an architect, where a building only works if people
          want to live in it. I build products the same way. When a product works on paper but
          people don&apos;t stick, I find out why and turn it into something they rely on.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-8 flex flex-wrap items-center gap-3 lg:mt-[3.5vh]"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-brand"
          >
            See the work
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            Say hi
          </a>
        </motion.div>
      </div>

      {/* Scene: a connected web of the people I build for */}
      <div className="px-6 sm:px-10">
        <PeopleWeb />
      </div>
    </div>
  </section>

  </>
);

export default Hero;
