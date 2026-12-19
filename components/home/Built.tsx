"use client";

// "What I've built": founding team of 2 startups (Archinza, ArchiVoice) and
// one community of 130k+. Replaces the old metrics strip + How I work.

import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { motion } from "framer-motion";
import { Mark, NotchedPhoto, Reveal } from "./kit";

const faces = ["architect", "student", "homeowner", "vendor", "customer", "cafe-owner", "agency", "safety-lead"];

const AvatarCloud = () => (
  <div className="flex items-center">
    <div className="flex -space-x-3">
      {faces.map((f, i) => (
        <motion.span
          key={f}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.06 }}
          className="relative h-11 w-11 overflow-hidden rounded-full ring-[3px] ring-paper-200 sm:h-12 sm:w-12"
        >
          <Image src={`/people/faces/${f}.jpg`} alt="" fill sizes="48px" className="object-cover" />
        </motion.span>
      ))}
    </div>
    <span className="-ml-3 flex h-11 items-center rounded-full bg-brand px-4 text-sm font-semibold text-white ring-[3px] ring-paper-200 sm:h-12">
      +130k
    </span>
  </div>
);

const Stat = ({ v, l, dark = false }: { v: string; l: string; dark?: boolean }) => (
  <div>
    <div className={`text-3xl font-semibold tracking-tight ${dark ? "text-white" : "text-ink"}`}>{v}</div>
    <div className={`text-sm ${dark ? "text-white/60" : "text-ink/60"}`}>{l}</div>
  </div>
);

const Built = () => (
  <section id="built" className="w-full bg-white px-5 py-20 md:px-10 md:py-28">
    <div className="mx-auto max-w-7xl">
      <Reveal className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
          Two startups from day one. <Mark>One community of 130k+.</Mark>
        </h2>
        <p className="text-lg leading-relaxed text-ink-soft lg:pb-2">
          I like the messy beginning, when nothing is decided yet and every choice shapes what
          the product becomes.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
        {/* Community */}
        <Reveal className="lg:col-span-7 lg:row-span-2">
          <article className="flex h-full flex-col overflow-hidden rounded-[36px] bg-paper-200 p-7 md:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full bg-white px-3 py-1 text-ink">Community</span>
              <span className="rounded-full bg-white px-3 py-1 text-ink">Co-founded at SPA Delhi</span>
            </div>
            <div className="mt-6 text-7xl font-semibold tracking-[-0.04em] text-ink md:text-8xl">130k+</div>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-ink-soft">
              Architects and designers across Asia, Europe and South America. It started as a
              student project during my B.Arch.
            </p>
            <div className="mt-7">
              <AvatarCloud />
            </div>

            <div className="relative mt-10 min-h-[240px] flex-1">
              <NotchedPhoto
                src="/people/workshop.jpg"
                alt="Students around a table sharing sketches and colour swatches"
                corner="tr"
                notch={[42, 30]}
                bg="#F4F4F1"
                className="absolute inset-0"
                sizes="(min-width: 1024px) 50vw, 90vw"
              />
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                {["Content", "Competitions", "Workshops", "Mentoring"].map((t) => (
                  <span key={t} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink shadow-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </Reveal>

        {/* Archinza */}
        <Reveal delay={0.1} className="lg:col-span-5">
          <article className="relative h-full overflow-hidden rounded-[36px] bg-[#CDE6DC] p-7 md:p-9">
            <div className="relative z-10 max-w-[62%]">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">Founding team · Head of Product</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
                <a href="https://archinza.com" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-brand">
                  Archinza
                  <ArrowUpRight size={22} className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </h3>
              <a href="https://archinza.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink/60 underline underline-offset-2 hover:text-brand">
                archinza.com
              </a>
              <p className="mt-3 leading-relaxed text-ink/70">
                Took the product from 0 to 1 and built the team of 6 that runs it.
              </p>
              <div className="mt-6 flex gap-8">
                <Stat v="0→1" l="product" />
                <Stat v="6" l="team I built" />
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 h-[115%] w-[46%]">
              <Image
                src="/AskSearch.png"
                alt="Archinza's Ask & Search on WhatsApp: a user asks for affordable wall-art materials"
                fill
                sizes="300px"
                className="object-contain object-bottom"
              />
            </div>
          </article>
        </Reveal>

        {/* ArchiVoice */}
        <Reveal delay={0.2} className="lg:col-span-5">
          <article className="h-full rounded-[36px] bg-av p-7 text-white md:p-9">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60">Co-founder</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight">ArchiVoice</h3>
            <p className="mt-3 leading-relaxed text-white/70">
              Turned the community into B2B software that design agencies use to run online
              competitions.
            </p>
            <div className="mt-6 flex gap-8">
              <Stat dark v="20+" l="competitions" />
              <Stat dark v="400+" l="participants" />
            </div>
          </article>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Built;
