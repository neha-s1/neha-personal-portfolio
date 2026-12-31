import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Two large, heavily blurred teal and iris blobs fixed behind the whole page.
 * They drift very slowly, so the site gets a soft wash of colour without any
 * motion that competes with content.
 */
export const AuroraBackground = () => {
  const blob = (colour: string, strength: number) =>
    `radial-gradient(closest-side, rgb(var(${colour}) / ${strength}), transparent)`;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="aurora-blob absolute -top-[25%] -left-[15%] h-[80vh] w-[70vw]"
        style={{ background: blob("--brand", 0.1), animation: "aurora-a 26s ease-in-out infinite" }}
      />
      <div
        className="aurora-blob absolute top-[30%] -right-[20%] h-[85vh] w-[65vw]"
        style={{ background: blob("--iris", 0.1), animation: "aurora-b 32s ease-in-out infinite" }}
      />
      <div
        className="aurora-blob absolute -bottom-[30%] left-[15%] h-[75vh] w-[60vw]"
        style={{ background: blob("--brand", 0.07), animation: "aurora-a 38s ease-in-out infinite reverse" }}
      />
    </div>
  );
};

/** A thin teal-to-iris bar along the top edge that fills as you scroll. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-brand via-iris to-brand"
    />
  );
};

/**
 * Wraps content in a card whose border and background light up around the
 * cursor. Pass the same classes you would give a Card.
 */
export const SpotlightCard = ({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & HTMLAttributes<HTMLDivElement>) => {
  const ref = useRef<HTMLDivElement>(null);
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={onPointerMove} className={cn("spotlight", className)} {...rest}>
      {children}
    </div>
  );
};
