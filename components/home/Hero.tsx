"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/content/site";
import { easeOutExpo } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const ornRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: bgRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      gsap.to(ornRef.current, {
        rotate: 60,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  const words = site.hero.headline.split(" ");
  const words2 = site.hero.headline2.split(" ");

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[color:var(--color-paper)]"
      aria-labelledby="hero-title"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10 will-change-transform"
        style={{ top: "-6%", height: "112%" }}
      >
        <Image
          src="/media/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.5]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--color-paper)] via-[color:var(--color-paper)]/25 to-[color:var(--color-paper)]" />
        <div className="absolute inset-0 bg-[color:var(--color-paper)]/20 mix-blend-multiply" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-between px-6 pt-36 pb-16 md:px-10 md:pt-44 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.1 }}
          className="type-caption text-[color:var(--color-clay)]"
        >
          {site.hero.eyebrow}
        </motion.p>

        <div className="mt-16 md:mt-24">
          <h1
            id="hero-title"
            className="type-display max-w-[20ch] text-[color:var(--color-ink)]"
          >
            <span className="block">
              {words.map((w, i) => (
                <PourWord
                  key={`w1-${i}`}
                  word={w}
                  italicIf={(x) => x.toLowerCase() === "kind"}
                  delay={0.25 + i * 0.1}
                />
              ))}
            </span>
            <span className="block">
              {words2.map((w, i) => (
                <PourWord
                  key={`w2-${i}`}
                  word={w}
                  italicIf={(x) => x.toLowerCase().startsWith("planet")}
                  delay={0.25 + (words.length + i) * 0.1}
                />
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 1.15 }}
            className="type-body-lg mt-10 max-w-xl"
          >
            {site.hero.lede}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 1.3 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <Link
              href={site.hero.cta.href}
              className="type-caption group inline-flex items-center gap-3 bg-[color:var(--color-ink)] px-7 py-4 text-[color:var(--color-on-ink)] transition-opacity hover:opacity-88"
            >
              {site.hero.cta.label}
              <span
                aria-hidden
                className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
              >
                →
              </span>
            </Link>
            <span className="type-caption text-[color:var(--color-clay)]">
              Three rooms · Indiranagar · JP Nagar · Bellandur
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-20 flex items-end justify-between"
          aria-hidden
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-16 bg-[color:var(--color-clay)]" />
            <span className="type-caption text-[color:var(--color-clay)]">
              Scroll to pour
            </span>
          </div>
          <div className="hidden items-end gap-10 md:flex">
            <Figure label="Roasted weekly" value="+300 kg" />
            <Figure label="Rooms" value="03" />
            <Figure label="Est." value="MMXIX" />
          </div>
        </motion.div>
      </div>

      <div
        ref={ornRef}
        aria-hidden
        className="pointer-events-none absolute top-24 right-6 hidden h-36 w-36 opacity-60 md:block lg:right-16 lg:h-48 lg:w-48"
      >
        <Image
          src="/media/ornament.png"
          alt=""
          fill
          sizes="(min-width:1024px) 192px, 144px"
          className="object-contain mix-blend-multiply"
        />
      </div>

      <SteamWisps />
    </section>
  );
}

function PourWord({
  word,
  italicIf,
  delay,
}: {
  word: string;
  italicIf: (w: string) => boolean;
  delay: number;
}) {
  const isItalic = italicIf(word);
  const clean = word.replace(/[^a-zA-Z]$/, "");
  const trailing = word.slice(clean.length);

  return (
    <motion.span
      className="mr-[0.22em] inline-block overflow-hidden align-bottom"
      initial={{ clipPath: "inset(0 0 100% 0)", y: "0.08em" }}
      animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
      transition={{ duration: 1.0, ease: easeOutExpo, delay }}
    >
      {isItalic ? <span className="type-italic">{clean}</span> : clean}
      {trailing}
    </motion.span>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="type-caption text-[color:var(--color-clay)]">
        {label}
      </span>
      <span className="type-h3 mt-1">{value}</span>
    </div>
  );
}

function SteamWisps() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[38%] hidden -translate-x-1/2 opacity-40 md:block"
      width="220"
      height="140"
      viewBox="0 0 220 140"
      fill="none"
    >
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${40 + i * 45} 130 C${30 + i * 45} 90, ${60 + i * 45} 60, ${40 + i * 45} 10`}
          stroke="var(--color-clay)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.55"
          style={{
            transformOrigin: `${40 + i * 45}px 130px`,
            animation: `wisp ${5 + i * 0.7}s ease-in-out ${i * 0.4}s infinite`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes wisp {
          0%,
          100% {
            opacity: 0.1;
            transform: translateY(0) scaleY(1);
          }
          50% {
            opacity: 0.55;
            transform: translateY(-14px) scaleY(1.06);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          path {
            animation: none !important;
            opacity: 0.2 !important;
          }
        }
      `}</style>
    </svg>
  );
}
