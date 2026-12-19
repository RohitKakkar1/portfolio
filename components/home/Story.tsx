"use client";

import { ArrowUpRight } from "@/components/ui/icons";
import { Reveal } from "./kit";

const chapters = [
  { when: "Kanpur", title: "Where it starts", text: "Grew up in Kanpur, Uttar Pradesh. That is where the curiosity started." },
  { when: "SPA Delhi · B.Arch", title: "Architecture", text: "Learned to design for how people actually live. Co-founded ArchiVoice here." },
  { when: "IIT Kanpur · M.Des", title: "UX Design", text: "Gave the instinct a method: research, synthesis, testing with real people." },
  { when: "Jio Platforms", title: "Product design at scale", text: "Designed enterprise SaaS and learned to measure what design changes." },
  { when: "Archinza · now", title: "Head of Product", text: "Own the product and a team of 6. Build fast with AI, decide with users." },
];

const builds = [
  { label: "Data Science, Visually", sub: "A course I made", href: "/courses/data-science" },
  { label: "The Data of Happiness", sub: "A scrolling data story", href: "/data-science/projects/world-happiness" },
  { label: "3D lab", sub: "React Three Fiber experiments", href: "/ux-projects" },
];

const Story = () => (
  <section id="story" className="w-full bg-paper-200 px-5 py-24 md:px-10 md:py-32">
    <div className="mx-auto max-w-7xl">
      <Reveal className="max-w-3xl">
        <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
          From Kanpur, to designing buildings, to designing products.
        </h2>
      </Reveal>

      {/* Horizontal path */}
      <div className="relative mt-16">
        <div className="absolute left-0 right-0 top-[18px] hidden border-t-2 border-dashed border-brand/40 lg:block" />
        <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
          {chapters.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <li className="relative">
                <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand bg-paper-200 text-sm font-semibold text-brand">
                  {i + 1}
                </span>
                <p className="mt-5 text-sm text-ink-faint">{c.when}</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* Still building */}
      <Reveal className="mt-24">
        <div className="grid gap-8 rounded-[36px] bg-white p-7 md:p-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h3 className="text-3xl font-semibold tracking-tight text-ink">I still build with my own hands.</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              I taught myself data science, front-end and React Three Fiber, and built this site
              myself. A few things I&apos;ve made:
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {builds.map((b) => (
              <li key={b.href}>
                <a
                  href={b.href}
                  className="group flex h-full flex-col justify-between rounded-3xl bg-paper-200 p-5 transition-colors hover:bg-brand hover:text-white"
                >
                  <ArrowUpRight size={20} className="self-end opacity-60" />
                  <div className="mt-10">
                    <p className="font-semibold">{b.label}</p>
                    <p className="text-sm opacity-70">{b.sub}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Story;
