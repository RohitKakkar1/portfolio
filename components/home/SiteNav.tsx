"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { contact } from "@/data/profile";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { name: "Work", href: "/work" },
  { name: "Academics", href: "/academics" },
  { name: "Me", href: "/me" },
];

const SiteNav = () => {
  const pathname = usePathname();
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
        className={`mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full px-2 pl-3 transition-all sm:px-3 sm:pl-5 duration-300 ${
          scrolled ? "bg-white/90 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.2)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-ink">
          <span className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-brand"><Image src="/people/rohit.jpg" alt="" fill sizes="36px" className="scale-[1.12] object-cover" /></span>
          <span className="hidden sm:inline">Rohit Kakkar</span>
        </Link>
        <div className="flex items-center gap-1">
          <ul className="flex items-center">
            {pages.map((p) => {
              const active = pathname === p.href;
              return (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-2 py-2 text-[13px] transition-colors sm:px-3 sm:text-sm md:px-4 ${
                      active
                        ? "bg-brand-soft font-medium text-brand"
                        : "text-ink-soft hover:bg-paper-200 hover:text-ink"
                    }`}
                  >
                    {p.name}
                  </Link>
                </li>
              );
            })}
            <li className="hidden md:block">
              <a href="#contact" className="rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-paper-200 hover:text-ink">
                Contact
              </a>
            </li>
          </ul>
          <a
            href={contact.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden rounded-full bg-ink px-3 py-2 text-sm sm:inline-block md:ml-2 md:px-4 font-medium text-white transition-colors hover:bg-brand"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
};

export default SiteNav;
