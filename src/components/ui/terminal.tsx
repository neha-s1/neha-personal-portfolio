import { useEffect, useRef, useState } from "react";
import { useInViewOnce } from "@/hooks/use-in-view-once";
import { RotateCcw } from "lucide-react";

/**
 * A terminal window that plays a scripted session when it scrolls into view:
 * a typed command, streamed output, and a live progress bar. Plays once, has a
 * replay button, and shows the finished session for reduced-motion visitors.
 */

export type TerminalLine =
  | { kind: "command"; text: string }
  | { kind: "output"; text: string; tone?: "muted" | "ok" | "accent"; delay?: number }
  | { kind: "progress"; label: string; total: number; duration: number };

const barWidth = () => (typeof window !== "undefined" && window.innerWidth < 640 ? 10 : 24);

const progressText = (label: string, done: number, total: number) => {
  const width = barWidth();
  const filled = Math.round((done / total) * width);
  return `${label} [${"█".repeat(filled)}${"░".repeat(width - filled)}] ${done.toLocaleString()}/${total.toLocaleString()}`;
};

const finalText = (line: TerminalLine) =>
  line.kind === "progress" ? progressText(line.label, line.total, line.total) : line.text;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const Terminal = ({ title, lines }: { title: string; lines: TerminalLine[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(ref, 0.4);
  // Each rendered row is the text shown so far for that script line.
  const [rows, setRows] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRows(lines.map(finalText));
      setDone(true);
      return;
    }

    let cancelled = false;
    const play = async () => {
      setRows([]);
      setDone(false);
      await sleep(400);
      for (let i = 0; i < lines.length && !cancelled; i++) {
        const line = lines[i];
        if (line.kind === "command") {
          setTyping(true);
          for (let c = 0; c <= line.text.length && !cancelled; c++) {
            setRows((prev) => [...prev.slice(0, i), line.text.slice(0, c)]);
            await sleep(28 + Math.random() * 40);
          }
          setTyping(false);
          await sleep(350);
        } else if (line.kind === "output") {
          await sleep(line.delay ?? 220);
          setRows((prev) => [...prev.slice(0, i), line.text]);
        } else {
          const start = performance.now();
          while (!cancelled) {
            const t = Math.min(1, (performance.now() - start) / line.duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setRows((prev) => [...prev.slice(0, i), progressText(line.label, Math.round(eased * line.total), line.total)]);
            if (t >= 1) break;
            await sleep(40);
          }
        }
      }
      if (!cancelled) setDone(true);
    };
    play();
    return () => {
      cancelled = true;
    };
  }, [inView, run, lines]);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-ink/10 bg-[rgb(10_16_28)] shadow-[0_20px_60px_-20px_rgb(var(--iris)/0.35)]"
    >
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="flex-1 text-center font-mono text-xs text-white/40">{title}</span>
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          disabled={!done}
          aria-label="Replay terminal session"
          className="text-white/30 transition-colors hover:text-white/80 disabled:opacity-0"
        >
          <RotateCcw size={14} />
        </button>
      </div>
      {/* Fixed height so the page never jumps while the session streams. */}
      <div className="h-[340px] sm:h-[300px] overflow-hidden px-3 sm:px-4 py-4 font-mono text-[11px] leading-5 sm:text-[13px] sm:leading-6">
        {lines.map((line, i) => {
          if (rows[i] === undefined) return null;
          const isLast = i === rows.length - 1;
          if (line.kind === "command") {
            return (
              <div key={i} className="whitespace-pre-wrap break-words text-white/90">
                <span className="text-[rgb(144_251_219)]">❯ </span>
                {rows[i]}
                {isLast && (typing || done) && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-white/70" />}
              </div>
            );
          }
          const tone =
            line.kind === "output" && line.tone
              ? { muted: "text-white/45", ok: "text-[rgb(144_251_219)]", accent: "text-[rgb(167_150_255)]" }[line.tone]
              : "text-white/70";
          return (
            <div key={i} className={`whitespace-pre-wrap break-words ${tone}`}>
              {rows[i]}
            </div>
          );
        })}
        {done && (
          <div className="whitespace-pre-wrap break-words text-white/90">
            <span className="text-[rgb(144_251_219)]">❯ </span>
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-white/70" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
