"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

interface MagneticProps {
  children: ReactNode;
}

// Quanto o conteúdo acompanha o mouse: 0 não se mexe, 1 segue por completo.
const STRENGTH = 0.3;
const SPRING = { stiffness: 200, damping: 15, mass: 0.2 };

export function Magnetic({ children }: MagneticProps) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    // No toque não há ponteiro para seguir.
    if (event.pointerType !== "mouse" || shouldReduceMotion) return;

    const area = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - area.left - area.width / 2) * STRENGTH);
    y.set((event.clientY - area.top - area.height / 2) * STRENGTH);
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="flex" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <motion.div className="flex flex-1" style={{ x: springX, y: springY }}>
        {children}
      </motion.div>
    </div>
  );
}
