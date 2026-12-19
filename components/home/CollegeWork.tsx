// College work from Rohit's B.Arch years. Carried over from the old homepage
// (components/wobbleCardDemo.tsx): same projects, images and Behance links.

import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { Mark, Reveal } from "./kit";

type Project = {
  title: string;
  note: string;
  brief: string;
  img: string;
  href?: string;
  wide?: boolean;
};

const projects: Project[] = [
  {
    title: "Sports Complex, Dwarka",
    note: "B.Arch thesis · sports academy + urban park",
    brief:
      "India has a billion people but wins few international medals. My thesis gave athletes a world-class sports academy, and instead of walling sport off in its own zone, opened it into the city as a park the whole neighbourhood can use. It was designed to serve every part of the sports community and to pay for itself.",
    img: "/thesis.png",
    href: "https://www.behance.net/gallery/128381985/Sports-Urban-Design",
    wide: true,
  },
  {
    title: "Jewar International Airport",
    note: "4th-year project · INSDAG competition entry",
    brief:
      "A terminal for the international airport AAI proposed at Jewar. It was my fourth-year academic project, and I also entered it in INSDAG's steel design competition.",
    img: "/conclast.png",
    href: "https://www.behance.net/gallery/130547369/Conclast-Jewar-International-Airport-Design",
  },
  {
    title: "Learning Drive for the Visually Impaired",
    note: "Product design · accessibility",
    brief:
      "An affordable learning device for visually impaired people. It helps them plan their work and learn Braille shorthand stenography, a skill that opens up jobs, so they can feel more confident and independent.",
    img: "/blind.png",
    href: "https://www.behance.net/gallery/130195191/Learning-Drive-for-Visually-Impaired",
  },
  {
    title: "Flip: Play: Release",
    note: "IIT Kanpur thesis · game design",
    brief:
      "A game for millennials that makes stress relief fun by turning everyday challenges into play.",
    img: "/gamee.png",
    wide: true,
  },
];

const Card = ({ p }: { p: Project }) => {
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-paper-200 md:aspect-auto md:h-[340px]">
        <Image
          src={p.img}
          alt={p.title}
          fill
          sizes={p.wide ? "(min-width: 768px) 60vw, 90vw" : "(min-width: 768px) 40vw, 90vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div>
          <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
          <p className="mt-0.5 text-sm font-medium text-brand">{p.note}</p>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">{p.brief}</p>
        </div>
        {p.href && (
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-paper-200 px-3 py-1 text-xs font-medium text-ink transition-colors group-hover:bg-ink group-hover:text-white">
            Behance <ArrowUpRight size={12} />
          </span>
        )}
      </div>
    </>
  );

  const cls = "group block";
  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
};

const CollegeWork = () => (
  <section id="college" className="w-full bg-white px-5 py-24 md:px-10 md:py-32">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
          Where the <Mark>habit started.</Mark>
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Architecture at SPA Delhi, User Experience Design at IIT Kanpur. A building only works if people want to
          be in it, and a product only works if people keep coming back. These projects taught me to start with the people, not the drawing.
          Then to keep watching how they use it, and let the design grow with them.
        </p>
        <a
          href="https://www.behance.net/gallery/128407505/Architecture-Portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand"
        >
          See my full architecture portfolio on Behance
          <ArrowUpRight size={14} />
        </a>
      </Reveal>

      <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-5">
        {projects.map((p) => (
          <Reveal key={p.title} className={p.wide ? "md:col-span-3" : "md:col-span-2"}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default CollegeWork;
