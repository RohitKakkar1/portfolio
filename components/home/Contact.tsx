"use client";

// Contact as a conversation: Rohit's message + quick-reply buttons.

import Image from "next/image";
import { motion } from "framer-motion";
import { contact } from "@/data/profile";

const replies = [
  { label: "Message me on LinkedIn", href: contact.linkedin, primary: true },
  { label: "Email me", href: `mailto:${contact.email}` },
  { label: "Download resume", href: contact.resume },
];

const msgs = [
  "Hey, thanks for scrolling all the way down 👋",
  "I'm open to senior product roles where talking to users is part of the job, not an afterthought.",
  "What are you building?",
];

const Contact = () => (
  <footer id="contact" className="w-full bg-white px-5 pb-10 pt-24 md:px-10 md:pt-32">
    <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-end">
      <h2 className="text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-ink md:text-7xl">
        Let&apos;s talk.
        <span className="block text-ink-faint">Like humans.</span>
      </h2>

      <div className="rounded-[32px] bg-paper-200 p-5 md:p-7">
        <div className="mb-5 flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-brand">
            <Image src="/people/rohit.jpg" alt="Rohit Kakkar" fill sizes="48px" className="scale-[1.12] object-cover" />
          </div>
          <div>
            <p className="font-semibold leading-tight text-ink">Rohit Kakkar</p>
            <p className="flex items-center gap-1.5 text-xs text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Head of Product · Archinza
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {msgs.map((m, i) => (
            <motion.div
              key={m}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.5 }}
              className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-[15px] leading-snug text-ink shadow-sm"
            >
              {m}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8 }}
          className="mt-6 flex flex-wrap justify-end gap-2"
        >
          {replies.map((r) => (
            <a
              key={r.label}
              href={r.href}
              {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                r.primary
                  ? "bg-brand text-white hover:bg-ink"
                  : "border border-brand/30 bg-white text-brand hover:border-brand"
              }`}
            >
              {r.label}
            </a>
          ))}
        </motion.div>
      </div>
    </div>

    <div className="mx-auto mt-24 flex max-w-7xl flex-col justify-between gap-2 border-t border-ink/10 pt-6 text-sm text-ink-faint md:flex-row">
      <span>© {new Date().getFullYear()} Rohit Kakkar</span>
      <span>Designed and built by me. Claude helped with the code; users shaped the rest.</span>
    </div>
  </footer>
);

export default Contact;
