"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import Container from "./Container";

export interface ShowcaseProject {
  id: string;
  slug?: string;
  title?: string;
  name?: string;
  description: string;
  category?: string;
  coverImage?: string;
  industry?: string;
  scope?: string;
}

interface HomeShowcaseProps {
  featuredProjects: ShowcaseProject[];
  moreProjects: ShowcaseProject[];
}

const STUDIO_TICKER_ITEMS = [
  "DESIGN WITH PURPOSE",
  "ENGINEERED FOR SPEED",
  "CRAFT OVER TEMPLATES",
  "BUILT TO LAST",
];

const DISCIPLINES = [
  {
    num: "01",
    id: "web-development",
    title: "Web development",
    summary:
      "Fast, scalable marketing sites and web apps engineered for real conversion.",
    detail:
      "We write clean, semantic frontend and full-stack TypeScript architectures that load fast, rank cleanly, and stay effortless for your team to extend.",
    deliverables: [
      "Next.js & React",
      "Technical SEO & Speed",
      "Interactive Motion",
      "API Integrations",
    ],
    focus: "Typical launch: 4–8 weeks from kickoff to production.",
  },
  {
    num: "02",
    id: "product-ui-ux",
    title: "Product & UI/UX",
    summary:
      "Clear interfaces shaped around how real people actually think and decide.",
    detail:
      "Before touching pixels, we simplify user journeys, remove friction, and craft reusable component systems that look intentional across every screen.",
    deliverables: [
      "User Flows & Wireframes",
      "Design Systems",
      "Interactive Prototypes",
      "Accessibility Audits",
    ],
    focus: "Built around clarity, contrast, and measurable usability.",
  },
  {
    num: "03",
    id: "app-development",
    title: "App development",
    summary:
      "Focused mobile experiences that put your product reliably in customers' hands.",
    detail:
      "From concept validation to App Store release, we design and build responsive mobile products with smooth gestures and resilient offline states.",
    deliverables: [
      "iOS & Android Apps",
      "Cross-Platform UI",
      "Push & Realtime Sync",
      "Store Release Prep",
    ],
    focus: "Native-feeling responsiveness on every device size.",
  },
  {
    num: "04",
    id: "digital-growth",
    title: "Digital growth",
    summary:
      "Connected landing systems, messaging, and analytics built to compound.",
    detail:
      "A sharp product deserves traction. We align page hierarchy, search foundations, and conversion instrumentation so every visit works harder.",
    deliverables: [
      "Conversion Strategy",
      "Landing Systems",
      "Analytics & Funnels",
      "Campaign Creative",
    ],
    focus: "Measured by real leads and retention, not vanity clicks.",
  },
  {
    num: "05",
    id: "ecommerce-cms",
    title: "E-commerce & CMS",
    summary:
      "Storefronts and content engines your team can run without a developer.",
    detail:
      "We pair editorial storytelling with fast checkout flows and clean publishing workflows so you can launch products and updates in minutes.",
    deliverables: [
      "Custom Storefronts",
      "Headless CMS",
      "Streamlined Checkout",
      "Catalogue Architecture",
    ],
    focus: "Zero bloat, instant filtering, and calm editorial polish.",
  },
  {
    num: "06",
    id: "branding-identity",
    title: "Branding & identity",
    summary:
      "Distinct visual identities and typographic systems people recognise fast.",
    detail:
      "We translate your studio voice into typography, color, motion rules, and practical brand kits that hold together across web and print.",
    deliverables: [
      "Visual Identity",
      "Typography & Color",
      "Brand Guidelines",
      "Launch Assets",
    ],
    focus: "Cohesive from first impression to deep product screens.",
  },
];

const CRAFT_PILLARS = [
  {
    num: "01",
    label: "DESIGN PHILOSOPHY",
    title: "Craft over templates",
    copy: "Every layout, typographic scale, and micro-interaction is tailored to your story—never poured into a generic AI cookie-cutter grid.",
  },
  {
    num: "02",
    label: "PERFORMANCE",
    title: "Engineered for speed",
    copy: "Clean semantic markup, purposeful motion, and lean asset pipelines keep pages feeling instantaneous on desktop and mobile.",
  },
  {
    num: "03",
    label: "COLLABORATION",
    title: "Direct studio partnership",
    copy: "You work straight with the designers and engineers building your product—clear weekly progress, zero agency bloat.",
  },
  {
    num: "04",
    label: "LONGEVITY",
    title: "Built to scale cleanly",
    copy: "Modular components and maintainable codebases mean your site keeps evolving smoothly long after launch day.",
  },
];

const COLLAB_MARKS = [
  {
    name: "Morrow Market",
    className: "font-editorial-serif text-[26px] tracking-tight text-[#1E2B48]",
  },
  {
    name: "NAYA CARE",
    className: "text-[16px] font-bold tracking-[0.24em] text-[#283654]",
  },
  {
    name: "atlas/flow",
    className: "font-mono text-[18px] font-bold tracking-tight text-[#1D3575]",
  },
  {
    name: "VELA STUDIO",
    className: "text-[17px] font-extrabold tracking-[0.14em] text-[#18233C]",
  },
  {
    name: "Solace.",
    className: "text-[22px] font-semibold tracking-[-0.04em] text-[#243252]",
  },
];

export default function HomeShowcase({
  featuredProjects,
  moreProjects,
}: HomeShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeDiscipline = DISCIPLINES[activeIdx] || DISCIPLINES[0];

  const handleSpotlightMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  const handleCopyEmail = async () => {
    const email = "hello@ojastechstudio.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="ojas-studio-home">
      {/* 1. High-Contrast Studio Ticker */}
      <div
        className="ojas-studio-ticker overflow-hidden border-y border-white/10 bg-[#0D1321] py-4.5"
        aria-label="Studio principles"
      >
        <div className="ojas-studio-ticker-track">
          {[0, 1, 2, 3].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy > 0}
              className="flex flex-none items-center"
            >
              {STUDIO_TICKER_ITEMS.map((item, idx) => (
                <span
                  key={`${copy}-${item}`}
                  className="inline-flex items-center whitespace-nowrap text-[14px] font-semibold tracking-[0.16em] text-[#E8EEF9] sm:text-[15px]"
                >
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    className={`mx-7 inline-block h-2 w-2 rounded-[2px] ${
                      idx % 2 === 0 ? "bg-[#4B7BFF]" : "bg-[#F2501D]"
                    }`}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Selected Work — Staggered Editorial Showcase */}
      <section className="work-section bg-white py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 border-b border-[#E5EBF5] pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-[#2D5BFF]">
                01 / Selected Work
              </p>
              <h2 className="m-0 text-[clamp(2.35rem,4.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.038em] text-[#0D1321]">
                Thoughtful products,{" "}
                <span className="font-editorial-serif font-normal text-[#2D5BFF]">
                  built to last.
                </span>
              </h2>
              <p className="mt-4 max-w-[540px] text-[17px] leading-[1.65] text-[#4E5B75]">
                Concept systems and studio explorations shaped with sharp
                typography, clear flows, and dependable engineering.
              </p>
            </div>

            <Link
              href="/work"
              className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-[#D4DDF0] bg-[#F7F9FF] px-5 py-3 text-[15px] font-semibold text-[#18233C] transition-all duration-200 hover:border-[#2D5BFF] hover:bg-[#EEF3FF] hover:text-[#2D5BFF] md:self-auto"
            >
              <span>View all projects</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-12">
            {featuredProjects.map((project, index) => {
              const title = project.title || project.name || "Untitled project";
              const slug = project.slug || project.id;
              const num = `0${index + 1}`;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col ${
                    index === 1 ? "lg:mt-14" : ""
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#5B6882]">
                      {project.category || "CONCEPT · DIGITAL PRODUCT"}
                    </span>
                    <span className="font-mono text-[15px] font-bold text-[#2D5BFF]">
                      {num}
                    </span>
                  </div>

                  <Link
                    href={`/work/${slug}`}
                    className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-[#DCE4F4] bg-[#EEF2FF] shadow-[0_18px_45px_rgba(17,29,76,0.08)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#A8BDF5] group-hover:shadow-[0_26px_55px_rgba(29,56,149,0.16)]"
                    aria-label={`View ${title}`}
                  >
                    {project.coverImage ? (
                      <img
                        src={project.coverImage}
                        alt={`${title} project preview`}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div
                        className={`ojas-home-project-art art-${slug} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                        aria-hidden="true"
                      >
                        <div className="ojas-home-art-window">
                          <span />
                          <span />
                          <span />
                          <i />
                        </div>
                        <div className="ojas-home-art-content">
                          <div>
                            <b>{title}</b>
                            <i />
                            <i />
                          </div>
                          <div className="ojas-home-art-display">
                            <i />
                            <i />
                            <i />
                          </div>
                        </div>
                      </div>
                    )}

                    <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#0D1321]/90 px-4 py-2 text-[13.5px] font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                      <span>Open case study</span>
                      <ArrowUpRight size={15} />
                    </span>
                  </Link>

                  <div className="mt-6 flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <h3 className="m-0 text-[26px] font-bold tracking-[-0.025em] text-[#0D1321] sm:text-[30px]">
                        <Link
                          href={`/work/${slug}`}
                          className="transition-colors duration-200 group-hover:text-[#2D5BFF]"
                        >
                          {title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[16px] leading-[1.68] text-[#4E5B75]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EDF7] pt-4">
                      <span className="text-[14px] font-medium text-[#64728D]">
                        {project.industry || "Digital Product"}
                      </span>
                      <Link
                        href={`/work/${slug}`}
                        className="inline-flex items-center gap-2 text-[15.5px] font-semibold text-[#2D5BFF] transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <span>Read case study</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {moreProjects.length > 0 && (
            <div className="mt-16 rounded-2xl border border-[#E2E8F5] bg-[#F8FAFF] p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="text-[13.5px] font-bold uppercase tracking-[0.15em] text-[#4E5B75]">
                  More studio explorations
                </span>
                <Link
                  href="/work"
                  className="text-[14.5px] font-semibold text-[#2D5BFF] hover:underline"
                >
                  Full archive
                </Link>
              </div>
              <div className="divide-y divide-[#E2E8F5]">
                {moreProjects.map((item) => {
                  const title = item.title || item.name || "Project";
                  const slug = item.slug || item.id;
                  return (
                    <Link
                      key={item.id}
                      href={`/work/${slug}`}
                      className="group flex flex-col justify-between gap-2 py-4 transition-colors sm:flex-row sm:items-center sm:gap-6"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-[19px] font-bold tracking-[-0.02em] text-[#0D1321] transition-colors group-hover:text-[#2D5BFF] sm:text-[21px]">
                          {title}
                        </span>
                        <span className="hidden text-[15px] text-[#5B6882] md:inline">
                          — {item.scope || item.industry || item.category}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#2D5BFF]">
                        <span>{item.category || "CASE STUDY"}</span>
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 3. Interactive Capabilities Index — "Disciplines that move products forward." */}
      <section className="border-y border-[#E2E8F5] bg-[#F5F8FF] py-20 sm:py-28">
        <Container>
          <div className="max-w-[700px]">
            <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-[#2D5BFF]">
              02 / Capabilities
            </p>
            <h2 className="m-0 text-[clamp(2.35rem,4.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.038em] text-[#0D1321]">
              Disciplines that{" "}
              <span className="font-editorial-serif font-normal text-[#2D5BFF]">
                move
              </span>{" "}
              products forward.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#4E5B75]">
              Select a discipline to see how we approach architecture, craft,
              and delivery.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
            {/* Left interactive list */}
            <div className="divide-y divide-[#DCE4F4] border-y border-[#DCE4F4]">
              {DISCIPLINES.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                    className={`group relative flex w-full items-start justify-between gap-5 px-4 py-6 text-left transition-all duration-200 sm:px-6 ${
                      isActive ? "bg-white" : "hover:bg-white/60"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-3 left-0 w-1 rounded-full transition-opacity duration-200 ${
                        isActive ? "bg-[#2D5BFF] opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        className={`mt-1 font-mono text-[15px] font-bold transition-colors ${
                          isActive ? "text-[#2D5BFF]" : "text-[#79869F]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <div>
                        <h3
                          className={`m-0 text-[22px] font-bold tracking-[-0.025em] transition-colors sm:text-[25px] ${
                            isActive
                              ? "text-[#0D1321]"
                              : "text-[#24304A] group-hover:text-[#0D1321]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[15.5px] leading-[1.6] text-[#52607A]">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className={`mt-1.5 shrink-0 transition-all duration-200 ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-[#2D5BFF]"
                          : "text-[#8C98B0] group-hover:text-[#2D5BFF]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right sticky spotlight panel */}
            <div className="rounded-3xl border border-[#D4DDF2] bg-white p-7 shadow-[0_24px_60px_rgba(24,41,88,0.08)] sm:p-9 lg:sticky lg:top-28">
              <div className="flex items-center justify-between gap-4 border-b border-[#E8EDF7] pb-5">
                <span className="font-mono text-[14px] font-bold tracking-[0.12em] text-[#2D5BFF]">
                  DISCIPLINE {activeDiscipline.num} / 06
                </span>
                <span className="rounded-full bg-[#EEF3FF] px-3.5 py-1 text-[13px] font-semibold text-[#263A99]">
                  Ojas Studio
                </span>
              </div>

              <h3 className="mt-6 text-[28px] font-extrabold tracking-[-0.03em] text-[#0D1321] sm:text-[32px]">
                {activeDiscipline.title}
              </h3>

              <p className="mt-3.5 text-[16.5px] leading-[1.7] text-[#47536E]">
                {activeDiscipline.detail}
              </p>

              <div className="mt-7">
                <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.14em] text-[#6B7892]">
                  What we deliver
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {activeDiscipline.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#DCE4F4] bg-[#F7F9FF] px-3.5 py-2 text-[14px] font-semibold text-[#1D2B4A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-[#E8EDF7] pt-5 text-[14.5px] font-medium text-[#5B6882]">
                {activeDiscipline.focus}
              </p>

              <div className="mt-6">
                <Link
                  href={`/services/${activeDiscipline.id}`}
                  className="ojas-studio-btn-light inline-flex items-center gap-2.5 rounded-full bg-[#2D5BFF] px-6 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_12px_28px_rgba(45,91,255,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E47DC]"
                >
                  <span>Explore {activeDiscipline.title}</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Dark Editorial Craft Manifesto with Cursor-Spotlight Cards */}
      <section className="relative isolate overflow-hidden bg-[#0D1321] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#2D5BFF]/20 blur-[130px]"
        />
        <Container>
          <div className="max-w-[760px]">
            <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-[#83A6FF]">
              03 / How we work
            </p>
            <h2 className="m-0 text-[clamp(2.4rem,4.7vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.038em] text-white">
              Small team. Senior craft. Built to{" "}
              <span className="font-editorial-serif font-normal text-[#8BB0FF]">
                outlast
              </span>{" "}
              trends.
            </h2>
            <p className="mt-4 max-w-[560px] text-[17px] leading-[1.68] text-[#B8C5E0]">
              We don’t ship bloated decks or boilerplate sites. Every build gets
              direct creative attention and clean production engineering.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                onMouseMove={handleSpotlightMove}
                className="ojas-studio-spotlight rounded-2xl border border-white/12 bg-white/[0.035] p-7 transition-colors duration-200 hover:border-[#4B7BFF]/45 sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#8BB0FF]">
                    {pillar.label}
                  </span>
                  <span className="font-mono text-[15px] font-bold text-white/45">
                    {pillar.num}
                  </span>
                </div>
                <h3 className="mt-5 text-[23px] font-bold tracking-[-0.025em] text-white sm:text-[25px]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#C8D3EC]">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Typographic Collaborations Strip */}
      <section className="border-b border-[#E5EBF5] bg-white py-14 sm:py-16">
        <Container>
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <p className="m-0 shrink-0 text-[15px] font-semibold tracking-[-0.01em] text-[#4E5B75]">
              Concept &amp; studio collaborations
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 lg:justify-end">
              {COLLAB_MARKS.map((mark) => (
                <span
                  key={mark.name}
                  className={`select-none opacity-80 transition-opacity duration-200 hover:opacity-100 ${mark.className}`}
                >
                  {mark.name}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Interactive Closing Studio Finale */}
      <section className="bg-[#F6F8FF] py-16 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0E162B] via-[#152557] to-[#1E3B99] px-7 py-14 text-white shadow-[0_30px_70px_rgba(17,29,76,0.2)] sm:px-14 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full bg-[#6892FF]/25 blur-[90px]"
            />

            <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-[660px]">
                <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-[#9BB9FF]">
                  Start a conversation
                </p>
                <h2 className="m-0 text-[clamp(2.55rem,5.4vw,4.5rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
                  Have an idea? <br />
                  Let’s{" "}
                  <span className="font-editorial-serif font-normal text-[#9EC0FF]">
                    build it right.
                  </span>
                </h2>
                <p className="mt-5 max-w-[520px] text-[17px] leading-[1.68] text-[#D1DCF5]">
                  Tell us what you’re launching, redesigning, or scaling. We’ll
                  reply within one business day with honest thoughts on scope
                  and next steps.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
                <Link
                  href="/contact"
                  className="ojas-studio-btn-dark inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-[16px] font-bold text-[#0D1321] shadow-[0_14px_32px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EEF3FF]"
                >
                  <span>Start your project</span>
                  <ArrowUpRight size={18} />
                </Link>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-[14.5px] font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/40 hover:bg-white/15"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={16} className="text-[#78F0B4]" />
                      <span>Copied hello@ojastechstudio.com</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} className="text-[#A8C4FF]" />
                      <span>hello@ojastechstudio.com</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
