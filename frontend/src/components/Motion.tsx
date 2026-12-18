"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import type { ReactNode } from "react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}

export function HeroMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}

export function Drift({
  children,
  className,
  duration = 8,
  delay = 0,
}: {
  children?: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -13, 0], rotate: [0, 2, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

export function KineticWord({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={className}
      initial={reduce ? false : { opacity: 0, y: "105%" }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.18, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Per-letter staggered entrance animation for hero display text.
 * Preserves full accessible text via aria-label and respects reduced motion.
 */
export function LetterReveal({
  text,
  className,
  delay = 0,
  stagger = 0.032,
  as = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "span" | "div";
}) {
  const reduce = useReducedMotion();
  const ContainerTag = as === "div" ? motion.div : motion.span;

  if (reduce) {
    return as === "div" ? (
      <div className={className}>{text}</div>
    ) : (
      <span className={className}>{text}</span>
    );
  }

  return (
    <ContainerTag
      className={className}
      aria-label={text}
      style={{ display: "inline-flex", flexWrap: "wrap", overflow: "visible", paddingBottom: "0.14em", marginBottom: "-0.14em" }}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {Array.from(text).map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}
          variants={{
            hidden: { opacity: 0, y: "110%", rotateX: -55 },
            visible: {
              opacity: 1,
              y: 0,
              rotateX: 0,
              transition: {
                duration: 0.58,
                ease: EASE_OUT_EXPO,
              },
            },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </ContainerTag>
  );
}

/**
 * Word-by-word scroll-triggered reveal for editorial section headings.
 */
export function SplitTextReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;

  const lines = text.split("\n");
  const accessibleText = text.replace(/\s+/g, " ").trim();
  return (
    <span className={className} aria-label={accessibleText}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} style={{ display: "block" }}>
          {line.split(" ").map((word, wordIndex) => (
            <span
              key={`${lineIndex}-${wordIndex}`}
              style={{
                display: "inline-block",
                overflow: "hidden",
                verticalAlign: "bottom",
                marginRight: "0.24em",
              }}
            >
              <motion.span
                aria-hidden="true"
                style={{ display: "inline-block" }}
                initial={{ opacity: 0, y: "100%" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.62,
                  delay: delay + (lineIndex * 0.14) + wordIndex * 0.045,
                  ease: EASE_OUT_EXPO,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/**
 * Subtle top scroll progress bar matching Ojas brand colors.
 */
export function ScrollProgressBar() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2.5px",
        transformOrigin: "0%",
        background: "linear-gradient(90deg, #253895, #526ee8, #8b9cf4)",
        zIndex: 120,
        pointerEvents: "none",
      }}
    />
  );
}
