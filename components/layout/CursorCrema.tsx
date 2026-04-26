"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function CursorCrema() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    // Don't enable on coarse pointers (touch)
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    const el = ref.current;
    if (!el) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let hovering = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";
    };

    const onEnterLink = () => {
      hovering = true;
      el.dataset.hover = "true";
    };
    const onLeaveLink = () => {
      hovering = false;
      delete el.dataset.hover;
    };

    const tick = () => {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      const scale = hovering ? 2.6 : 1;
      el.style.transform = `translate3d(${x - 14}px, ${y - 14}px, 0) scale(${scale})`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });
    const hoverables = document.querySelectorAll<HTMLElement>(
      "a, button, [data-hover]",
    );
    hoverables.forEach((h) => {
      h.addEventListener("mouseenter", onEnterLink);
      h.addEventListener("mouseleave", onLeaveLink);
    });

    const onLeaveWin = () => {
      el.style.opacity = "0";
    };
    document.addEventListener("mouseleave", onLeaveWin);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      hoverables.forEach((h) => {
        h.removeEventListener("mouseenter", onEnterLink);
        h.removeEventListener("mouseleave", onLeaveLink);
      });
      document.removeEventListener("mouseleave", onLeaveWin);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[28px] w-[28px] rounded-full opacity-0 mix-blend-multiply md:block"
      style={{
        background:
          "radial-gradient(circle at 35% 35%, rgba(197,80,46,0.85), rgba(197,80,46,0.25) 60%, transparent 72%)",
        filter: "blur(4px)",
        transition:
          "opacity 180ms ease, transform 0ms linear",
        willChange: "transform",
      }}
    />
  );
}
