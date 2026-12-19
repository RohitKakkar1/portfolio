"use client";

// Hero visual: a connected web of the people Rohit has built for.
// Rohit sits in the middle. One person at a time "speaks" (their line lights
// up, their words appear) and Rohit replies with what he built, in the chat below.
// Listen → build, as a picture. Quotes are paraphrased from his research.

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const people: {
  img: string;
  role: string;
  quote: string;
  reply: string;
  x: number; // % position
  y: number;
  size: number; // px
}[] = [
  { img: "architect", role: "Architect", quote: "Onboarding took 20 minutes. I gave up halfway.", reply: "So we rebuilt it. Onboarding now takes 2 minutes.", x: 20, y: 20, size: 78 },
  { img: "homeowner", role: "Homeowner", quote: "I just want to ask in plain words, not fill filters.", reply: "Now you just ask. Search success went up 40%.", x: 80, y: 17, size: 70 },
  { img: "vendor", role: "Material vendor", quote: "How do architects even find my products?", reply: "We made discovery 60% faster.", x: 93, y: 52, size: 62 },
  { img: "cafe-owner", role: "Café owner", quote: "Free Wi-Fi is nice. Will guests come back?", reply: "We designed for the return visit. Retention up 38%.", x: 77, y: 85, size: 74 },
  { img: "safety-lead", role: "Safety lead", quote: "In a fire I have seconds, not minutes.", reply: "One alert reaches everyone in seconds. NPS up 40%.", x: 45, y: 90, size: 60 },
  { img: "student", role: "Design student", quote: "Can someone look at my portfolio?", reply: "We built a 130k+ community where someone will.", x: 13, y: 80, size: 68 },
  { img: "customer", role: "Jio customer", quote: "I'm stuck. How does this dashboard work?", reply: "We made walkthrough videos. Learning up 40%.", x: 5, y: 48, size: 58 },
  { img: "agency", role: "Design agency", quote: "Running competitions over email is chaos.", reply: "We built software for it. 20+ competitions run.", x: 50, y: 4, size: 56 },
];

// Peer links that make it a web, not a star.
const peers: [number, number][] = [
  [0, 7], [7, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [0, 5], [1, 3],
];

const C = { x: 50, y: 50 };

const curve = (a: { x: number; y: number }, b: { x: number; y: number }, bend = 0.12) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  // perpendicular offset for a gentle curve
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return `M ${a.x} ${a.y} Q ${mx - dy * bend} ${my + dx * bend} ${b.x} ${b.y}`;
};

const PeopleWeb = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % people.length), 4200);
    return () => clearInterval(t);
  }, []);

  const p = people[active];

  return (
    <div className="mx-auto w-full max-w-[600px] select-none lg:max-w-[min(600px,calc(100svh_-_300px))]">
    <div className="relative aspect-square w-full">
      {/* lines */}
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {peers.map(([a, b]) => (
          <path
            key={`${a}-${b}`}
            d={curve(people[a], people[b], 0.08)}
            fill="none"
            stroke="#6D17CE"
            strokeOpacity={0.14}
            strokeWidth={1.5}
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {people.map((q, i) => (
          <path
            key={q.img}
            d={curve(C, q)}
            fill="none"
            stroke="#6D17CE"
            strokeOpacity={i === active ? 0 : 0.35}
            strokeWidth={2}
            strokeDasharray="6 7"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {/* the line that's "talking" */}
        <motion.path
          key={`active-${active}`}
          d={curve(p, C, -0.12)}
          fill="none"
          stroke="#6D17CE"
          strokeWidth={0.55}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        />
      </svg>

      {/* people */}
      {people.map((q, i) => {
        const on = i === active;
        return (
          <button
            key={q.img}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            aria-label={`${q.role}: ${q.quote}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none"
            style={{ left: `${q.x}%`, top: `${q.y}%`, width: q.size, height: q.size }}
          >
            <span
              className={`absolute inset-0 rounded-full transition-all duration-300 ${
                on ? "scale-[1.18] bg-brand" : "scale-100 bg-white"
              }`}
            />
            <span className="absolute inset-[3px] overflow-hidden rounded-full bg-paper-200">
              <Image src={`/people/faces/${q.img}.jpg`} alt="" fill sizes="80px" className="object-cover" />
            </span>
            <span
              className={`absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium transition-colors ${
                on ? "text-brand" : "text-ink-faint"
              }`}
            >
              {q.role}
            </span>
          </button>
        );
      })}

      {/* Rohit in the centre */}
      <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <div className="relative h-24 w-24 rounded-full bg-brand p-[4px] shadow-[0_0_0_10px_rgba(109,23,206,0.12)] sm:h-28 sm:w-28">
          <span className="relative block h-full w-full overflow-hidden rounded-full bg-white">
            <Image src="/people/rohit.jpg" alt="Rohit Kakkar" fill priority sizes="112px" className="scale-[1.12] object-cover" />
          </span>
        </div>
        <p className="mt-2 rounded-full bg-white/90 px-2 text-xs font-semibold text-ink">Me, listening</p>
      </div>
    </div>

    {/* the conversation */}
    <div className="relative mt-10 min-h-[148px] lg:mt-[3vh] rounded-[28px] bg-paper-200 p-4 sm:p-5" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="space-y-2.5"
        >
          <div className="flex items-end gap-2.5">
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
              <Image src={`/people/faces/${p.img}.jpg`} alt="" fill sizes="32px" className="object-cover" />
            </span>
            <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-[14px] leading-snug text-ink shadow-sm">
              <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wide text-brand">{p.role}</span>
              {p.quote}
            </div>
          </div>
          <div className="flex items-end justify-end gap-2.5">
            <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-[14px] leading-snug text-white">
              {p.reply}
            </div>
            <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-brand">
              <Image src="/people/rohit.jpg" alt="" fill sizes="32px" className="scale-[1.12] object-cover" />
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
    </div>
  );
};

export default PeopleWeb;
