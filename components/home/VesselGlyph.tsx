"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import type { BrewId } from "@/content/brews";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

type Props = {
  id: BrewId;
  stroke?: string;
  className?: string;
};

export function VesselGlyph({ id, stroke = "currentColor", className }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const paths = svgRef.current?.querySelectorAll<SVGGraphicsElement>(
        "path, ellipse, circle, rect",
      );
      if (!paths || paths.length === 0) return;

      gsap.fromTo(
        paths,
        { drawSVG: "0% 0%" },
        {
          drawSVG: "0% 100%",
          duration: 1.1,
          ease: "power2.out",
          stagger: { each: 0.04, from: "start" },
        },
      );
    },
    { scope: svgRef, dependencies: [id, reduced] },
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 560 560"
      className={className}
      fill="none"
      aria-hidden
      style={{ overflow: "visible" }}
    >
      <g
        stroke={stroke}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {id === "pour-over" && <PourOver />}
        {id === "espresso" && <Espresso />}
        {id === "cold-brew" && <ColdBrew />}
        {id === "filter" && <Filter />}
      </g>
    </svg>
  );
}

function PourOver() {
  return (
    <>
      <path d="M280 60 Q280 90 280 110" />
      <circle cx="280" cy="120" r="2" fill="currentColor" />
      <path d="M150 170 L410 170 L300 430 L260 430 L150 170 Z" />
      <ellipse cx="280" cy="170" rx="130" ry="18" />
      <path d="M200 192 L270 410" opacity="0.55" />
      <path d="M240 192 L275 410" opacity="0.55" />
      <path d="M280 192 L280 410" opacity="0.55" />
      <path d="M320 192 L285 410" opacity="0.55" />
      <path d="M360 192 L290 410" opacity="0.55" />
      <path d="M410 200 Q460 230 440 290 Q425 320 395 330" />
      <ellipse cx="280" cy="440" rx="50" ry="10" />
      <path d="M225 440 Q225 520 280 520 Q335 520 335 440" />
    </>
  );
}

function Espresso() {
  return (
    <>
      <path d="M240 80 Q230 110 250 140 Q260 170 245 195" opacity="0.65" />
      <path d="M300 70 Q290 110 310 140 Q320 170 305 200" opacity="0.65" />
      <path d="M170 230 L390 230 Q390 380 280 400 Q170 380 170 230 Z" />
      <ellipse cx="280" cy="230" rx="110" ry="18" />
      <ellipse cx="280" cy="232" rx="95" ry="13" opacity="0.55" />
      <path d="M390 260 Q470 280 455 340 Q442 390 390 380" />
      <ellipse cx="280" cy="440" rx="180" ry="26" />
      <ellipse cx="280" cy="440" rx="150" ry="20" opacity="0.5" />
      <path d="M110 440 L200 440" opacity="0.6" />
    </>
  );
}

function ColdBrew() {
  return (
    <>
      <path d="M340 90 L360 440" />
      <path d="M340 90 L348 440" opacity="0.4" />
      <rect x="180" y="150" width="200" height="28" rx="4" />
      <path d="M190 178 L190 200 L370 200 L370 178" />
      <path d="M170 200 L170 460 Q170 490 210 490 L350 490 Q390 490 390 460 L390 200" />
      <path d="M175 215 L385 215" opacity="0.4" />
      <path d="M175 230 L385 230" opacity="0.3" />
      <path d="M175 300 Q260 288 385 300" opacity="0.7" />
      <rect x="210" y="320" width="50" height="50" transform="rotate(-8 235 345)" />
      <rect x="280" y="340" width="44" height="44" transform="rotate(10 302 362)" />
      <rect x="240" y="385" width="40" height="40" transform="rotate(-3 260 405)" />
    </>
  );
}

function Filter() {
  return (
    <>
      <path d="M170 140 L390 140 L320 290 Q320 330 360 360 L360 470 Q360 490 340 490 L220 490 Q200 490 200 470 L200 360 Q240 330 240 290 L170 140 Z" />
      <ellipse cx="280" cy="140" rx="110" ry="14" />
      <ellipse cx="280" cy="290" rx="40" ry="8" />
      <rect x="205" y="260" width="150" height="46" rx="4" />
      <path d="M205 283 L355 283" opacity="0.6" />
      <path d="M280 260 Q295 252 280 248 Q265 244 280 260" />
      <path
        d="M210 370 Q280 362 350 370 L350 470 Q350 482 340 482 L220 482 Q210 482 210 470 Z"
        opacity="0.15"
        fill="currentColor"
        stroke="none"
      />
      <path d="M210 370 Q280 362 350 370" opacity="0.55" />
    </>
  );
}
