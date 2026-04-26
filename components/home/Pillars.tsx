"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { site } from "@/content/site";

export function Pillars() {
  return (
    <section
      id="pillars"
      className="relative bg-[color:var(--color-paper)] py-[var(--space-section)]"
      aria-labelledby="pillars-title"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="type-caption text-[color:var(--color-clay)]">
                Four pillars
              </p>
              <h2
                id="pillars-title"
                className="type-h2 mt-4 max-w-[16ch] text-[color:var(--color-ink)]"
              >
                The four things we never cut corners on.
              </h2>
            </div>
            <p className="type-body max-w-md md:text-right">
              A shorthand for how we think — and how we hope you feel when
              you&rsquo;re with us.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 h-px w-full bg-[color:var(--color-clay)] opacity-50" />

        <Stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          staggerChildren={0.1}
        >
          {site.pillars.map((p) => (
            <StaggerItem
              key={p.label}
              as="article"
              className="group relative flex flex-col gap-6 border-b border-[color:var(--color-clay)]/60 px-0 py-10 md:border-b-0 md:border-r md:px-8 md:py-12 md:last:border-r-0 md:odd:border-b md:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:[&:nth-child(n)]:border-b-0"
            >
              <div className="flex items-baseline justify-between">
                <span className="type-numeral text-[2.5rem] leading-none md:text-[3rem]">
                  {p.numeral}
                </span>
                <span className="type-caption text-[color:var(--color-clay)]">
                  0{site.pillars.indexOf(p) + 1} / 0{site.pillars.length}
                </span>
              </div>
              <h3 className="type-h3 text-[color:var(--color-ink)]">
                {p.label.split(" ")[0]}{" "}
                <span className="type-italic">{p.label.split(" ")[1]}</span>
              </h3>
              <p className="type-body text-[color:var(--color-ink)]/80 max-w-[32ch]">
                {p.copy}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
