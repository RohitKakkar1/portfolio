"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { contact } from "@/data/profile";

const links = [
  { name: "Built", href: "#built" },
  { name: "Work", href: "#work" },
  { name: "Story", href: "#story" },
  { name: "Contact", href: "#contact" },
];

const SiteNav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        className={`mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full px-3 pl-5 transition-all duration-300 ${
          scrolled ? "bg-white/90 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.2)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-ink">
          <span className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-brand"><Image src="/people/rohit.jpg" alt="" fill sizes="36px" className="scale-[1.12] object-cover" /></span>
          Rohit Kakkar
        </a>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-paper-200 hover:text-ink">
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={contact.resume}
            className="ml-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
};

export default SiteNav;
