"use client";

// Personal persona content. First-person, warm, human. Placeholder copy —
// swap interests, photos, and the story for the real you.

import { motion } from "framer-motion";
import { Heart, Compass, ArrowUpRight } from "@/components/ui/icons";

const interests = [
  "Sketching",
  "Architecture photography",
  "Gaming",
  "Travel",
  "Reading",
  "Coffee",
  "Music",
  "Tinkering with 3D",
];

const Personal = () => {
  return (
    <section
      id="personal"
      className="flex w-full justify-center px-6 py-20 md:px-10 md:py-28"
    >
      <div className="w-full max-w-6xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-paper">
            <Heart size={14} /> The Person
          </span>
          <h2 className="font-display font-medium tracking-tight mt-4 text-2xl text-ink md:text-3xl lg:text-4xl">
            Off the <span className="text-brand">clock.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-soft md:text-base">
            Originally from Kanpur, UP. Placeholder: a few words about who I am
            beyond the work — what I love, what keeps me curious, and what I do
            when I&apos;m not building.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Story card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-black/5 bg-paper-200 p-8"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-paper">
              <Compass size={22} />
            </div>
            <h3 className="text-lg font-semibold text-ink">
              A Kanpur kid, still exploring
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Placeholder: the values that drive me, how I got curious about
              spaces and people, and the throughline between everything I make.
              Replace with your real story — this is the warm, human bit.
            </p>
          </motion.div>

          {/* Interests card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-black/5 bg-paper-200 p-8"
          >
            <h3 className="text-lg font-semibold text-ink">
              Things I love
            </h3>
            <p className="mt-2 text-sm text-ink-soft">
              Placeholder interests — swap for the real ones.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {interests.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-black/10 bg-paper px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-brand hover:text-ink md:text-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            Say hi <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Personal;
