import { useEffect, useRef } from "react";

/**
 * A quiet distributed-systems backdrop: drifting nodes, edges between nearby
 * nodes, and message "packets" that hop node to node. Each arrival sends a
 * short ring pulse and is sometimes forwarded on, like gossip. The cursor acts
 * as one more node. Colours come from the theme's --brand / --ink variables.
 *
 * Pauses off-screen and in background tabs; draws one still frame when the
 * visitor prefers reduced motion.
 */

type Node = { x: number; y: number; vx: number; vy: number; pulse: number };
type Packet = { from: number; to: number; t: number; speed: number; hops: number };

const LINK_DISTANCE = 170;
const MAX_PACKETS = 14;

const readRgb = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).join(",");

const NetworkBackground = ({ className = "" }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    let brand = readRgb("--brand");
    let ink = readRgb("--ink");
    const pointer = { x: -9999, y: -9999, active: false };
    let frame = 0;
    let running = false;
    let visible = true;
    let lastSpawn = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scales with area, capped so large screens stay calm.
      const count = Math.max(14, Math.min(46, Math.round((width * height) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        pulse: 0,
      }));
      packets = [];
    };

    const neighbours = (i: number) => {
      const out: number[] = [];
      const a = nodes[i];
      for (let j = 0; j < nodes.length; j++) {
        if (j === i) continue;
        const b = nodes[j];
        if (Math.hypot(a.x - b.x, a.y - b.y) < LINK_DISTANCE) out.push(j);
      }
      return out;
    };

    const send = (from: number, hops: number, exclude = -1) => {
      if (packets.length >= MAX_PACKETS) return;
      const options = neighbours(from).filter((n) => n !== exclude);
      if (!options.length) return;
      const to = options[Math.floor(Math.random() * options.length)];
      packets.push({ from, to, t: 0, speed: 0.012 + Math.random() * 0.01, hops });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Edges between nearby nodes, fading with distance.
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${ink},${0.18 * (1 - d / LINK_DISTANCE)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // The cursor joins the graph as one more node.
        if (pointer.active) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (d < LINK_DISTANCE * 1.3) {
            ctx.strokeStyle = `rgba(${brand},${0.35 * (1 - d / (LINK_DISTANCE * 1.3))})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Nodes, with a fading ring after a packet lands.
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${ink},0.4)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        if (n.pulse > 0) {
          ctx.strokeStyle = `rgba(${brand},${n.pulse * 0.6})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2 + (1 - n.pulse) * 14, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(${brand},${0.4 + n.pulse * 0.6})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Packets in flight, each with a short trail.
      for (const p of packets) {
        const a = nodes[p.from];
        const b = nodes[p.to];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const tail = Math.max(0, p.t - 0.18);
        const grad = ctx.createLinearGradient(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail, x, y);
        grad.addColorStop(0, `rgba(${brand},0)`);
        grad.addColorStop(1, `rgba(${brand},0.75)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.fillStyle = `rgba(${brand},0.95)`;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

    };

    const step = (now: number) => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.pulse = Math.max(0, n.pulse - 0.02);
      }

      const arrived: Packet[] = [];
      packets = packets.filter((p) => {
        p.t += p.speed;
        if (p.t >= 1) {
          arrived.push(p);
          return false;
        }
        return true;
      });
      for (const p of arrived) {
        nodes[p.to].pulse = 1;
        // Forward on, gossip-style, for a few hops.
        if (p.hops > 0 && Math.random() < 0.75) send(p.to, p.hops - 1, p.from);
      }

      if (now - lastSpawn > 700) {
        lastSpawn = now;
        send(Math.floor(Math.random() * nodes.length), 3 + Math.floor(Math.random() * 3));
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      step(now);
      draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reducedMotion || !visible || document.hidden) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    resize();
    draw();
    start();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersection.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    // Re-read colours when the theme toggles.
    const themeObserver = new MutationObserver(() => {
      brand = readRgb("--brand");
      ink = readRgb("--ink");
      if (!running) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };
    const onLeave = () => (pointer.active = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
};

export default NetworkBackground;
