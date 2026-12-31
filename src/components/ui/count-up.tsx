import { useEffect, useRef, useState } from "react";
import { useInViewOnce } from "@/hooks/use-in-view-once";

/**
 * Counts from 0 to `value` once it scrolls into view, easing out so it lands
 * softly. Reduced-motion visitors see the final number straight away.
 */
const CountUp = ({
  value,
  prefix = "",
  suffix = "",
  duration = 1800,
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInViewOnce(ref);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(Math.round((1 - Math.pow(1 - t, 4)) * value));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={`${prefix}${value.toLocaleString()}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {shown.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
};

export default CountUp;
