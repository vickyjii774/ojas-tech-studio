"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Container from "./Container";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Research & strategy",
    body: "Understand the people, goals and opportunity before choosing a direction.",
    image: "/images/process-research-strategy.jpg",
    imageAlt: "Studio table with user-journey sticky notes and wireframe sketches",
  },
  {
    num: "02",
    title: "Design & planning",
    body: "Shape the experience, agree the priorities and map the work together.",
    image: "/images/process-design-planning.jpg",
    imageAlt: "Design workstation displaying layout grids and component architecture",
  },
  {
    num: "03",
    title: "Development & testing",
    body: "Build in focused steps, review early and test across real devices.",
    image: "/images/process-development-testing.jpg",
    imageAlt: "Engineering laptop and mobile device showing responsive web code",
  },
  {
    num: "04",
    title: "Launch & grow",
    body: "Prepare the handover, launch with care and identify what to improve next.",
    image: "/images/process-launch-grow.svg",
    imageAlt: "Luminous growth curve and product launch milestones",
  },
];

export default function AboutProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState<number>(-1);

  useGSAP(
    () => {
      const container = sectionRef.current;
      if (!container) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const ctx = gsap.context(() => {
        const rows = gsap.utils.toArray<HTMLElement>(".process-step-row");

        rows.forEach((row, index) => {
          const vLine = row.querySelector<HTMLElement>(".process-dotted-v");
          const hLine = row.querySelector<HTMLElement>(".process-dotted-h");
          const node = row.querySelector<HTMLElement>(".process-node");
          const copies = row.querySelectorAll<HTMLElement>(".process-step-copy");

          if (prefersReducedMotion) {
            ScrollTrigger.create({
              trigger: row,
              start: "top 60%",
              end: "bottom 40%",
              onEnter: () => setActiveStep(index),
              onEnterBack: () => setActiveStep(index),
              onLeaveBack: index === 0 ? () => setActiveStep(-1) : undefined,
            });
            return;
          }

          if (vLine) {
            gsap.set(vLine, {
              scaleY: 0,
              opacity: 0,
              transformOrigin: "top center",
            });
          }
          if (hLine) gsap.set(hLine, { scaleX: 0, opacity: 0 });
          if (node) gsap.set(node, { scale: 0.65, opacity: 0 });
          if (copies.length) gsap.set(copies, { y: 32, opacity: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 56%",
              toggleActions: "play none none reverse",
              onEnter: () => setActiveStep(index),
              onEnterBack: () => setActiveStep(index),
              onLeaveBack: index === 0 ? () => setActiveStep(-1) : undefined,
            },
          });

          if (node) {
            tl.to(node, {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              ease: "back.out(1.8)",
            });
          }

          if (hLine) {
            tl.to(
              hLine,
              {
                scaleX: 1,
                opacity: 1,
                duration: 0.4,
                ease: "power2.out",
              },
              "-=0.22"
            );
          }

          if (copies.length) {
            tl.to(
              copies,
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power3.out",
              },
              "-=0.25"
            );
          }

          if (vLine) {
            tl.to(
              vLine,
              {
                scaleY: 1,
                opacity: 1,
                duration: 0.65,
                ease: "power2.out",
              },
              "-=0.25"
            );
          }
        });
      }, container);

      return () => ctx.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      style={{ overflowX: "clip" }}
      className="ojas-studio-home relative border-y border-[#E2E8F5] bg-[#F7F9FF] py-20 sm:py-28"
    >
      {/* Sticky full-bleed background images synchronized with active step */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <Image
                key={step.num}
                src={step.image}
                alt={step.imageAlt}
                fill
                unoptimized
                sizes="100vw"
                className={`object-cover transition-all duration-700 ease-out ${
                  isActive ? "scale-100 opacity-40" : "scale-105 opacity-0"
                }`}
              />
            );
          })}
          <div className="absolute inset-0 bg-gradient-to-b from-[#F7F9FF]/85 via-[#F7F9FF]/45 to-[#F7F9FF]/88" />
        </div>
      </div>

      <Container className="relative z-10">
        <div className="max-w-[700px]">
          <p className="mb-3 text-[13.5px] font-bold uppercase tracking-[0.16em] text-[#2D5BFF]">
            OUR PROCESS
          </p>
          <h2 className="m-0 text-[clamp(2.35rem,4.5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.038em] text-[#0D1321]">
            From first insight{" "}
            <span className="font-editorial-serif font-normal text-[#2D5BFF]">
              to lasting impact.
            </span>
          </h2>
          <p className="mt-4 max-w-[540px] text-[17.5px] leading-[1.68] text-[#4E5B75]">
            A connected process that keeps the people, priorities and outcomes
            in view at every stage.
          </p>
        </div>

        <div className="relative mt-16 flex flex-col gap-0 md:mt-20">
          {PROCESS_STEPS.map((step, index) => {
            const isLeft = index % 2 === 0;
            const isLast = index === PROCESS_STEPS.length - 1;
            const isActive = activeStep === index;

            return (
              <article
                key={step.num}
                className={`process-step-row relative grid min-h-[46vh] grid-cols-[44px_1fr] items-center gap-5 py-10 md:min-h-[66vh] md:grid-cols-[1fr_76px_1fr] md:gap-0 md:py-16 ${
                  index === PROCESS_STEPS.length - 1 ? "md:pt-20" : ""
                }`}
              >
                {/* Left side text on even desktop steps */}
                <div
                  className={`hidden md:flex md:items-center md:justify-end md:pr-8 ${
                    isLeft ? "" : "md:invisible"
                  }`}
                >
                  {isLeft && (
                    <div
                      className={`process-step-copy max-w-[430px] rounded-2xl border bg-white/90 p-7 text-right backdrop-blur-md transition-colors duration-300 ${
                        isActive
                          ? "border-[#2D5BFF]/45 shadow-[0_20px_50px_rgba(29,56,149,0.14)]"
                          : "border-[#DCE4F4] shadow-[0_14px_38px_rgba(22,39,92,0.06)]"
                      }`}
                    >
                      <h3 className="m-0 text-[26px] font-bold tracking-[-0.025em] text-[#0D1321] lg:text-[29px]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 mb-0 text-[16.5px] leading-[1.68] text-[#4E5B75]">
                        {step.body}
                      </p>
                    </div>
                  )}
                </div>

                {/* Center / Mobile-left spine with longer dotted lines & step node */}
                <div className="relative flex h-full items-center justify-center">
                  {/* Faint guide dotted track */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 bottom-[-50%] left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-[#CBD7F0]"
                    />
                  )}

                  {/* Active blue dotted connector revealed when scroll reaches step */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="process-dotted-v absolute top-1/2 bottom-[-50%] left-1/2 z-10 w-0 -translate-x-1/2 border-l-2 border-dashed border-[#2D5BFF]"
                    />
                  )}

                  {/* Horizontal dotted branch connecting spine to card (desktop) */}
                  <span
                    aria-hidden="true"
                    className={`process-dotted-h pointer-events-none absolute top-1/2 z-10 hidden h-0 w-9 -translate-y-1/2 border-t-2 border-dashed border-[#2D5BFF] md:block ${
                      isLeft
                        ? "right-1/2 mr-5 origin-right"
                        : "left-1/2 ml-5 origin-left"
                    }`}
                  />

                  {/* Active step badge */}
                  <span
                    className={`process-node relative z-20 grid h-12 w-12 place-items-center rounded-full border-2 font-mono text-[14.5px] font-bold transition-colors duration-300 ${
                      isActive
                        ? "border-[#2D5BFF] bg-[#2D5BFF] text-white shadow-[0_10px_28px_rgba(45,91,255,0.38)]"
                        : "border-[#2D5BFF] bg-white text-[#2D5BFF] shadow-[0_8px_22px_rgba(45,91,255,0.18)]"
                    }`}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Right side text on odd desktop steps + all mobile steps */}
                <div
                  className={`flex items-center md:pl-8 ${
                    isLeft ? "md:hidden" : ""
                  }`}
                >
                  <div
                    className={`process-step-copy w-full max-w-[430px] rounded-2xl border bg-white/90 p-6 backdrop-blur-md transition-colors duration-300 sm:p-7 ${
                      isActive
                        ? "border-[#2D5BFF]/45 shadow-[0_20px_50px_rgba(29,56,149,0.14)]"
                        : "border-[#DCE4F4] shadow-[0_14px_38px_rgba(22,39,92,0.06)]"
                    }`}
                  >
                    <h3 className="m-0 text-[24px] font-bold tracking-[-0.025em] text-[#0D1321] sm:text-[26px] lg:text-[29px]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 mb-0 text-[16px] leading-[1.68] text-[#4E5B75] sm:text-[16.5px]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
