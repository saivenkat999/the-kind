"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { brews, type Brew } from "@/content/brews";
import { VesselGlyph } from "@/components/home/VesselGlyph";
import { IngredientScatter } from "@/components/home/IngredientScatter";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(useGSAP, ScrambleTextPlugin);

const VH = 100; // each brew gets one viewport of scroll

export function BrewMorph() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const originRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    () => {
      if (reduced) return;
      const el = originRefs.current[active];
      if (!el) return;
      gsap.to(el, {
        duration: 0.55,
        ease: "none",
        scrambleText: {
          text: brews[active].origin,
          chars: "upperAndLowerCase",
          speed: 0.6,
          revealDelay: 0.08,
        },
      });
    },
    { dependencies: [active, reduced] },
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      brews.length - 1,
      Math.max(0, Math.floor(v * brews.length - 0.0001)),
    );
    if (idx !== active) setActive(idx);
  });

  // Title marquee: translates -100% per brew. Total translate = -(N-1)/N * 100%
  const marqueeX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${((brews.length - 1) / brews.length) * 100}%`],
  );

  // Text column: step -100% per brew (each row is 1/N of the column height)
  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${((brews.length - 1) / brews.length) * 100}%`],
  );

  const current = brews[active];
  const next = brews[(active + 1) % brews.length];
  const prev = brews[(active - 1 + brews.length) % brews.length];

  // Keyboard nav
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        goTo(Math.min(brews.length - 1, active + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goTo(Math.max(0, active - 1));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  function goTo(idx: number) {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const totalScroll = rect.height - window.innerHeight;
    const target =
      window.scrollY + rect.top + (idx / brews.length) * totalScroll + 4;
    window.scrollTo({ top: target, behavior: "smooth" });
  }

  return (
    <section
      id="brews"
      ref={sectionRef}
      aria-labelledby="brews-title"
      className="relative hidden lg:block"
      style={{ height: `${VH * brews.length}vh` }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Animated backdrop */}
        <Backdrop brew={current} />

        {/* Scatter — AnimatePresence per brew so marks fade in/out together */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id + "-scatter"}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <IngredientScatter id={current.id} stroke={current.palette.ink} />
          </motion.div>
        </AnimatePresence>

        {/* Header row */}
        <div className="relative z-10 flex items-center justify-between px-10 pt-36">
          <p
            className="type-caption"
            style={{ color: current.palette.ink, opacity: 0.72 }}
          >
            <span
              className="mr-2 inline-block h-1.5 w-1.5 -translate-y-[3px] rounded-full"
              style={{ background: current.palette.accent }}
            />
            Brew morph · 0{current.index + 1} / 0{brews.length}
          </p>
          <h2
            id="brews-title"
            className="type-caption"
            style={{ color: current.palette.ink, opacity: 0.72 }}
          >
            Four ways to pour
          </h2>
        </div>

        {/* Title marquee (horizontal track holding all 4 titles) */}
        <div className="pointer-events-none absolute inset-x-0 top-[38%] z-10 -translate-y-1/2 overflow-hidden">
          <motion.div
            className="flex whitespace-nowrap"
            style={{ x: reduced ? "0%" : marqueeX, width: `${brews.length * 100}%` }}
          >
            {brews.map((b) => (
              <div
                key={b.id}
                className="flex shrink-0 items-center justify-center"
                style={{ width: `${100 / brews.length}%` }}
              >
                <span
                  className="type-display text-center leading-[0.92]"
                  style={{
                    fontSize: "clamp(6rem, 13vw, 15rem)",
                    color: b.palette.ink,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {b.name.split(" ").map((w, i, arr) => {
                    const lower = w.toLowerCase();
                    const italic =
                      lower === b.italic.toLowerCase() ||
                      lower === b.italic.toLowerCase().replace(/^/, "");
                    return (
                      <span key={i}>
                        {italic ? (
                          <span className="type-italic" style={{ color: b.palette.accent }}>
                            {w}
                          </span>
                        ) : (
                          w
                        )}
                        {i < arr.length - 1 && " "}
                      </span>
                    );
                  })}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Vessel — crossfade */}
        <div className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + "-vessel"}
              className="h-[62vh] max-h-[640px] w-[62vh] max-w-[640px]"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ color: current.palette.ink }}
            >
              <VesselGlyph id={current.id} className="h-full w-full" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Text column — left, vertical translate per brew */}
        <div
          className="absolute bottom-24 left-10 z-10 h-[28vh] w-[320px] overflow-hidden"
          style={{ color: current.palette.ink }}
        >
          <motion.ul
            style={{ y: reduced ? "0%" : textY }}
            className="flex h-full flex-col"
          >
            {brews.map((b, bi) => (
              <li
                key={b.id}
                className="flex h-full shrink-0 flex-col justify-end"
              >
                <span
                  ref={(el) => {
                    originRefs.current[bi] = el;
                  }}
                  className="type-caption"
                  style={{ color: b.palette.accent }}
                >
                  {b.origin}
                </span>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                  {b.notes.map((n) => (
                    <span
                      key={n}
                      className="type-italic text-[1.35rem] leading-tight"
                      style={{ color: b.palette.ink }}
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <p
                  className="type-body mt-4 max-w-[30ch]"
                  style={{ color: b.palette.ink, opacity: 0.82 }}
                >
                  {b.method}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Circle arrow nav — bottom right, 81x81, 30px gap (per Figma findings) */}
        <div className="absolute bottom-24 right-10 z-10 flex items-center gap-[30px]">
          <CircleArrow
            direction="prev"
            label={`Previous brew: ${prev.name}`}
            onClick={() => goTo(Math.max(0, active - 1))}
            disabled={active === 0}
            color={current.palette.ink}
            surface={current.palette.accent}
          />
          <div
            className="type-caption select-none"
            style={{ color: current.palette.ink, opacity: 0.7 }}
          >
            0{current.index + 1} / 0{brews.length}
          </div>
          <CircleArrow
            direction="next"
            label={`Next brew: ${next.name}`}
            onClick={() =>
              goTo(Math.min(brews.length - 1, active + 1))
            }
            disabled={active === brews.length - 1}
            color={current.palette.ink}
            surface={current.palette.accent}
          />
        </div>
      </div>
    </section>
  );
}

function Backdrop({ brew }: { brew: Brew }) {
  return (
    <AnimatePresence mode="sync">
      <motion.div
        key={brew.id + "-bg"}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: `radial-gradient(ellipse at center, ${brew.palette.backdropFrom} 0%, ${brew.palette.backdropTo} 70%)`,
        }}
      />
    </AnimatePresence>
  );
}

function CircleArrow({
  direction,
  label,
  onClick,
  disabled,
  color,
  surface,
}: {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
  disabled?: boolean;
  color: string;
  surface: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="group relative grid h-[81px] w-[81px] shrink-0 place-items-center rounded-full border transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[2px] disabled:opacity-30 disabled:hover:translate-y-0"
      style={{
        borderColor: color,
        background: `color-mix(in oklab, ${surface} 18%, transparent)`,
        backdropFilter: "blur(4px)",
        color,
      }}
    >
      <svg
        width="14"
        height="30"
        viewBox="0 0 14 30"
        fill="none"
        aria-hidden
        style={{
          transform:
            direction === "prev" ? "scaleX(-1)" : undefined,
        }}
      >
        <path
          d="M1 1 L13 15 L1 29"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
