"use client";

// Persona chooser shown right after the hero. The visitor picks which side of
// Rohit to explore — Professional / Educator / Personal — and the page shows
// that content. `active` + `onChange` are controlled by the page.
// Restyled 2026-12 for the light editorial look.

import { Briefcase, GraduationCap, Heart, IconProps } from "@/components/ui/icons";

export type Persona = "professional" | "educator" | "personal";

const options: {
  id: Persona;
  label: string;
  desc: string;
  icon: (p: IconProps) => JSX.Element;
}[] = [
  { id: "professional", label: "My work", desc: "For hiring teams", icon: Briefcase },
  { id: "educator", label: "Teaching", desc: "For learners", icon: GraduationCap },
  { id: "personal", label: "Me", desc: "The person behind it", icon: Heart },
];

const ExploreChooser = ({
  active,
  onChange,
}: {
  active: Persona;
  onChange: (p: Persona) => void;
}) => {
  return (
    <section id="explore" className="w-full px-5 pb-6 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-ink-soft">What brings you here?</p>
        <div
          role="tablist"
          aria-label="Choose what to explore"
          className="inline-flex flex-wrap gap-1 rounded-full border border-ink/10 bg-paper-200 p-1"
        >
          {options.map((o) => {
            const Icon = o.icon;
            const isActive = active === o.id;
            return (
              <button
                key={o.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onChange(o.id)}
                title={o.desc}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all ${
                  isActive ? "bg-ink text-paper shadow-sm" : "text-ink-soft hover:text-ink"
                }`}
              >
                <Icon size={16} />
                {o.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExploreChooser;
