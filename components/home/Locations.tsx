"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { easeOutExpo } from "@/lib/motion";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function Locations() {
  return (
    <section
      id="locations"
      className="relative bg-[color:var(--color-paper-deep)] py-[var(--space-section)]"
      aria-labelledby="locations-title"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="type-caption text-[color:var(--color-ink)]/60">
                Three rooms · Bengaluru
              </p>
              <h2
                id="locations-title"
                className="type-h2 mt-4 max-w-[20ch] text-[color:var(--color-ink)]"
              >
                Find the room that <span className="type-italic">suits</span>{" "}
                your hour.
              </h2>
            </div>
            <p className="type-body max-w-md md:text-right">
              Walk-ins welcome. Call ahead if it&rsquo;s a big table or a big
              ask — we&rsquo;ll make room.
            </p>
          </div>
        </Reveal>

        <div
          className="mt-20 grid grid-cols-1 gap-px bg-[color:var(--color-clay)]/60 md:grid-cols-3"
          style={{ perspective: "1400px" }}
        >
          {site.locations.map((loc, i) => (
            <LocationCard key={loc.slug} loc={loc} index={i} />
          ))}
        </div>

        <Reveal delay={0.2} className="mt-20 flex items-center gap-4">
          <div className="h-px flex-1 bg-[color:var(--color-clay)]/50" />
          <span className="type-caption text-[color:var(--color-ink)]/60">
            Roastery open 8 AM · Kitchen last order 9:30 PM
          </span>
          <div className="h-px flex-1 bg-[color:var(--color-clay)]/50" />
        </Reveal>
      </div>
    </section>
  );
}

function LocationCard({
  loc,
  index,
}: {
  loc: (typeof site.locations)[number];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  function onMove(e: React.MouseEvent) {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const rx = (e.clientY - r.top) / r.height - 0.5;
    const ry = (e.clientX - r.left) / r.width - 0.5;
    ref.current.style.transform = `rotateX(${-rx * 6}deg) rotateY(${ry * 6}deg) translateZ(0)`;
  }
  function onLeave() {
    if (!ref.current) return;
    ref.current.style.transform = "rotateX(0) rotateY(0) translateZ(0)";
  }

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.8,
        ease: easeOutExpo,
        delay: index * 0.12,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative flex min-h-[22rem] flex-col gap-6 bg-[color:var(--color-paper-deep)] p-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:p-12"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="flex items-baseline justify-between"
        style={{ transform: "translateZ(16px)" }}
      >
        <span className="type-caption text-[color:var(--color-clay)]">
          0{index + 1}
        </span>
        <span className="type-caption inline-flex items-center gap-2 text-[color:var(--color-clay)]">
          <span className="block h-1.5 w-1.5 rounded-full bg-[color:var(--color-moss)]" />
          Open today
        </span>
      </div>

      <h3
        className="type-h2 text-[clamp(2rem,3.2vw,3rem)] text-[color:var(--color-ink)]"
        style={{ transform: "translateZ(28px)" }}
      >
        <span className="type-italic">{loc.name}</span>
      </h3>

      <p
        className="type-body max-w-[36ch] text-[color:var(--color-ink)]/80"
        style={{ transform: "translateZ(12px)" }}
      >
        {loc.address}
      </p>

      <div
        className="mt-auto flex items-center justify-between border-t border-[color:var(--color-clay)]/60 pt-6"
        style={{ transform: "translateZ(22px)" }}
      >
        <a
          href={loc.phoneHref}
          className="type-body text-[color:var(--color-ink)] underline-offset-4 hover:underline"
          aria-label={`Call ${loc.name} at ${loc.phone}`}
        >
          +91 {loc.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}
        </a>
        <span
          aria-hidden
          className="text-lg text-[color:var(--color-clay)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:text-[color:var(--color-ember)]"
        >
          →
        </span>
      </div>
    </motion.article>
  );
}
