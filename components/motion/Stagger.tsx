"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, staggerParent } from "@/lib/motion";

type StaggerProps = {
  children: ReactNode;
  childVariants?: Variants;
  delayChildren?: number;
  staggerChildren?: number;
  amount?: number;
  className?: string;
};

export function Stagger({
  children,
  delayChildren = 0,
  staggerChildren = 0.08,
  amount = 0.2,
  className,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={staggerParent(delayChildren, staggerChildren)}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  as?: "div" | "li" | "article" | "span";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={variants}>
      {children}
    </Tag>
  );
}
