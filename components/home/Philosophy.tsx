"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { clipRevealDown, easeOutExpo } from "@/lib/motion";
import { site } from "@/content/site";

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative bg-[color:var(--color-paper-deep)] py-[var(--space-section)]"
      aria-labelledby="philosophy-title"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-12 gap-10 px-6 md:px-10">
        <div className="col-span-12 md:col-span-3">
          <Reveal>
            <p className="type-caption text-[color:var(--color-ink)]/60 md:sticky md:top-32">
              <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-[3px] rounded-full bg-[color:var(--color-ember)]" />
              {site.philosophy.eyebrow}
            </p>
          </Reveal>
        </div>

        <div className="col-span-12 md:col-span-9">
          <motion.h2
            id="philosophy-title"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={clipRevealDown}
            className="type-display text-[clamp(2.5rem,5.5vw,5.5rem)] text-[color:var(--color-ink)]"
          >
            &ldquo;
            <span className="type-italic">{site.philosophy.quote}</span>
            &rdquo;
          </motion.h2>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
            {site.philosophy.body.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.8,
                  ease: easeOutExpo,
                  delay: 0.2 + i * 0.15,
                }}
                className="type-body-lg text-[color:var(--color-ink)]/85"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <Reveal delay={0.4} className="mt-16 flex items-center gap-4">
            <div className="h-px w-14 bg-[color:var(--color-ink)]/40" />
            <span className="type-caption text-[color:var(--color-ink)]/60">
              Aditi & the team
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
