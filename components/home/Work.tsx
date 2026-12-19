"use client";

// Selected work. Metrics are from Rohit's resume (PORTFOLIO_TRACKER.md §8).
// Product visuals are Rohit's own designs from /public.

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "@/components/ui/icons";
import { Mark, Reveal } from "./kit";

const Meta = ({ items, dark = false }: { items: string[]; dark?: boolean }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((t) => (
      <span
        key={t}
        className={`rounded-full px-3 py-1 text-xs font-medium ${
          dark ? "bg-white/10 text-white/80" : "bg-white/70 text-ink"
        }`}
      >
        {t}
      </span>
    ))}
  </div>
);

/* ---------------- Archinza ---------------- */

const archinzaMetrics = [
  { v: "700", l: "businesses onboarded", big: true },
  { v: "2,100", l: "active users", big: true },
  { v: "~90%", l: "faster onboarding" },
  { v: "2.5×", l: "activation" },
  { v: "+40%", l: "search success" },
];

const archinzaSlides = [
  {
    src: "/work/archinza-project-owners.png",
    label: "For homeowners",
    alt: "A homeowner on her phone, asking Archinza on WhatsApp for planter brands and getting recommendations",
  },
  {
    src: "/work/archinza-professionals.png",
    label: "For professionals",
    alt: "A designer with material samples, using Archinza to find sustainable materials, courses, events and jobs",
  },
  {
    src: "/work/archinza-businesses.png",
    label: "For businesses",
    alt: "A furniture maker checking his Archinza business profile and how many architects viewed it",
  },
];

const ArchinzaCarousel = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % archinzaSlides.length), 4500);
    return () => clearTimeout(t);
  }, [i, paused]);

  const slide = archinzaSlides[i];

  return (
    <div
      className="flex flex-col lg:-mr-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-h-[340px] flex-1 md:min-h-[520px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Archinza screens">
        {archinzaSlides.map((s, n) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              n === i ? "bg-ink text-white" : "bg-white/60 text-ink/70 hover:bg-white"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
};

const Archinza = () => (
  <article className="overflow-hidden rounded-[36px] bg-archinza">
    <div className="grid gap-10 p-7 md:p-12 lg:grid-cols-[1fr_1.25fr] lg:gap-4 lg:p-16">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Meta items={["Archinza", "Head of Product", "Team of 6", "Now"]} />
          <a
            href="https://archinza.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-brand"
          >
            archinza.com
            <ArrowUpRight size={12} />
          </a>
          <a
            href="https://business.archinza.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-brand"
          >
            business.archinza.com
            <ArrowUpRight size={12} />
          </a>
        </div>
        <h3 className="mt-6 text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink md:text-5xl">
          I joined a product nobody was converting on. So I went and met the people it was built for.
        </h3>

        <div className="mt-10 space-y-7">
          <div>
            <p className="text-sm font-semibold text-ink">What I found</p>
            <p className="mt-1.5 leading-relaxed text-ink/70">
              Nobody had interviewed a real user. The flows were long, the tone was technical,
              and onboarding took 20 minutes. Almost nobody finished.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">What I did</p>
            <p className="mt-1.5 leading-relaxed text-ink/70">
              I interviewed architects, designers and firms, re-scoped the product around what they
              needed, and rebuilt onboarding as an automated, interactive 2-minute flow. Then I shipped
              &ldquo;Ask &amp; Search&rdquo;: people ask in plain words and AI agents find the right
              studio, vendor or material. I built the team of 6 that ships it, and with Claude in our
              workflow, work that took months now takes weeks.
            </p>
          </div>
        </div>
      </div>

      <ArchinzaCarousel />
    </div>

    <div className="grid grid-cols-2 gap-px bg-ink/10 md:grid-cols-4 lg:grid-cols-5">
      {archinzaMetrics.map((m) => (
        <div key={m.l} className={`p-6 md:p-7 ${"big" in m ? "bg-white/55" : "bg-archinza"}`}>
          <div className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{m.v}</div>
          <div className="mt-1 text-sm text-ink/60">{m.l}</div>
        </div>
      ))}
    </div>
  </article>
);

/* ---------------- Jio ---------------- */

const Jio = () => (
  <div>
    <Reveal className="mb-10 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
      <div>
        <Meta items={["Jio Platforms", "UX / Product Designer"]} />
        <h3 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink md:text-5xl">
          Designing for people who are in a hurry, or in danger.
        </h3>
      </div>
      <p className="text-lg leading-relaxed text-ink-soft lg:pb-2">
        Enterprise doesn&apos;t mean impersonal. Someone joining café Wi-Fi, or getting an
        evacuation alert, has seconds to understand what&apos;s going on.
      </p>
    </Reveal>

    <div className="grid gap-6 lg:grid-cols-2">
      {/* JioCX Alerts */}
      <Reveal>
        <article className="flex h-full flex-col overflow-hidden rounded-[36px] bg-jio text-white">
          <div className="relative aspect-[730/632] max-h-[360px] w-full">
            <Image
              src="/JioAlerts2.png"
              alt="JioCX Alerts: an emergency voice call telling workers to evacuate, with press-1 safety check-ins"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-left"
            />
          </div>
          <div className="flex flex-1 flex-col p-7 md:p-10">
            <p className="text-sm font-semibold text-white/60">JioCX Alerts</p>
            <h4 className="mt-2 text-2xl font-semibold leading-snug md:text-3xl">
              When every second counts, the design can&apos;t make you think.
            </h4>
            <p className="mt-3 flex-1 leading-relaxed text-white/70">
              Emergency communication that helps organisations reach every employee in a crisis.
              I led the research and designed both sides: the admin console and what employees
              receive. It launched with enterprise clients.
            </p>
            <div className="mt-8 flex items-end gap-3">
              <span className="text-5xl font-semibold tracking-tight">+40%</span>
              <span className="pb-1.5 text-sm text-white/60">Net Promoter Score</span>
            </div>
          </div>
        </article>
      </Reveal>

      {/* JioZone */}
      <Reveal delay={0.1}>
        <article className="flex h-full flex-col overflow-hidden rounded-[36px] bg-jio-mustard text-ink">
          <div className="relative aspect-[730/632] max-h-[360px] w-full">
            <Image
              src="/JioZone2.png"
              alt="JioZone admin dashboard showing live users, bandwidth and user segments across cafés"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-left-top"
            />
          </div>
          <div className="flex flex-1 flex-col p-7 md:p-10">
            <p className="text-sm font-semibold text-ink/60">JioZone</p>
            <h4 className="mt-2 text-2xl font-semibold leading-snug md:text-3xl">
              Turning café Wi-Fi into a reason to come back.
            </h4>
            <p className="mt-3 flex-1 leading-relaxed text-ink/70">
              Jio was moving from managed Wi-Fi to Wi-Fi as a Service. I sat with venue owners,
              then designed the whole experience, from the guest login portal to the merchant
              dashboard.
            </p>
            <div className="mt-8 flex items-end gap-3">
              <span className="text-5xl font-semibold tracking-tight">+38%</span>
              <span className="pb-1.5 text-sm text-ink/60">customer retention</span>
            </div>
          </div>
        </article>
      </Reveal>
    </div>

    <Reveal>
      <div className="mt-6 grid gap-6 rounded-[36px] border border-ink/10 p-7 md:grid-cols-[1.4fr_1fr_1fr] md:items-center md:p-10">
        <div>
          <p className="text-sm font-semibold text-ink">Also at Jio: the JioCX YouTube channel</p>
          <p className="mt-2 leading-relaxed text-ink-soft">
            Customers kept getting stuck learning the product, so I led a small team to teach them
            with walkthrough videos.
          </p>
        </div>
        <div>
          <div className="text-4xl font-semibold tracking-tight text-ink">+30%</div>
          <div className="text-sm text-ink-soft">lead generation</div>
        </div>
        <div>
          <div className="text-4xl font-semibold tracking-tight text-ink">+40%</div>
          <div className="text-sm text-ink-soft">user learning</div>
        </div>
      </div>
    </Reveal>
  </div>
);

/* ---------------- Section ---------------- */

const Work = () => (
  <section id="work" className="w-full bg-white px-5 py-24 md:px-10 md:py-32">
    <div className="mx-auto max-w-7xl">
      <Reveal className="max-w-3xl">
        <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
          Where I&apos;ve done it. Same habit: <Mark>listen, then build.</Mark>
        </h2>
      </Reveal>

      <div className="mt-16 space-y-24 md:space-y-32">
        <Reveal><Archinza /></Reveal>
        <Jio />
      </div>
    </div>
  </section>
);

export default Work;
