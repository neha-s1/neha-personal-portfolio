import { useEffect, useState, type RefObject } from "react";

/** True once the element has been at least `threshold` visible; stays true. */
export const useInViewOnce = (ref: RefObject<Element>, threshold = 0.1) => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
};
