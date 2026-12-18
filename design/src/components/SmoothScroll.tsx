"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ============================================================================
   LENIS SMOOTH SCROLL CONFIGURATION
   ============================================================================ */
const LENIS_CONFIG = {
  // Smooth scroll glide duration (seconds) and exponential ease-out curve
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  // Smooth mouse wheel scrolling while preserving natural mobile touch scroll
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  syncTouch: false,
  // Fixed navbar height offset (px) and duration for anchor scrollTo calls
  anchorOffset: -80,
  anchorDuration: 1.4,
};

export const PRELOADER_STORAGE_KEY = "ojas-preloader-seen";
export const PRELOADER_DONE_EVENT = "preloader:done";

declare global {
  interface Window {
    __ojasPreloaderDone?: boolean;
  }
}

interface PreloaderContextValue {
  isDone: boolean;
  isActive: boolean;
  markActive: () => void;
  markDone: () => void;
}

const LenisContext = createContext<Lenis | null>(null);

const PreloaderContext = createContext<PreloaderContextValue>({
  isDone: false,
  isActive: false,
  markActive: () => undefined,
  markDone: () => undefined,
});

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

export function usePreloaderState(): PreloaderContextValue {
  return useContext(PreloaderContext);
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const [isDone, setIsDone] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const isFirstRouteRef = useRef(true);

  const markActive = useCallback(() => {
    if (typeof window !== "undefined") {
      window.__ojasPreloaderDone = false;
    }
    setIsDone(false);
    setIsActive(true);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.stop();
    }
  }, []);

  const markDone = useCallback(() => {
    if (typeof window !== "undefined") {
      window.__ojasPreloaderDone = true;
    }
    setIsActive(false);
    setIsDone(true);

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      lenis.start();
    }
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const isAdminRoute = pathname?.startsWith("/admin");
    const alreadySeen =
      window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1";

    if (alreadySeen || isAdminRoute) {
      window.__ojasPreloaderDone = true;
      setIsDone(true);
      setIsActive(false);
    } else {
      window.__ojasPreloaderDone = false;
      setIsDone(false);
      setIsActive(true);
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    // Respect prefers-reduced-motion: fall back to native browser scrolling.
    if (reducedMotionQuery.matches) {
      return;
    }

    // Prevent React Strict Mode from creating duplicate Lenis instances.
    if (lenisRef.current) {
      return;
    }

    const lenis = new Lenis({
      duration: LENIS_CONFIG.duration,
      easing: LENIS_CONFIG.easing,
      smoothWheel: LENIS_CONFIG.smoothWheel,
      wheelMultiplier: LENIS_CONFIG.wheelMultiplier,
      touchMultiplier: LENIS_CONFIG.touchMultiplier,
      syncTouch: LENIS_CONFIG.syncTouch,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const preloaderFinished =
      window.__ojasPreloaderDone === true ||
      window.sessionStorage.getItem(PRELOADER_STORAGE_KEY) === "1" ||
      pathname?.startsWith("/admin");

    if (!preloaderFinished) {
      lenis.scrollTo(0, { immediate: true });
      lenis.stop();
    }

    const handlePreloaderDone = () => {
      lenis.scrollTo(0, { immediate: true });
      lenis.start();
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref === "#") return;

      let targetHash = "";
      if (rawHref.startsWith("#")) {
        targetHash = rawHref;
      } else {
        try {
          const url = new URL(anchor.href, window.location.origin);
          if (
            url.origin === window.location.origin &&
            url.pathname === window.location.pathname &&
            url.hash
          ) {
            targetHash = url.hash;
          }
        } catch {
          return;
        }
      }

      if (!targetHash) return;

      const sectionEl = document.querySelector<HTMLElement>(targetHash);
      if (!sectionEl) return;

      event.preventDefault();
      lenis.scrollTo(sectionEl, {
        offset: LENIS_CONFIG.anchorOffset,
        duration: LENIS_CONFIG.anchorDuration,
      });
    };

    window.addEventListener(PRELOADER_DONE_EVENT, handlePreloaderDone);
    document.addEventListener("click", handleAnchorClick);

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches && lenisRef.current) {
        gsap.ticker.remove(updateLenis);
        lenisRef.current.off("scroll", ScrollTrigger.update);
        lenisRef.current.destroy();
        lenisRef.current = null;
        setLenisInstance(null);
      }
    };

    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      window.removeEventListener(PRELOADER_DONE_EVENT, handlePreloaderDone);
      document.removeEventListener("click", handleAnchorClick);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
      gsap.ticker.remove(updateLenis);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  // Scroll to top immediately and refresh ScrollTrigger on every route change.
  useEffect(() => {
    if (isFirstRouteRef.current) {
      isFirstRouteRef.current = false;
      return;
    }

    const lenis = lenisRef.current;
    const hash = typeof window !== "undefined" ? window.location.hash : "";

    if (hash) {
      const targetEl = document.querySelector<HTMLElement>(hash);
      if (targetEl) {
        if (lenis) {
          lenis.scrollTo(targetEl, {
            offset: LENIS_CONFIG.anchorOffset,
            duration: LENIS_CONFIG.anchorDuration,
          });
        } else {
          targetEl.scrollIntoView();
        }
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
        return;
      }
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, [pathname]);

  const preloaderValue = useMemo<PreloaderContextValue>(
    () => ({
      isDone,
      isActive,
      markActive,
      markDone,
    }),
    [isDone, isActive, markActive, markDone]
  );

  return (
    <PreloaderContext.Provider value={preloaderValue}>
      <LenisContext.Provider value={lenisInstance}>
        {children}
      </LenisContext.Provider>
    </PreloaderContext.Provider>
  );
}
