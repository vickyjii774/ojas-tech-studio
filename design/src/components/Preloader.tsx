"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PRELOADER_DONE_EVENT,
  PRELOADER_STORAGE_KEY,
  useLenis,
  usePreloaderState,
} from "./SmoothScroll";

/* ============================================================================
   PRELOADER CONFIGURATION (colors, geometry, durations, easings)
   ============================================================================ */
const PRELOADER_CONFIG = {
  logoSrc: "/preloader/ojastech-02.png",
  colors: {
    overlayBg: "#ffffff",
    brandBlue: "#263A99",
    trackBlue: "#DFE4F5",
  },
  // Timings in milliseconds
  timing: {
    symbolMinSpinMs: 1450, // ~1.6s single turn before settling left
    spinFallbackMs: 1750, // Fallback if animationiteration doesn't fire
    minLoadDurationMs: 2400, // Progress bar minimum duration
    postCompleteDelayMs: 240, // Brief pause at 100%
    logoFadeDelayMs: 150, // Delay before overlay slide-up starts
    overlaySlideMs: 900, // Matches CSS 0.9s slide-up duration
    reducedMotionDurationMs: 600,
    reducedMotionFadeMs: 360,
  },
  overlayEase: "cubic-bezier(0.77, 0, 0.175, 1)",
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function Preloader() {
  const lenis = useLenis();
  const { markActive, markDone } = usePreloaderState();

  const [mounted, setMounted] = useState(false);
  const [spinning, setSpinning] = useState(true);
  const [settled, setSettled] = useState(false);
  const [logoFading, setLogoFading] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [progressRatio, setProgressRatio] = useState(0);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const symbolRotatorRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);

  // Show preloader once per browser session; skip immediately on revisits.
  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const alreadySeen =
      window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1";

    if (alreadySeen) {
      window.__ojasPreloaderDone = true;
      markDone();
      window.dispatchEvent(new CustomEvent(PRELOADER_DONE_EVENT));
      setMounted(false);
      return;
    }

    document.body.classList.add("is-preloading");
    document.body.style.overflow = "hidden";
    markActive();
    setMounted(true);

    return () => {
      document.body.classList.remove("is-preloading");
      document.body.style.overflow = "";
    };
  }, [markActive, markDone]);

  // Keep Lenis stopped and anchored at top while the preloader is visible.
  useEffect(() => {
    if (!mounted || !lenis) return;
    lenis.scrollTo(0, { immediate: true });
    lenis.stop();
  }, [mounted, lenis]);

  useEffect(() => {
    if (!mounted) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let settledFlag = false;
    let exitStarted = false;
    const timeouts: number[] = [];
    const startTime = performance.now();

    let pageLoaded = document.readyState === "complete";
    let loadCompletedAt: number | null = pageLoaded ? startTime : null;

    const onWindowLoad = () => {
      pageLoaded = true;
      loadCompletedAt = performance.now();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    const settleSymbol = () => {
      if (settledFlag) return;
      settledFlag = true;
      setSpinning(false);
      requestAnimationFrame(() => {
        setSettled(true);
      });
    };

    const symbolNode = symbolRotatorRef.current;
    const onAnimationIteration = () => {
      if (
        performance.now() - startTime >=
        PRELOADER_CONFIG.timing.symbolMinSpinMs - 120
      ) {
        settleSymbol();
      }
    };

    if (prefersReducedMotion) {
      settledFlag = true;
      setSpinning(false);
      setSettled(true);
    } else {
      symbolNode?.addEventListener(
        "animationiteration",
        onAnimationIteration
      );
      timeouts.push(
        window.setTimeout(
          settleSymbol,
          PRELOADER_CONFIG.timing.spinFallbackMs
        )
      );
    }

    const finishPreloader = () => {
      if (completedRef.current) return;
      completedRef.current = true;

      window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
      document.body.classList.remove("is-preloading");
      document.body.style.overflow = "";

      window.__ojasPreloaderDone = true;
      markDone();
      window.dispatchEvent(new CustomEvent(PRELOADER_DONE_EVENT));
      setMounted(false);
    };

    const runExitSequence = () => {
      if (exitStarted) return;
      exitStarted = true;

      timeouts.push(
        window.setTimeout(
          () => {
            setLogoFading(true);

            timeouts.push(
              window.setTimeout(
                () => {
                  setExiting(true);

                  const overlay = overlayRef.current;
                  const onTransitionEnd = (event: TransitionEvent) => {
                    const expectedProp = prefersReducedMotion
                      ? "opacity"
                      : "transform";
                    if (
                      event.target === overlay &&
                      event.propertyName === expectedProp
                    ) {
                      finishPreloader();
                    }
                  };

                  overlay?.addEventListener("transitionend", onTransitionEnd);
                  timeouts.push(
                    window.setTimeout(
                      finishPreloader,
                      prefersReducedMotion
                        ? PRELOADER_CONFIG.timing.reducedMotionFadeMs + 80
                        : PRELOADER_CONFIG.timing.overlaySlideMs + 120
                    )
                  );
                },
                prefersReducedMotion
                  ? 60
                  : PRELOADER_CONFIG.timing.logoFadeDelayMs
              )
            );
          },
          prefersReducedMotion
            ? 80
            : PRELOADER_CONFIG.timing.postCompleteDelayMs
        )
      );
    };

    const targetDuration = prefersReducedMotion
      ? PRELOADER_CONFIG.timing.reducedMotionDurationMs
      : PRELOADER_CONFIG.timing.minLoadDurationMs;

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const rawTimeRatio = Math.min(elapsed / targetDuration, 1);
      const eased = easeInOutCubic(rawTimeRatio);

      let progress: number;
      if (!pageLoaded) {
        progress = Math.min(eased * 0.92, 0.92);
      } else if (rawTimeRatio < 1) {
        progress = eased;
      } else {
        const settleElapsed = loadCompletedAt ? now - loadCompletedAt : 250;
        const tail = Math.min(settleElapsed / 220, 1);
        progress = Math.min(1, 0.92 + 0.08 * tail);
      }

      const pct = Math.round(progress * 100);
      setProgressRatio(progress);
      setPercent(pct);

      if (progress >= 1 && pageLoaded && elapsed >= targetDuration) {
        setProgressRatio(1);
        setPercent(100);
        runExitSequence();
        return;
      }

      rafId = window.requestAnimationFrame(updateProgress);
    };

    rafId = window.requestAnimationFrame(updateProgress);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("load", onWindowLoad);
      symbolNode?.removeEventListener(
        "animationiteration",
        onAnimationIteration
      );
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [mounted, markDone]);

  if (!mounted) {
    return null;
  }

  const rootClasses = [
    "ojas-preloader",
    settled ? "is-settled" : "",
    logoFading ? "is-logo-fading" : "",
    exiting ? "is-exiting" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={overlayRef}
      className={rootClasses}
      style={{
        backgroundColor: PRELOADER_CONFIG.colors.overlayBg,
        transitionTimingFunction: PRELOADER_CONFIG.overlayEase,
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading Ojas Tech Studio"
    >
      <div className="ojas-preloader-inner">
        <div className="ojas-preloader-stage">
          <div className="ojas-preloader-symbol-wrap">
            <div
              ref={symbolRotatorRef}
              className={`ojas-preloader-symbol-rotator${
                spinning ? " is-spinning" : ""
              }`}
            >
              <Image
                src={PRELOADER_CONFIG.logoSrc}
                alt="Ojas Tech Studio symbol"
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 80vw, 440px"
                className="ojas-preloader-img ojas-preloader-img--symbol"
              />
            </div>
          </div>

          <Image
            src={PRELOADER_CONFIG.logoSrc}
            alt="Ojas Tech Studio"
            fill
            priority
            unoptimized
            sizes="(max-width: 640px) 80vw, 440px"
            className="ojas-preloader-img ojas-preloader-img--wordmark"
          />
        </div>

        <div className="ojas-preloader-progress">
          <div
            className="ojas-preloader-track"
            style={{ backgroundColor: PRELOADER_CONFIG.colors.trackBlue }}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <div
              className="ojas-preloader-fill"
              style={{
                backgroundColor: PRELOADER_CONFIG.colors.brandBlue,
                transform: `scaleX(${progressRatio.toFixed(4)})`,
              }}
            />
          </div>
          <span
            className="ojas-preloader-percent"
            style={{ color: PRELOADER_CONFIG.colors.brandBlue }}
          >
            {percent}%
          </span>
        </div>
      </div>
    </div>
  );
}
