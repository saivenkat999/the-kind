"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/motion/Reveal";
import { easeOutExpo } from "@/lib/motion";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(useGSAP);

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (reduced || !isDesktop) return;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getDistance = () => track.scrollWidth - window.innerWidth + 120;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (counterRef.current) {
              const idx = Math.min(
                site.gallery.length,
                Math.max(
                  1,
                  Math.round(self.progress * site.gallery.length + 0.5),
                ),
              );
              counterRef.current.textContent = `${String(idx).padStart(2, "0")} / ${String(site.gallery.length).padStart(2, "0")}`;
            }
          },
        },
      });
    },
    { scope: sectionRef, dependencies: [reduced, isDesktop] },
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[color:var(--color-paper)] py-[var(--space-section)] lg:py-0"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-[1400px] px-6 pt-0 md:px-10 lg:pt-[var(--space-section)]">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2
              id="gallery-title"
              className="type-h2 max-w-[20ch] text-[color:var(--color-ink)]"
            >
              A <span className="type-italic">quiet hour</span>, photographed.
            </h2>
            <div className="flex items-center gap-6 md:text-right">
              <p className="type-body max-w-sm">
                Drop in for coffee. Stay for a slow lunch. Wander out when the
                light changes.
              </p>
              <span
                ref={counterRef}
                className="type-caption hidden shrink-0 text-[color:var(--color-clay)] lg:block"
              >
                01 / 0{site.gallery.length}
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Horizontal-scroll track on lg+, grid fallback below */}
      <div className="hidden lg:block">
        <div className="relative mt-16 h-[100svh] overflow-hidden">
          <div
            ref={trackRef}
            className="absolute inset-y-0 left-0 flex items-center gap-10 pl-10 pr-32 will-change-transform"
            style={{ width: "max-content" }}
          >
            {site.gallery.map((g, i) => (
              <GalleryTile
                key={g.src}
                src={g.src}
                alt={g.alt}
                index={i}
                total={site.gallery.length}
                shape={tileShape(i)}
              />
            ))}
            <div className="flex w-[40vw] shrink-0 items-center justify-center">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="h-px w-16 bg-[color:var(--color-clay)]" />
                <p className="type-italic text-[color:var(--color-moss)] text-3xl">
                  fin.
                </p>
                <p className="type-caption text-[color:var(--color-clay)]">
                  Scroll on for a room near you
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/tablet fallback: vertical grid */}
      <div className="mx-auto mt-14 grid max-w-[1400px] grid-cols-2 gap-3 px-6 md:gap-5 md:px-10 lg:hidden">
        {site.gallery.map((g, i) => (
          <motion.figure
            key={g.src}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: easeOutExpo,
              delay: (i % 2) * 0.1,
            }}
            className={`relative overflow-hidden bg-[color:var(--color-paper-deep)] ${i % 3 === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[3/4]"}`}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

type Shape = {
  w: string;
  h: string;
  offsetY: string;
};

function tileShape(i: number): Shape {
  // Asymmetric rhythm — tall, short, wide, tall, short, wide
  const p: Shape[] = [
    { w: "w-[28vw]", h: "h-[72vh]", offsetY: "translate-y-[-2vh]" },
    { w: "w-[22vw]", h: "h-[56vh]", offsetY: "translate-y-[6vh]" },
    { w: "w-[34vw]", h: "h-[60vh]", offsetY: "translate-y-[0]" },
    { w: "w-[26vw]", h: "h-[70vh]", offsetY: "translate-y-[-4vh]" },
    { w: "w-[24vw]", h: "h-[52vh]", offsetY: "translate-y-[8vh]" },
    { w: "w-[30vw]", h: "h-[64vh]", offsetY: "translate-y-[2vh]" },
  ];
  return p[i % p.length];
}

function GalleryTile({
  src,
  alt,
  index,
  total,
  shape,
}: {
  src: string;
  alt: string;
  index: number;
  total: number;
  shape: Shape;
}) {
  return (
    <figure
      className={`group relative shrink-0 overflow-hidden bg-[color:var(--color-paper-deep)] ${shape.w} ${shape.h} ${shape.offsetY}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width:1024px) 34vw, 100vw"
        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
      />
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-[color:var(--color-ink)]/90 via-[color:var(--color-ink)]/40 to-transparent p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
        <span className="type-caption text-[color:var(--color-on-ink)]/75">
          Frame {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <p className="type-body text-[color:var(--color-on-ink)] mt-1 max-w-[34ch]">
          {alt}
        </p>
      </figcaption>
    </figure>
  );
}
