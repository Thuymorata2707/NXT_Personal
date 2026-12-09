import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export default function CursorSpotlight() {
  const reduceMotion = useReducedMotion();
  const pointerX = useSpring(useMotionValue(-400), { stiffness: 150, damping: 28, mass: 0.45 });
  const pointerY = useSpring(useMotionValue(-400), { stiffness: 150, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return undefined;
    const move = (event) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [pointerX, pointerY, reduceMotion]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 hidden size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/[0.075] blur-3xl lg:block"
      style={{ x: pointerX, y: pointerY }}
    />
  );
}
