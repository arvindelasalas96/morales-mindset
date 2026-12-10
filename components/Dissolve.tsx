"use client";

import { useEffect, useRef } from "react";

// The dissolve. A wall of night tiles (a few ember) over Will's photo.
// Scrolling the pinned stage peels them away in a diagonal sweep with
// noise until he is fully there. Canvas draws only the tiles, so without
// JavaScript the photo underneath simply shows. Under reduced motion the
// canvas is never drawn.
//
// `progress` is a ref the parent updates each frame (0 to 1 through the
// pinned stage); this component only paints.

// Fewer columns on phones so the tiles stay chunky, not confetti.
const colsFor = (w: number) => (w < 640 ? 14 : 28);
const EMBER = "#F2452F";
const NIGHT = "#041514";

type Tile = { x: number; y: number; t: number; ember: boolean; peek: number; phase: number };

const outExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function Dissolve({ progress }: { progress: React.MutableRefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let tiles: Tile[] = [];
    let COLS = 28;
    let cell = 0;
    let rows = 0;
    let last = -1;
    let raf = 0;

    function seed() {
      tiles = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < COLS; x++) {
          const sweep = (x / COLS) * 0.55 + (y / rows) * 0.25;
          const noise = Math.random() * 0.35;
          tiles.push({ x, y, t: sweep + noise, ember: Math.random() < 0.025, peek: -1, phase: Math.random() * Math.PI * 2 });
        }
    }

    function size() {
      const r = cv!.parentElement!.getBoundingClientRect();
      COLS = colsFor(r.width);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv!.width = Math.round(r.width * dpr);
      cv!.height = Math.round(r.height * dpr);
      cell = cv!.width / COLS;
      rows = Math.ceil(cv!.height / cell);
      seed();
      last = -1;
    }

    // Idle life, so the wall reads as something to open, not a screen that
    // failed to load: a slow wave of lighter night crosses the wall, ember
    // tiles pulse, and now and then a tile lifts for half a second to show
    // the photo underneath, then seals again. All of it fades as the sweep
    // takes over.
    const PEEK_MS = 900;
    function draw(p: number, now: number) {
      const W = cv!.width;
      const H = cv!.height;
      ctx!.clearRect(0, 0, W, H);
      const reveal = clamp(p / 0.7, 0, 1);
      const idle = 1 - clamp(p / 0.25, 0, 1);
      if (idle > 0 && Math.random() < 0.1) {
        const t = tiles[Math.floor(Math.random() * tiles.length)];
        if (t.peek < 0) t.peek = now;
      }
      const wave = ((now / 4200) % 1) * (COLS + rows);
      for (const t of tiles) {
        const local = clamp((reveal - t.t) / 0.12, 0, 1);
        if (local >= 1) continue;
        let k = 1 - outExpo(local);
        if (t.peek >= 0) {
          const u = (now - t.peek) / PEEK_MS;
          if (u >= 1) t.peek = -1;
          else k *= 1 - Math.sin(u * Math.PI) * idle;
        }
        const size = cell * k;
        const off = (cell - size) / 2;
        const bleed = k === 1 ? 0.7 : 0;
        if (t.ember) {
          // night underneath so the pulse never shows the photo through
          ctx!.globalAlpha = 1;
          ctx!.fillStyle = NIGHT;
          ctx!.fillRect(t.x * cell + off, t.y * cell + off, size + bleed, size + bleed);
          ctx!.globalAlpha = 0.6 + 0.4 * (0.5 + 0.5 * Math.sin(now / 900 + t.phase)) * idle + 0.4 * (1 - idle);
          ctx!.fillStyle = EMBER;
        } else {
          const d = Math.abs(t.x + t.y - wave);
          const lift = d < 3.5 ? (1 - d / 3.5) * 0.7 * idle : 0;
          ctx!.globalAlpha = 1;
          ctx!.fillStyle = lift > 0 ? `rgb(${4 + 14 * lift} ${21 + 22 * lift} ${20 + 20 * lift})` : NIGHT;
        }
        ctx!.fillRect(t.x * cell + off, t.y * cell + off, size + bleed, size + bleed);
      }
      ctx!.globalAlpha = 1;
    }

    let visible = true;
    function loop() {
      const p = progress.current;
      // Draw every frame while the wall is up and on screen (idle motion);
      // once the sweep is past, only when progress changes.
      if (visible && (p < 0.72 || p !== last)) {
        draw(p, performance.now());
        last = p;
      }
      raf = requestAnimationFrame(loop);
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && document.visibilityState === "visible";
    });
    io.observe(cv);
    const onVis = () => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVis);

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv.parentElement!);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden="true" className="dissolve absolute inset-0 h-full w-full" />;
}
