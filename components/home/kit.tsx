"use client";

// Scene kit — the visual language from Rohit's own product work
// (JioZone / JioCX EasyPhone / Archinza heroes): real people in notched
// photo frames, floating UI cards and chat bubbles, dashed purple connectors.

import Image from "next/image";
import { motion } from "framer-motion";
import { CSSProperties, ReactNode } from "react";

/* ---------- motion ---------- */

export const Reveal = ({
  children,
  delay = 0,
  className = "",
  y = 20,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/** A UI card that fades into place once, then stays still. */
export const Float = ({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    className={`absolute ${className}`}
    style={style}
  >
    {children}
  </motion.div>
);

/* ---------- notched photo ---------- */

type Corner = "tl" | "tr" | "bl" | "br";

/**
 * Photo in a rounded frame with one corner "bitten out" (inverted-radius
 * notch), like the frames in Rohit's JioCX visuals. `bg` must match the
 * colour behind the frame.
 */
export const NotchedPhoto = ({
  src,
  alt,
  corner = "tl",
  notch = [38, 26], // % width, % height of the notch
  radius = 28,
  bg = "#FFFFFF",
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  position = "center",
}: {
  src: string;
  alt: string;
  corner?: Corner;
  notch?: [number, number];
  radius?: number;
  bg?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  position?: string;
}) => {
  const [nw, nh] = notch;
  const r = radius;
  const h = corner[0] === "t" ? "top" : "bottom";
  const v = corner[1] === "l" ? "left" : "right";
  const oppH = h === "top" ? "bottom" : "top";
  const oppV = v === "left" ? "right" : "left";
  // Gradient origin for the inverse corners: the side facing away from the notch.
  const grad = (atX: string, atY: string) =>
    `radial-gradient(circle at ${atX} ${atY}, transparent ${r - 0.5}px, ${bg} ${r}px)`;

  return (
    <div className={`${/\babsolute\b/.test(className) ? "" : "relative"} ${className}`}>
      <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: r }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      {/* the bite */}
      <div
        className="absolute"
        style={{
          [h]: -1,
          [v]: -1,
          width: `calc(${nw}% + 1px)`,
          height: `calc(${nh}% + 1px)`,
          background: bg,
          [`border${oppH === "bottom" ? "Bottom" : "Top"}${oppV === "right" ? "Right" : "Left"}Radius`]: r,
        }}
      />
      {/* inverse corner beside the bite (along the edge) */}
      <div
        className="absolute"
        style={{
          [h]: 0,
          [v]: `${nw}%`,
          width: r,
          height: r,
          background: grad(oppV === "right" ? "100%" : "0%", oppH === "bottom" ? "100%" : "0%"),
        }}
      />
      {/* inverse corner below/above the bite */}
      <div
        className="absolute"
        style={{
          [h]: `${nh}%`,
          [v]: 0,
          width: r,
          height: r,
          background: grad(oppV === "right" ? "100%" : "0%", oppH === "bottom" ? "100%" : "0%"),
        }}
      />
    </div>
  );
};

/* ---------- chat ---------- */

export const Bubble = ({
  who,
  children,
  side = "left",
  tone = "white",
  time,
  className = "",
}: {
  who?: string;
  children: ReactNode;
  side?: "left" | "right";
  tone?: "white" | "green" | "brand" | "ink";
  time?: string;
  className?: string;
}) => {
  const tones = {
    white: "bg-white text-ink",
    green: "bg-[#DCF8C6] text-ink",
    brand: "bg-brand text-white",
    ink: "bg-ink text-white",
  };
  return (
    <div
      className={`max-w-[13.5rem] rounded-2xl px-3.5 py-2.5 text-[13px] sm:max-w-[17rem] sm:px-4 sm:py-3 sm:text-[15px] leading-snug shadow-[0_8px_30px_-10px_rgba(0,0,0,0.25)] ${
        tones[tone]
      } ${side === "right" ? "rounded-br-md" : "rounded-bl-md"} ${className}`}
    >
      {who && (
        <p className={`mb-1 text-[11px] font-semibold uppercase tracking-wide ${tone === "white" || tone === "green" ? "text-brand" : "text-white/70"}`}>
          {who}
        </p>
      )}
      {children}
      {time && <p className="mt-1 text-right text-[10px] opacity-50">{time}</p>}
    </div>
  );
};

/* ---------- connectors ---------- */

/** Dashed line drawn in a 0–100 box stretched over its parent. */
export const Dashed = ({
  d,
  color = "#6D17CE",
  className = "",
}: {
  d: string;
  color?: string;
  className?: string;
}) => (
  <svg
    className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden
  >
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2.5}
      strokeDasharray="8 8"
      vectorEffect="non-scaling-stroke"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: "easeInOut", delay: 0.3 }}
    />
  </svg>
);

/* ---------- labels ---------- */

export const Pill = ({
  children,
  tone = "brand",
  className = "",
}: {
  children: ReactNode;
  tone?: "brand" | "ink" | "white" | "soft";
  className?: string;
}) => {
  const tones = {
    brand: "bg-brand text-white",
    ink: "bg-ink text-white",
    white: "bg-white text-ink shadow-[0_8px_30px_-12px_rgba(0,0,0,0.3)]",
    soft: "bg-brand-soft text-brand",
  };
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
};

/** Highlighter mark that sweeps in. */
export const Mark = ({ children }: { children: ReactNode }) => (
  <span className="relative inline-block whitespace-nowrap">
    <motion.span
      aria-hidden
      className="absolute inset-x-[-0.15em] bottom-[0.08em] top-[0.45em] -z-0 origin-left rounded-sm bg-mark"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
    />
    <span className="relative">{children}</span>
  </span>
);

/** A small white "UI card" with a big number. */
export const StatCard = ({
  value,
  label,
  className = "",
}: {
  value: string;
  label: string;
  className?: string;
}) => (
  <div className={`rounded-2xl bg-white px-5 py-4 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.3)] ${className}`}>
    <div className="text-3xl font-semibold tracking-tight text-ink">{value}</div>
    <div className="mt-0.5 text-xs text-ink-soft">{label}</div>
  </div>
);
