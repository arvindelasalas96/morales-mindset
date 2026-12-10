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

type Tile = { x: number; y: number; t: number; ember: boolean };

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
          tiles.push({ x, y, t: sweep + noise, ember: Math.random() < 0.025 });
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

    function draw(p: number) {
      const W = cv!.width;
      const H = cv!.height;
      ctx!.clearRect(0, 0, W, H);
      const reveal = clamp(p / 0.7, 0, 1);
      for (const t of tiles) {
        const local = clamp((reveal - t.t) / 0.12, 0, 1);
        if (local >= 1) continue;
        const k = 1 - outExpo(local);
        const size = cell * k;
        const off = (cell - size) / 2;
        const bleed = k === 1 ? 0.7 : 0;
        ctx!.fillStyle = t.ember ? EMBER : NIGHT;
        ctx!.fillRect(t.x * cell + off, t.y * cell + off, size + bleed, size + bleed);
      }
    }

    function loop() {
      const p = progress.current;
      if (p !== last) {
        draw(p);
        last = p;
      }
      raf = requestAnimationFrame(loop);
    }

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv.parentElement!);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [progress]);

  return <canvas ref={ref} aria-hidden="true" className="dissolve absolute inset-0 h-full w-full" />;
}
