"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

const SECTIONS = [
  { id: "top", label: "I" },
  { id: "pillars", label: "II" },
  { id: "brews", label: "III" },
  { id: "philosophy", label: "IV" },
  { id: "gallery", label: "V" },
  { id: "locations", label: "VI" },
];

export function ScrollRail() {
  const fillRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !fillRef.current) return;

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (fillRef.current) {
          fillRef.current.style.transform = `scaleY(${self.progress})`;
        }
      },
    });

    return () => {
      st.kill();
    };
  }, [reduced]);

  return (
    <aside
      aria-hidden
      className="pointer-events-none fixed left-[22px] top-0 z-30 hidden h-screen w-[1px] md:block"
    >
      <div className="absolute inset-0 bg-[color:var(--color-clay)]/40" />
      <div
        ref={fillRef}
        className="absolute inset-0 origin-top bg-[color:var(--color-ink)]"
        style={{ transform: "scaleY(0)" }}
      />
      <ul className="absolute inset-y-0 -left-[3px] flex flex-col justify-between py-24">
        {SECTIONS.map((s) => (
          <li key={s.id} className="pointer-events-auto">
            <a
              href={`#${s.id}`}
              className="group flex items-center gap-3"
              aria-label={`Jump to section ${s.label}`}
            >
              <span className="block h-[7px] w-[7px] rounded-full bg-[color:var(--color-clay)] transition-colors group-hover:bg-[color:var(--color-ember)]" />
              <span className="type-caption block -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                {s.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
