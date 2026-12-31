import { useEffect, useState } from "react";

const GLYPHS = "01<>/{}[]#$%&*+=_-;:";

/**
 * Resolves text left to right out of random code glyphs, like output
 * streaming into a terminal. Spaces and punctuation stay put so the line
 * never reflows. Shows the final text at once for reduced-motion visitors.
 */
const ScrambleText = ({
  text,
  delay = 300,
  duration = 1400,
  className = "",
}: {
  text: string;
  delay?: number;
  duration?: number;
  className?: string;
}) => {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOutput(text);
      return;
    }

    let frame = 0;
    let start = 0;
    const scramble = (resolved: number) =>
      text
        .split("")
        .map((ch, i) => {
          if (i < resolved || !/[a-z0-9]/i.test(ch)) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

    setOutput(scramble(0));
    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start - delay;
      const progress = Math.min(1, Math.max(0, elapsed / duration));
      // Ease out so the last characters settle gently.
      const eased = 1 - Math.pow(1 - progress, 2);
      setOutput(scramble(Math.floor(eased * text.length)));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setOutput(text);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [text, delay, duration]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{output}</span>
    </span>
  );
};

export default ScrambleText;
