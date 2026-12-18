"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  PRELOADER_DONE_EVENT,
  PRELOADER_STORAGE_KEY,
  useLenis,
  usePreloaderState,
} from "./SmoothScroll";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/* ============================================================================
   HERO ANIMATION & THEME CONFIGURATION (colors, durations, easings)
   ============================================================================ */
const HERO_CONFIG = {
  colors: {
    inkDark: "#0D1321",
    innovateStops: [
      "#2552F5",
      "#2D5DF7",
      "#3667F8",
      "#4171FA",
      "#4D7CFB",
      "#5986FC",
      "#6490FD",
      "#6E98FE",
      "#78A2FF",
    ],
    bodySlate: "#2A3346",
    mutedGray: "#6B768F",
    bgGradient:
      "linear-gradient(115deg, #ffffff 0%, #fafbff 42%, #eef2ff 78%, #f4f7ff 100%)",
  },
  assets: {
    laptopVideo: "/images/LapTOP.mp4",
    laptopImage: "/images/herolaptopp.png",
    rockImage: "/images/Herorock.png",
  },
  intro: {
    navbarDuration: 0.7,
    navbarEase: "power3.out",
    bgDuration: 0.95,
    bgStagger: 0.08,
    bgEase: "power2.out",
    charsDuration: 0.8,
    charsStagger: 0.025,
    charsEase: "power4.out",
    sublineDuration: 0.6,
    sublineEase: "power3.out",
    ctaDuration: 0.6,
    ctaEase: "back.out(1.7)",
    orbitsDuration: 0.95,
    orbitsEase: "power2.out",
    rockDuration: 0.9,
    rockEase: "power3.out",
    laptopDuration: 0.95,
    laptopEase: "power3.out",
    spheresDuration: 0.6,
    spheresStagger: 0.14,
    spheresEase: "back.out(1.8)",
    scrollCueDuration: 0.55,
    scrollCueEase: "power2.out",
    reducedFadeDuration: 0.45,
  },
  idle: {
    laptopFloatY: 10,
    laptopFloatDuration: 2.9,
    sphereOneDriftY: -8,
    sphereOneDuration: 3.3,
    sphereTwoDriftY: 9,
    sphereTwoDuration: 3.8,
    orbitDriftDeg: 8,
    orbitDuration: 18,
  },
  scrollScrub: {
    scrub: 1,
    copyY: -50,
    copyOpacity: 0.16,
    visualY: -26,
    visualScale: 0.92,
    arcY: 64,
  },
  parallax: {
    duration: 0.55,
    ease: "power3.out",
    depths: {
      orbits: { x: 12, y: 9 },
      rock: { x: 12, y: 8 },
      laptop: { x: 34, y: 24, rotateY: 9, rotateX: -6 },
      shadow: { x: 24, y: 4 },
      sphereOne: { x: 28, y: 20 },
      sphereTwo: { x: 26, y: 18 },
      arch: { x: 9, y: 7 },
    },
  },
};

interface HeroSectionProps {
  labels?: string[];
}

function splitManualChars(elements: HTMLElement[]): HTMLElement[] {
  const chars: HTMLElement[] = [];

  elements.forEach((el) => {
    const text = el.textContent ?? "";
    el.setAttribute("aria-label", text);
    el.textContent = "";

    const lineMask = document.createElement("span");
    lineMask.style.display = "inline-block";
    lineMask.style.overflow = "hidden";
    lineMask.style.verticalAlign = "bottom";
    lineMask.style.paddingBottom = "0.12em";
    lineMask.style.marginBottom = "-0.12em";

    Array.from(text).forEach((ch) => {
      const span = document.createElement("span");
      span.setAttribute("aria-hidden", "true");
      span.style.display = "inline-block";
      span.textContent = ch === " " ? "\u00A0" : ch;
      lineMask.appendChild(span);
      chars.push(span);
    });

    el.appendChild(lineMask);
  });

  return chars;
}

function applyInnovateGradient(lineEl: HTMLElement | null) {
  if (!lineEl) return;
  const stops = HERO_CONFIG.colors.innovateStops;
  const chars = lineEl.querySelectorAll<HTMLElement>(
    "[data-char], span[aria-hidden='true'], div"
  );
  const leafChars = Array.from(chars).filter(
    (node) => node.children.length === 0 && (node.textContent ?? "").trim() !== ""
  );
  leafChars.forEach((node, idx) => {
    node.style.color = stops[Math.min(idx, stops.length - 1)];
  });
}

/**
 * Strips the baked-in neutral checkerboard background from LapTOP.mp4 once
 * via border flood-fill and returns a crisp PNG alpha-mask data URL plus the
 * horizontal centering offset (%) of the laptop silhouette inside the frame.
 */
function buildCheckerboardAlphaMask(
  video: HTMLVideoElement,
  onReady: (result: { maskUrl: string; centerShiftPct: number }) => void
): void {
  if (!video.videoWidth || !video.videoHeight) return;

  const w = 360;
  const h = Math.max(1, Math.round((video.videoHeight / video.videoWidth) * w));

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  try {
    ctx.drawImage(video, 0, 0, w, h);
  } catch {
    return;
  }

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  const total = w * h;
  const visited = new Uint8Array(total);
  const transparent = new Uint8Array(total);

  const isNeutralBright = (idx: number) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return maxC - minC <= 13 && r >= 192 && g >= 192 && b >= 192;
  };

  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const seed = (idx: number) => {
    if (visited[idx] || !isNeutralBright(idx)) return;
    visited[idx] = 1;
    transparent[idx] = 1;
    queue[tail++] = idx;
  };

  for (let x = 0; x < w; x++) {
    seed(x);
    seed((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    seed(y * w);
    seed(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;

    if (x > 0) seed(idx - 1);
    if (x < w - 1) seed(idx + 1);
    if (y > 0) seed(idx - w);
    if (y < h - 1) seed(idx + w);
  }

  let minX = w;
  let maxX = 0;

  for (let i = 0; i < total; i++) {
    const p = i * 4;
    if (transparent[i]) {
      data[p] = 0;
      data[p + 1] = 0;
      data[p + 2] = 0;
      data[p + 3] = 0;
      continue;
    }

    const x = i % w;
    const y = (i - x) / w;

    const touchesEdge =
      (x > 0 && transparent[i - 1]) ||
      (x < w - 1 && transparent[i + 1]) ||
      (y > 0 && transparent[i - w]) ||
      (y < h - 1 && transparent[i + w]);

    data[p] = 255;
    data[p + 1] = 255;
    data[p + 2] = 255;
    data[p + 3] = touchesEdge ? 140 : 255;

    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
  }

  ctx.putImageData(imageData, 0, 0);
  const centerRatio = maxX > minX ? (minX + maxX) / (2 * w) : 0.5;
  const centerShiftPct = Number(((0.5 - centerRatio) * 100).toFixed(2));

  canvas.toBlob((blob) => {
    if (!blob) return;
    const maskUrl = URL.createObjectURL(blob);
    onReady({ maskUrl, centerShiftPct });
  }, "image/png");
}

export default function HeroSection({ labels: _labels }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const lineOneRef = useRef<HTMLSpanElement | null>(null);
  const lineTwoRef = useRef<HTMLSpanElement | null>(null);
  const lineThreeRef = useRef<HTMLSpanElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const maskBuiltRef = useRef(false);

  const lenis = useLenis();
  const { isDone } = usePreloaderState();
  const [introReady, setIntroReady] = useState(false);
  const [videoMaskUrl, setVideoMaskUrl] = useState<string | null>(null);
  const [videoCenterShift, setVideoCenterShift] = useState(0);

  const ensureVideoMask = useCallback(() => {
    if (maskBuiltRef.current) return;
    const video = videoRef.current;
    if (!video || video.readyState < 2) return;

    maskBuiltRef.current = true;
    buildCheckerboardAlphaMask(video, (result) => {
      setVideoMaskUrl(result.maskUrl);
      setVideoCenterShift(result.centerShiftPct);
    });
  }, []);

  useEffect(() => {
    ensureVideoMask();
  }, [ensureVideoMask]);

  useEffect(() => {
    return () => {
      if (videoMaskUrl && videoMaskUrl.startsWith("blob:")) {
        URL.revokeObjectURL(videoMaskUrl);
      }
    };
  }, [videoMaskUrl]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const alreadyDone =
      isDone ||
      window.__ojasPreloaderDone === true ||
      window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1";

    if (alreadyDone) {
      setIntroReady(true);
      return;
    }

    const onPreloaderDone = () => {
      setIntroReady(true);
    };

    window.addEventListener(PRELOADER_DONE_EVENT, onPreloaderDone, {
      once: true,
    });
    return () => {
      window.removeEventListener(PRELOADER_DONE_EVENT, onPreloaderDone);
    };
  }, [isDone]);

  const handleScrollExplore = () => {
    const nextSection = document.querySelector<HTMLElement>(
      ".ojas-studio-ticker, .ojas-home-purpose-marquee, .work-section"
    );
    if (!nextSection) return;
    if (lenis) {
      lenis.scrollTo(nextSection, { offset: -80, duration: 1.4 });
    } else {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!introReady) {
        const ctx = gsap.context(() => {
          gsap.set(
            [
              ".hero-bg-layer",
              ".hero-headline-wrap",
              ".hero-subline",
              ".hero-play-cta",
              ".hero-orbits-enter",
              ".hero-rock-enter",
              ".hero-laptop-enter",
              ".hero-sphere-enter",
              ".hero-scroll-cue-btn",
            ],
            { opacity: 0 }
          );
        }, container);

        return () => ctx.revert();
      }

      if (prefersReducedMotion) {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            [
              ".hero-bg-layer",
              ".hero-headline-wrap",
              ".hero-subline",
              ".hero-play-cta",
              ".hero-orbits-enter",
              ".hero-rock-enter",
              ".hero-laptop-enter",
              ".hero-sphere-enter",
              ".hero-scroll-cue-btn",
            ],
            { opacity: 0 },
            {
              opacity: 1,
              duration: HERO_CONFIG.intro.reducedFadeDuration,
              ease: "power2.out",
            }
          );
        }, container);

        return () => ctx.revert();
      }

      let splitInstance: SplitText | null = null;
      let removeMouseListeners: (() => void) | null = null;

      const ctx = gsap.context(() => {
        gsap.set(".hero-headline-wrap", { opacity: 1 });

        const targets = [
          lineOneRef.current,
          lineTwoRef.current,
          lineThreeRef.current,
        ].filter((node): node is HTMLSpanElement => Boolean(node));

        let splitChars: Element[] = [];
        try {
          splitInstance = SplitText.create(targets, {
            type: "lines,chars",
            mask: "lines",
            linesClass: "ojas-hero-split-line",
          });
          splitChars = splitInstance.chars;
        } catch {
          splitChars = splitManualChars(targets);
        }

        applyInnovateGradient(lineThreeRef.current);

        const startIdleLoops = () => {
          gsap.fromTo(
            ".hero-laptop-float",
            { y: 0 },
            {
              y: -HERO_CONFIG.idle.laptopFloatY,
              duration: HERO_CONFIG.idle.laptopFloatDuration * 0.5,
              ease: "sine.inOut",
              onComplete: () => {
                gsap.fromTo(
                  ".hero-laptop-float",
                  { y: -HERO_CONFIG.idle.laptopFloatY },
                  {
                    y: HERO_CONFIG.idle.laptopFloatY,
                    duration: HERO_CONFIG.idle.laptopFloatDuration,
                    ease: "sine.inOut",
                    yoyo: true,
                    repeat: -1,
                  }
                );
              },
            }
          );

          gsap.to(".hero-laptop-shadow", {
            scale: 0.88,
            opacity: 0.3,
            duration: HERO_CONFIG.idle.laptopFloatDuration,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          gsap.to(".hero-sphere-float-1", {
            y: HERO_CONFIG.idle.sphereOneDriftY,
            duration: HERO_CONFIG.idle.sphereOneDuration,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          gsap.to(".hero-sphere-float-2", {
            y: HERO_CONFIG.idle.sphereTwoDriftY,
            duration: HERO_CONFIG.idle.sphereTwoDuration,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          gsap.to(".hero-orbit-ring-slow", {
            rotation: HERO_CONFIG.idle.orbitDriftDeg,
            duration: HERO_CONFIG.idle.orbitDuration,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            transformOrigin: "50% 50%",
          });
        };

        const master = gsap.timeline({
          onComplete: startIdleLoops,
        });

        master.fromTo(
          ".hero-bg-layer",
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: HERO_CONFIG.intro.bgDuration,
            stagger: HERO_CONFIG.intro.bgStagger,
            ease: HERO_CONFIG.intro.bgEase,
          },
          0.08
        );

        if (splitChars.length > 0) {
          master.fromTo(
            splitChars,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: HERO_CONFIG.intro.charsDuration,
              stagger: HERO_CONFIG.intro.charsStagger,
              ease: HERO_CONFIG.intro.charsEase,
            },
            0.2
          );
        }

        master.fromTo(
          ".hero-subline",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: HERO_CONFIG.intro.sublineDuration,
            ease: HERO_CONFIG.intro.sublineEase,
          },
          "-=0.45"
        );

        master.fromTo(
          ".hero-play-cta",
          { scale: 0.9, y: 18, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: HERO_CONFIG.intro.ctaDuration,
            ease: HERO_CONFIG.intro.ctaEase,
            clearProps: "transform",
          },
          "-=0.42"
        );

        master.fromTo(
          ".hero-orbits-enter",
          { opacity: 0, scale: 0.9, rotation: -8 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: HERO_CONFIG.intro.orbitsDuration,
            ease: HERO_CONFIG.intro.orbitsEase,
          },
          0.32
        );

        master.fromTo(
          ".hero-rock-enter",
          { y: 55, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: HERO_CONFIG.intro.rockDuration,
            ease: HERO_CONFIG.intro.rockEase,
          },
          0.42
        );

        master.fromTo(
          ".hero-laptop-enter",
          { y: 65, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: HERO_CONFIG.intro.laptopDuration,
            ease: HERO_CONFIG.intro.laptopEase,
          },
          0.54
        );

        master.fromTo(
          ".hero-sphere-enter",
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: HERO_CONFIG.intro.spheresDuration,
            stagger: HERO_CONFIG.intro.spheresStagger,
            ease: HERO_CONFIG.intro.spheresEase,
          },
          "-=0.48"
        );

        master.fromTo(
          ".hero-scroll-cue-btn",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: HERO_CONFIG.intro.scrollCueDuration,
            ease: HERO_CONFIG.intro.scrollCueEase,
          },
          "-=0.25"
        );

        // Smooth cursor-following parallax on desktop fine-pointer devices
        const isFinePointer = window.matchMedia(
          "(hover: hover) and (pointer: fine)"
        ).matches;

        if (isFinePointer) {
          const { duration, ease, depths } = HERO_CONFIG.parallax;

          gsap.set(".hero-laptop-parallax", { transformPerspective: 1100 });

          const archX = gsap.quickTo(".hero-arch-parallax", "x", { duration, ease });
          const archY = gsap.quickTo(".hero-arch-parallax", "y", { duration, ease });

          const orbitsX = gsap.quickTo(".hero-orbits-parallax", "x", { duration, ease });
          const orbitsY = gsap.quickTo(".hero-orbits-parallax", "y", { duration, ease });

          const rockX = gsap.quickTo(".hero-rock-parallax", "x", { duration, ease });
          const rockY = gsap.quickTo(".hero-rock-parallax", "y", { duration, ease });

          const laptopX = gsap.quickTo(".hero-laptop-parallax", "x", { duration, ease });
          const laptopY = gsap.quickTo(".hero-laptop-parallax", "y", { duration, ease });
          const laptopRotY = gsap.quickTo(".hero-laptop-parallax", "rotationY", {
            duration,
            ease,
          });
          const laptopRotX = gsap.quickTo(".hero-laptop-parallax", "rotationX", {
            duration,
            ease,
          });

          const shadowX = gsap.quickTo(".hero-laptop-shadow", "x", { duration, ease });

          const s1X = gsap.quickTo(".hero-sphere-parallax-1", "x", { duration, ease });
          const s1Y = gsap.quickTo(".hero-sphere-parallax-1", "y", { duration, ease });

          const s2X = gsap.quickTo(".hero-sphere-parallax-2", "x", { duration, ease });
          const s2Y = gsap.quickTo(".hero-sphere-parallax-2", "y", { duration, ease });

          const handleMouseMove = (event: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

            archX(nx * depths.arch.x);
            archY(ny * depths.arch.y);
            orbitsX(nx * depths.orbits.x);
            orbitsY(ny * depths.orbits.y);
            rockX(nx * depths.rock.x);
            rockY(ny * depths.rock.y);
            laptopX(nx * depths.laptop.x);
            laptopY(ny * depths.laptop.y);
            laptopRotY(nx * depths.laptop.rotateY);
            laptopRotX(ny * depths.laptop.rotateX);
            shadowX(nx * depths.shadow.x);
            s1X(nx * depths.sphereOne.x);
            s1Y(ny * depths.sphereOne.y);
            s2X(nx * depths.sphereTwo.x);
            s2Y(ny * depths.sphereTwo.y);
          };

          const handleMouseLeave = () => {
            archX(0);
            archY(0);
            orbitsX(0);
            orbitsY(0);
            rockX(0);
            rockY(0);
            laptopX(0);
            laptopY(0);
            laptopRotY(0);
            laptopRotX(0);
            shadowX(0);
            s1X(0);
            s1Y(0);
            s2X(0);
            s2Y(0);
          };

          container.addEventListener("mousemove", handleMouseMove);
          container.addEventListener("mouseleave", handleMouseLeave);

          removeMouseListeners = () => {
            container.removeEventListener("mousemove", handleMouseMove);
            container.removeEventListener("mouseleave", handleMouseLeave);
          };
        }

        const scrubTrigger = {
          trigger: container,
          start: "top top",
          end: "bottom top",
          scrub: HERO_CONFIG.scrollScrub.scrub,
        };

        gsap.to(".hero-copy-scroll", {
          y: HERO_CONFIG.scrollScrub.copyY,
          opacity: HERO_CONFIG.scrollScrub.copyOpacity,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.to(".hero-visual-scroll", {
          y: HERO_CONFIG.scrollScrub.visualY,
          scale: HERO_CONFIG.scrollScrub.visualScale,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });

        gsap.to(".hero-bg-arc-scroll", {
          y: HERO_CONFIG.scrollScrub.arcY,
          ease: "none",
          scrollTrigger: scrubTrigger,
        });
      }, container);

      return () => {
        removeMouseListeners?.();
        splitInstance?.revert();
        ctx.revert();
      };
    },
    { scope: containerRef, dependencies: [introReady] }
  );

  return (
    <section
      ref={containerRef}
      className="ojas-hero-ref relative isolate flex min-h-[calc(100svh-80px)] flex-col justify-between overflow-hidden pt-8 pb-5 sm:pt-12 sm:pb-7 lg:pt-10"
      style={{ background: HERO_CONFIG.colors.bgGradient }}
    >
      <div
        aria-hidden="true"
        className="hero-bg-layer pointer-events-none absolute right-[4%] top-[8%] -z-20 h-[520px] w-[520px] rounded-full bg-[#dce5ff]/55 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="hero-bg-layer pointer-events-none absolute left-[45%] bottom-[4%] -z-20 h-[340px] w-[420px] rounded-full bg-[#e6ecff]/50 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="hero-bg-arc-scroll pointer-events-none absolute right-[5%] top-[5%] -z-10 hidden sm:block lg:right-[6%]"
      >
        <div className="hero-arch-parallax">
          <div className="hero-bg-layer ojas-hero-arch h-[440px] w-[275px] lg:h-[540px] lg:w-[345px]" />
        </div>
      </div>

      <div className="container-shell relative z-10 my-auto">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-4">
          {/* Left column: Display headline & Play CTA */}
          <div className="hero-copy-scroll max-w-[540px]">
            <h1
              className="hero-headline-wrap text-[clamp(3.25rem,6.4vw,5.4rem)] font-extrabold leading-[1.03] tracking-[-0.038em]"
              style={{ color: HERO_CONFIG.colors.inkDark }}
            >
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span ref={lineOneRef} className="inline-block">
                  Build.
                </span>{" "}
              </span>
              <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <span ref={lineTwoRef} className="inline-block">
                  Grow.
                </span>{" "}
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span
                  ref={lineThreeRef}
                  className="inline-block text-[#2D5BFF]"
                >
                  Innovate.
                </span>
              </span>
            </h1>

            <p className="hero-subline mt-5 max-w-[440px] text-[17px] leading-[1.65] text-[#47536E] sm:text-[18.5px]">
              Design-led engineering for ambitious brands and digital products
              built to stand apart.
            </p>

            <div className="mt-7 sm:mt-9">
              <Link
                href="/work"
                className="hero-play-cta group inline-flex items-center gap-4 rounded-full py-1 pr-3 focus-visible:outline-none"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-[#DCE4F4] bg-white shadow-[0_10px_24px_rgba(17,28,58,0.09)] transition-all duration-200 group-hover:scale-105 group-hover:border-[#B9CBF5] group-hover:shadow-[0_12px_28px_rgba(45,91,255,0.2)]">
                  <Play
                    size={15}
                    fill="#131A2C"
                    color="#131A2C"
                    className="ml-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span
                  className="text-[16px] font-semibold tracking-[-0.01em] transition-colors duration-200 group-hover:text-[#2D5BFF]"
                  style={{ color: "#182135" }}
                >
                  Watch Our Work
                </span>
              </Link>
            </div>
          </div>

          {/* Right column: Medium-large LapTOP.mp4 floating above Herorock.png */}
          <div className="hero-visual-scroll relative mx-auto flex w-full max-w-[460px] items-center justify-center sm:max-w-[560px] lg:max-w-[650px]">
            <div className="relative aspect-[1.12/1] w-full">
              {/* Vertical oval dashed orbit rings */}
              <div className="hero-orbits-parallax pointer-events-none absolute inset-0">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 560 500"
                  fill="none"
                  className="hero-orbits-enter h-full w-full"
                >
                  <ellipse
                    cx="282"
                    cy="248"
                    rx="138"
                    ry="226"
                    transform="rotate(-8 282 248)"
                    stroke="#8EA5E8"
                    strokeOpacity="0.52"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    className="hero-orbit-ring-slow"
                  />
                  <ellipse
                    cx="284"
                    cy="252"
                    rx="120"
                    ry="202"
                    transform="rotate(10 284 252)"
                    stroke="#A6B9EE"
                    strokeOpacity="0.32"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Left floating 3D royal-blue sphere */}
              <div className="hero-sphere-parallax-1 pointer-events-none absolute left-[3%] top-[41%] z-20 sm:left-[4%]">
                <div className="hero-sphere-enter">
                  <div className="hero-sphere-float-1 ojas-hero-sphere h-7 w-7 sm:h-9 sm:w-9" />
                </div>
              </div>

              {/* Bottom-right floating 3D royal-blue sphere */}
              <div className="hero-sphere-parallax-2 pointer-events-none absolute bottom-[14%] right-[2%] z-30 sm:right-[3%]">
                <div className="hero-sphere-enter">
                  <div className="hero-sphere-float-2 ojas-hero-sphere h-9 w-9 sm:h-11 sm:w-11" />
                </div>
              </div>

              {/* Grounded dark misty rock pedestal (larger and centered) */}
              <div className="hero-rock-parallax pointer-events-none absolute inset-x-0 bottom-[1%] z-10 flex justify-center">
                <div className="hero-rock-enter relative flex w-[96%] max-w-[610px] justify-center">
                  {/* Soft cast shadow resting directly on the rock plateau */}
                  <div
                    aria-hidden="true"
                    className="hero-laptop-shadow absolute top-[66%] left-1/2 h-6 w-[44%] -translate-x-1/2 rounded-full bg-[#091233]/48 blur-md"
                  />
                  <Image
                    src={HERO_CONFIG.assets.rockImage}
                    alt="Misty dark rock pedestal"
                    width={960}
                    height={600}
                    priority
                    className="relative h-auto w-full object-contain drop-shadow-[0_20px_30px_rgba(17,29,76,0.16)]"
                  />
                </div>
              </div>

              {/* Animated LapTOP.mp4 floating above the rock, following the cursor */}
              <div className="hero-laptop-parallax pointer-events-none absolute inset-x-0 top-[14%] z-20 flex justify-center sm:top-[13%]">
                <div className="hero-laptop-enter flex w-[84%] max-w-[540px] justify-center sm:w-[86%]">
                  <div className="hero-laptop-float relative w-full">
                    {/* Instant clean PNG fallback until the alpha mask is built */}
                    <div
                      className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                        videoMaskUrl ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      <Image
                        src={HERO_CONFIG.assets.laptopImage}
                        alt=""
                        width={680}
                        height={460}
                        priority
                        aria-hidden="true"
                        className="h-auto w-[62%] object-contain drop-shadow-[0_24px_34px_rgba(16,30,88,0.22)]"
                      />
                    </div>

                    <video
                      ref={videoRef}
                      src={HERO_CONFIG.assets.laptopVideo}
                      poster={HERO_CONFIG.assets.laptopImage}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onLoadedData={ensureVideoMask}
                      onCanPlay={ensureVideoMask}
                      aria-label="Ojas Tech Studio animated floating laptop"
                      className={`block h-auto w-full drop-shadow-[0_24px_34px_rgba(16,30,88,0.22)] transition-opacity duration-300 ${
                        videoMaskUrl ? "opacity-100" : "opacity-0"
                      }`}
                      style={{
                        transform: videoCenterShift
                          ? `translateX(${videoCenterShift}%)`
                          : undefined,
                        maskImage: videoMaskUrl
                          ? `url("${videoMaskUrl}")`
                          : undefined,
                        WebkitMaskImage: videoMaskUrl
                          ? `url("${videoMaskUrl}")`
                          : undefined,
                        maskSize: "100% 100%",
                        WebkitMaskSize: "100% 100%",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-shell relative z-10 pt-2">
        <button
          type="button"
          onClick={handleScrollExplore}
          className="hero-scroll-cue-btn inline-flex items-center gap-3 text-left transition-opacity duration-200 hover:opacity-80"
          style={{ color: "#47536E" }}
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-5 justify-center rounded-full border border-[#9FB0D2] bg-white/90 pt-1.5 shadow-xs"
          >
            <span className="ojas-hero-scroll-dot h-1.5 w-[2.5px] rounded-full bg-[#2D5BFF]" />
          </span>
          <span className="text-[14px] font-medium tracking-[-0.01em]">
            Scroll to explore
          </span>
        </button>
      </div>
    </section>
  );
}
