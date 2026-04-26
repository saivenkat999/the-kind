"use client";

import { motion } from "motion/react";
import { brews } from "@/content/brews";
import { VesselGlyph } from "@/components/home/VesselGlyph";

export function BrewMorphMobile() {
  return (
    <section
      id="brews"
      aria-labelledby="brews-mobile-title"
      className="relative bg-[color:var(--color-paper)] py-[var(--space-section)] lg:hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-4">
          <p className="type-caption text-[color:var(--color-clay)]">
            Brew morph · Four ways to pour
          </p>
          <h2
            id="brews-mobile-title"
            className="type-h2 max-w-[18ch] text-[color:var(--color-ink)]"
          >
            A <span className="type-italic">different cup</span> for every
            hour.
          </h2>
        </div>

        <ul className="mt-16 flex flex-col gap-8">
          {brews.map((b, i) => (
            <motion.li
              key={b.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
                delay: (i % 2) * 0.08,
              }}
              className="relative overflow-hidden"
              style={{
                background: `radial-gradient(ellipse at 70% 30%, ${b.palette.backdropFrom} 0%, ${b.palette.backdropTo} 75%)`,
              }}
            >
              <div
                className="grid grid-cols-[1fr_auto] gap-5 p-7"
                style={{ color: b.palette.ink }}
              >
                <div className="flex flex-col gap-4">
                  <span
                    className="type-caption"
                    style={{ color: b.palette.accent }}
                  >
                    0{i + 1} · {b.origin}
                  </span>
                  <h3 className="type-h2 text-[clamp(2rem,8vw,2.75rem)] leading-[1]">
                    {b.name.split(" ").map((w, idx, arr) => {
                      const italic =
                        w.toLowerCase() === b.italic.toLowerCase();
                      return (
                        <span key={idx}>
                          {italic ? (
                            <span
                              className="type-italic"
                              style={{ color: b.palette.accent }}
                            >
                              {w}
                            </span>
                          ) : (
                            w
                          )}
                          {idx < arr.length - 1 && " "}
                        </span>
                      );
                    })}
                  </h3>
                  <div className="flex flex-wrap gap-x-2 gap-y-1">
                    {b.notes.map((n) => (
                      <span
                        key={n}
                        className="type-italic text-lg"
                        style={{ color: b.palette.ink, opacity: 0.9 }}
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                  <p
                    className="type-body text-sm"
                    style={{ color: b.palette.ink, opacity: 0.82 }}
                  >
                    {b.method}
                  </p>
                </div>
                <div
                  className="h-[160px] w-[140px] shrink-0 self-end"
                  style={{ color: b.palette.ink }}
                >
                  <VesselGlyph id={b.id} className="h-full w-full" />
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
