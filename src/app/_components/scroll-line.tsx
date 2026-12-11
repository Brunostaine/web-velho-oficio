"use client";

import { motion, useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";

interface ScrollLineProps {
  children: ReactNode;
}

export function ScrollLine({ children }: ScrollLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Vai de 0 a 1 enquanto o bloco atravessa a tela.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <div ref={ref} className="relative pl-8 md:pl-14">
      <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-border" />
      <motion.span
        aria-hidden
        className="absolute inset-y-0 left-0 w-px origin-top bg-primary motion-reduce:transform-none!"
        style={{ scaleY: scrollYProgress }}
      />
      {children}
    </div>
  );
}
