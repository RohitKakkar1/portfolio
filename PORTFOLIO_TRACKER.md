# Portfolio Tracker

> Living document for Rohit Kakkar's portfolio. Source of truth for the story,
> pages, sections, components, content status, and roadmap.
> Update this whenever a page/section/asset changes.

Last updated: 2026-09-25

> Related: **`DATA_SCIENCE_COURSE.md`** — full curriculum for the "Data Science, Visually" course (`/courses/data-science`).

---

## 1. Who this is for (bio / facts)

- **Name:** Rohit Kakkar
- **From:** Kanpur, Uttar Pradesh, India
- **Architecture:** B.Arch — SPA Delhi (School of Planning and Architecture)
- **ArchiVoice:** Founded/built ArchiVoice — an architecture community of **~140k**
  (organised competitions, workshops; bridged students & professionals).
  Instagram: https://www.instagram.com/archi.voice/ (login-walled; needs user-provided
  metrics, founding year, mission, notable competitions/collabs). _(See Open Questions.)_
- **Masters:** M.Des (UX Design) — IIT Kanpur. Also studied data science + tech;
  learned front-end and **React Three Fibre** (this site is proof of that).
- **Jio Platforms:** Worked on CPaaS products. Two flagship projects:
  - **JioCX Zone** — public Wi-Fi + captive portal (cafes: retention + marketer personalization).
  - **JioCX Alerts** — multi-channel emergency notifications for employee safety / crisis response.
- **Archinza (archinza.com):** **Head of Product.**
  - First ~6 months building product *without* Claude.
  - Then drove the **entire product with Claude**.
  - Leads a **team of 6** across product, design, tech, and marketing — to launch and scale.

### Positioning (one-liner drafts — pick/refine)
- "Architect → UX → Product. I turn messy, ambiguous problems into products people love."
- "From designing spaces to designing products & data — now Head of Product at Archinza."

---

## 2. The Storyline (narrative spine)

### ⭐ Core principle — Rohit is the hero
The site is **Rohit's story**, not a brochure for Archinza/ArchiVoice/Jio. Every
chapter is first-person and about **what he did, built, grew, and learned** — his
role, decisions, leadership, and outcomes. Companies/products are the *stage*, not
the subject. ("I took Archinza 0→1 as Head of Product" — NOT "Archinza is a platform that…")

### 🧭 Core pitch (LOCKED 2026-12-19) — the thesis of the whole site
> "In the world of AI, creating products is easy. The real game is improving the product
> by **talking to users** and **adding real value**."
- The site must feel **human**: warm, first-person, plain language, real voices/quotes.
- Every chapter shows the loop: **listen to users → find the real problem → improve → measurable value.**
- **Rohit's method (important):** 1) **Ask** users. 2) If they can't tell you, **sit quietly and observe**. 3) **Analyze product usage**. Shown in `Built.tsx`.
- AI (Claude) is the tool that frees up time for users, **never the hero**.

### Locked decisions (2026-09-25)
- **Primary goal:** Build a **founder/builder brand** (personality-forward; opportunities, network, credibility).
- **Frame:** **Impact-first** — each chapter leads with an outcome/metric; strongest & most recent work up top (not strict chronology).
- **Through-line:** **"A builder & grower who understands people."** (mix of builder-across-disciplines + community/people-first.)
- **AI angle:** **One strong chapter** — featured inside the Archinza story, not the whole brand.

### Positioning (draft headlines — pick/refine)
- "I build and grow products & communities people love."
- "Builder & grower who understands people — architect by training, Head of Product by trade."

### Proposed homepage order (impact-first)
1. **Hero** — bold positioning + at-a-glance impact strip (140k community · products shipped · team of 6 · disciplines).
2. **About** — the thesis: builder & grower who understands people; disciplines shown via isometric cubes.
3. **Archinza (flagship)** — "Head of Product: took Archinza 0→1 and scaled with a team of 6." + AI-native chapter. → case study.
4. **ArchiVoice** — "Grew a 140k-strong architecture community." (the grower/people proof.) → optional deep page.
5. **Jio** — "Shipped CPaaS products at Jio." → JioCX Zone + JioCX Alerts case studies.
6. **Skills / disciplines** — architecture · UX · data · front-end/R3F.
7. **Technical proof** — this 3D site + data-science work (3D Work + Data Science sections).
8. **Academic** — SPA Delhi (B.Arch) + IIT Kanpur (M.Des).
9. **Contact** — founder-brand CTA + socials.

> Each chapter carries: an **impact headline** + the story beat + relevant **projects/skills**.

Status: **Frame locked. Copy = DRAFT pending real metrics (see §8).**

---

## 3. Tech stack

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS (custom colors: `purple #CBACF9`, `black-100 #000319`, `black-200`)
- framer-motion (animations), react-three-fiber + drei + rapier (3D)
- Internal icon set: `components/ui/icons.tsx` (no react-icons/@tabler on new work)
- Dev: `npm run dev` → http://localhost:3000

---

## 4. Sitemap / Pages

| Route | Purpose | Status |
|-------|---------|--------|
| `/` | Homepage (the story) | 🟡 In progress (redesign) |
| `/courses/data-science` | **Data Science course** landing (cover, purchase CTA, enrolment form, featured project + full curriculum) | 🟢 Built (Razorpay TBD; cover = placeholder) |
| `/data-science/projects/world-happiness` | **Flagship data story** — "The Data of Happiness" (55-step scrollytelling on the World Happiness Report; hist/rank/scatter/line/heatmap/importance/actual-vs-predicted) | 🟢 Built (representative WHR sample data) |
| `/data-science/kmeans` | **K-Means visual explainer** (r2d3-style pinned scrollytelling) | 🟢 Built |
| `/data-science/[slug]` | **All ~24 course lessons** (ScrollyLesson + LessonViz engine, registry-driven) + legacy project stubs | 🟢 All lessons built (visuals to enrich; locking TBD) |
| `/projects/jiocx-zone` | JioCX Zone case study | 🔴 Planned |
| `/projects/jiocx-alerts` | JioCX Alerts case study | 🔴 Planned |
| `/projects/archinza` | Archinza case study (Head of Product) | 🔴 Planned |
| `/ux-projects` | Existing 3D/UX experience | ⚪ Legacy (exists) |
| `/Projects` | Existing EcoSphere 3D project | ⚪ Legacy (exists) |
| `/a-friendly-detour` | Existing 3D office experience | ⚪ Legacy (exists) |
| `/apple-style-animation` | Existing MacBook scroll demo | ⚪ Legacy (exists) |
| `/slideshow` | Existing slideshow | ⚪ Legacy (exists) |

Legend: 🟢 done · 🟡 in progress · 🔴 planned · ⚪ legacy/exists

---

## 5a. Homepage — light editorial redesign (2026-12-19, CURRENT)

Palette in `tailwind.config.ts`: `paper` #F7F3EC · `ink` #1F1B16 · `clay` #B8562E. Font = **Outfit** everywhere (`font-display`/`font-sans`, set in `app/layout.tsx`) — free lookalike of Product Sans (proprietary, not allowed). Contact links + hero metrics live in `data/profile.ts` (placeholders: email, LinkedIn, resume PDF, book-a-call).

| # | Section | Component | Status |
|---|---------|-----------|--------|
| 1 | Nav | `home/SiteNav.tsx` | 🟢 |
| 2 | Hero (pitch + week-one notes + metric strip) | `home/HeroEditorial.tsx` | 🟢 |
| 3 | Persona chooser (My work / Teaching / Me) | `sections/ExploreChooser.tsx` (restyled) | 🟢 |
| P1 | How I work (listen → real problem → cut → measure) | `home/HowIWork.tsx` | 🟢 |
| P2 | Selected work: Archinza · Jio · ArchiVoice | `home/Work.tsx` | 🟢 (visuals = placeholders; case-study links "coming soon") |
| P3 | How I got here + things I build | `home/Story.tsx` | 🟢 (portrait placeholder) |
| E/PR | Educator / Personal | `sections/Educator.tsx`, `sections/Personal.tsx` | 🟡 re-coloured only; copy still placeholder |
| 4 | Contact | `home/Contact.tsx` | 🟡 links are placeholders |

Removed from homepage (files kept): `Hero3D`, `WhatIDo`, `ProfessionalSpace`, `ThreeDProjects`, `DataScienceProjects`, `Footer`, `FloatingNav`, Academic block.

## 5. Homepage sections (previous version — superseded by 5a)

**Architecture: persona-driven.** Hero → **ExploreChooser** (Professional / Educator /
Personal) → the chosen persona's content → Contact. About section was **removed**
(redundant with the hero). State lives in `app/page.tsx` (`persona`), content swaps
via `AnimatePresence`. Nav: **Explore · Contact**.

| # | Section | Component | Persona | Status |
|---|---------|-----------|---------|--------|
| 1 | Hero | `sections/Hero3D.tsx` | all | 🟢 Built — positioning + impact strip + educator CTA (metrics placeholder) |
| 2 | Explore chooser | `sections/ExploreChooser.tsx` | all | 🟢 Built — 3 persona buttons, default = Professional |
| P1 | What I do | `sections/WhatIDo.tsx` | Professional | 🟢 Built — project grid (4 crafts) + skill chips (Flip link + DS project TBD) |
| P2 | Professional Space (tabbed) | `sections/ProfessionalSpace.tsx` → `Archinza` / `JioStory`+`JioWobble` / `ArchiVoiceStory`+`ArchiVoice` | Professional | 🟢 Built — tabs Archinza · Jio · ArchiVoice (metrics `[X]`) |
| P3 | Technical proof | `sections/ThreeDProjects.tsx` + `DataScienceProjects.tsx` | Professional | 🟢 Built (placeholder) |
| P4 | Academic | `Word` + `wobbleCardDemo.tsx` | Professional | 🟡 "Where I trained"; cards need real content |
| E1 | Educator | `sections/Educator.tsx` | Educator | 🟢 Built — teaching/mentorship (placeholder metrics + offerings) |
| PR1 | Personal | `sections/Personal.tsx` | Personal | 🟢 Built — Kanpur story + interests (placeholder) |
| 3 | Contact | `Footer.tsx` + `signup-form-demo.tsx` | all | 🟡 Real email + socials TBD |

> Unused now: `sections/About.tsx`, `sections/Skills.tsx` (merged/removed) — kept in repo but not imported.

---

## 6. Component inventory (new/edited in redesign)

- `sections/Hero3D.tsx` — lazy 3D hero (physics city) + overlay CTAs
- `sections/About.tsx` — staggered reveal, animated stat counters, fact chips
- `ui/AnimatedImages.jsx` — 3 isometric `SkillCube`s, scroll-driven collide
- `ui/SkillCube.tsx` — flattened isometric (30°) slab, words on faces (orthographic)
- `sections/Skills.tsx` — 3 discipline cards
- `sections/ThreeDProjects.tsx` — single 100vh 3D work section
- `sections/DataScienceProjects.tsx` — DS project cards
- `sections/Archinza.tsx` — Archinza feature panel
- `ui/icons.tsx` — internal SVG icon set

---

## 7. Storytelling references (researched)

- The Product Folks — PM portfolio step-by-step (cohesive narrative)
- Sarah Scussel — "Impact-First Storytelling" (lead with outcomes/metrics)
- Bootcamp/Medium — "The best portfolio… Part 1: Storytelling"
- Design Shack — "Portfolio Storytelling: present work like a narrative"
- storytellercharles — "Crafting a Portfolio That Tells a Story"

Key takeaways applied here:
- Lead chapters with **impact/outcomes**, not just chronology.
- Each project = a **case study** (Situation → Task → Action → Result), showing thinking, not just visuals.
- Always state **role, team size, goal**, then process, then measurable result.
- Narrative voice with personality; strong visuals; consistent thread throughout.

---

## 8. Open questions (blocking the storyline)

See conversation — answers to be folded into §1 and §2.

### Answers — refinement round (2026-12-19)
- **Primary audience (UPDATED):** **Hiring managers for senior product roles** (Head of Product / Director). Lead with case studies, metrics, decision-making. CTA = hire me / let's talk. _(Supersedes the 2026-09-25 "founder/builder brand" goal.)_
- **Archinza — situation:** Joined in a **pivot/rescue** state. Real users had never been interviewed → processes were too long → **no conversions**. (Mix of wrong product fit + broken execution.)
- **Archinza — actions (in order):** 1) user interviews, 2) re-scoped the product (cut features, narrowed focus), 3) simplified flows.
- **Archinza — result:** Onboarding cut from **20 min → an interactive 2-min onboarding**. Moved the product from a **techy "AI" feel to a humane experience**.
- **Archinza — AI-native (Claude):** Faster ideation → research → building. Initiatives went from **months → weeks**.
- **Jio — role:** **UX / Product Designer**, **1–2 years**.
- **JioCX Zone:** Rohit did research/strategy + end-to-end design (portal + merchant side). Outcome = a pilot/client win — **do NOT name or mention the client**.
- **JioCX Alerts:** End-to-end + research (admin console + recipient experience). **Launched with enterprise clients.**
- **ArchiVoice:** **Co-founded during B.Arch** at SPA. Growth = content + competitions + workshops working together.

- **Community number:** use **130k+** everywhere (not 140k).
- **Hero headline (LOCKED v3, 2026-12-19):** "In the age of AI, anyone can build a product. The real game is getting people to keep using it." (highlight on "keep using it") + metric strip (20→2 min onboarding · 2.5x activation · +38% retention · 130k+ community).
- **Homepage structure:** **keep the persona chooser** (Professional default / Educator / Personal).
- **Case studies:** build **/projects/archinza**, **/projects/jiocx-zone**, **/projects/jiocx-alerts** (STAR format). ArchiVoice stays a homepage section.
- **Legacy pages:** decide **page by page** later (don't delete yet).
- **Assets:** use **dummy/placeholder visuals** for now; Rohit will add real ones later.
- **Contact/CTA:** email + LinkedIn + resume PDF **and** book-a-call link (placeholders until provided).
- **Visual direction (CHANGED):** **lighter, editorial** — warm, light, type-led ("humane"); 3D only in a lab/technical-proof section.

### Resume bullets (verbatim from Rohit — VERIFIED metrics, use these)
**Archinza — Head of Product**
- Built and scaled Archinza's platform **0→1**, owning the entire product lifecycle across strategy, design, and engineering.
- Defined product vision, architecture, and core systems — turned a **fragmented product into a structured, scalable, discovery-driven platform**.
- Built a **cross-functional team of 6** (engineering, design, marketing); end-to-end execution with full product ownership.
- Designed & launched **automated business onboarding for AECD users**: **20 min → 2 min (~90% reduction)**, **activation 2.5x**.
- Built an intent-driven discovery system **"Ask & Search"** powered by **AI agents**: **search success +40%**, **time-to-discovery −60%**.
- Partnered with marketing on acquisition/growth: **lead-to-signup conversion +30%**.

**Jio Platforms — UX / Product Designer**
- **JioZone (JioCX Zone):** digital experience for a SaaS product moving Jio from managed WiFi to **"WiFi as a Service"** → **+38% customer retention**.
- **JioCX Alerts:** emergency-communication SaaS helping orgs reach employees at crucial moments ("every second counts") → **NPS +40%**.
- **JioCX YouTube channel:** led a multi-disciplinary team creating intro + walkthrough videos → **lead generation +30%**, **user learning +40%**.

**ArchiVoice — Co-founder**
- Design portal with **130k+ members**; mentored students; curated content for architects/designers across **Asia, Europe, South America**.
- Built ArchiVoice as a **B2B SaaS competition-management software** for design agencies running online competitions: **20+ online competitions**, **400+ participants globally**.

---

## 9. Roadmap / backlog

- [ ] Lock storyline frame + chapter order (§2)
- [ ] Rewrite homepage section order to match story
- [ ] Real hero headline/positioning copy
- [ ] Real About stats + skills
- [ ] Build `/projects/jiocx-zone` case study
- [ ] Build `/projects/jiocx-alerts` case study
- [ ] Build `/projects/archinza` case study (Head of Product, team of 6, AI-native)
- [ ] ArchiVoice verified metrics + story
- [ ] Real contact email + socials
- [ ] Replace placeholder images across sections

---

## 10. Design system v2 — "Rohit's own visual language" (2026-12-19, CURRENT — supersedes §5a look)

Rohit rejected the cream/terracotta editorial look ("looks like Claude made it"). The site now follows the style of his own product visuals (JioZone1.png, JioCX EasyPhone hero, archinza.com ProjectOwners.png):
- **Real people** in **notched photo frames** (inverted-radius corner bite) — `NotchedPhoto` in `components/home/kit.tsx`
- **Floating UI**: chat bubbles (`Bubble`), insight/stat cards, pills — conversations between Rohit and users
- **Dashed purple connectors** (`Dashed`, #6D17CE — his own connector colour)
- **Highlighter** (`Mark`, #FFE45C) on key phrases; white background; Outfit font
- **Per-company colour panels**: Archinza mint `#CFE7DD`, Jio maroon `#4A0710` + mustard `#E8B55E`, ArchiVoice navy `#1F2660`

Homepage files: `components/home/{SiteNav,Hero,HowIWork,Work,Story,Contact,kit}.tsx`.
Assets: `public/work/archinza-project-owners.png` (Rohit's Archinza design), existing `JioAlerts2.png`, `JioZone2.png`.
**Placeholder people photos** (free Unsplash) in `public/people/` — see `CREDITS.md`; replace with Rohit's real interview/workshop photos.
JioZone1.png shows a café chain's branding → not used on the homepage (pilot client must not be named).
Hero dialogue is labelled "A typical interview, paraphrased" — Rohit to confirm wording.
- **Hero visual (2026-12-19, v3):** `components/home/PeopleWeb.tsx` — a connected web of 8 people Rohit built for (architect, homeowner, vendor, café owner, safety lead, student, Jio customer, design agency) around "RK". Every 4.2s one person's line lights up and a chat card below shows their problem + Rohit's reply with the outcome. Hover/focus a face to jump to them. No looping float animations (Rohit asked to remove them). Faces = free Unsplash placeholders in `public/people/faces/`.
- **2026-12-19:** Metrics strip + "How I work" removed. New section `components/home/Built.tsx` right after the hero: "Two startups from day one. One community of 130k+." Bento: community tile (130k+, face cloud, workshop photo), Archinza (founding team · Head of Product, 0→1, team of 6), ArchiVoice (co-founder, 20+ competitions, 400+ participants). Rohit confirmed: founding team of **Archinza + ArchiVoice**; community stays **130k+**; persona tabs **kept** (below Built). ArchiVoice block removed from `Work.tsx` to avoid repetition. Page order: Hero → Built → tabs → (Work → Story) → Contact.
- **Archinza metrics (Rohit, 2026-12-19):** **700 businesses onboarded**, **2,100 active users** (added to Work.tsx metrics row, highlighted). Archinza story trimmed to two headings (What I found / What I did). archinza.com linked in hero pill, Built tile, and Work card.
- **Hero intro (Rohit chose angles 1+2, 2026-12-19):** "Hi, I'm Rohit. I trained as an architect, where a building only works if people want to live in it. I build products the same way. When a product works on paper but people don't stick, I find out why and turn it into something they rely on." Rohit does NOT want the "I ask / I watch" narrative in the intro, and no numbers there.
- **Closing statement (angle 4)** in `components/home/Belief.tsx`, above Contact: "While everyone races to add more AI, I focus on the human side: clarity, trust, and the small moments that make people stay. That's what turns a product into a habit."
- **Built section (2026-12-19):** paragraph now = "I like the messy beginning, when nothing is decided yet and every choice shapes what the product becomes. Here's how I find my way when there's no playbook:" — MessyToClear visual tried then DELETED (Rohit: "doesn't look good"). Paragraph now ends after "...what the product becomes." Nothing between paragraph and tiles for now.
