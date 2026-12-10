"use client";

import { useEffect, useRef } from "react";

// The dissolve. A wall of night tiles (a few ember) over Will's photo.
// Scrolling the pinned stage peels them away in one diagonal sweep whose
// edge is a smooth noise curve, not confetti. Canvas draws only the
// tiles, so without JavaScript the photo underneath simply shows. Under
// reduced motion the canvas is never drawn.
//
// `progress` is a ref the parent updates each frame (0 to 1 through the
// pinned stage, already smoothed); this component only paints.
//
// One wave drives all the idle life: a band of lighter night crosses the
// wall, and as it passes, the ember tiles in its path glow and a few
// tiles on a fixed lattice open for a moment to show the photo. Nothing
// is random per frame, so it reads as one motion, not noise.

const colsFor = (w: number) => (w < 640 ? 14 : 28);
const EMBER = "#F2452F";
const NIGHT = "#041514";

type Tile = { x: number; y: number; t: number; ember: boolean; peek: boolean; x0: number; y0: number; x1: number; y1: number };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const outExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Deterministic hash, so the wall looks the same on every visit.
function hash(x: number, y: number, s = 0) {
  let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
// Smooth value noise over the tile grid: the organic edge of the sweep.
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = smooth(x - xi), fy = smooth(y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}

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
    let rows = 0;
    let raf = 0;
    let visible = true;

    function seed() {
      tiles = [];
      const cell = cv!.width / COLS;
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < COLS; x++) {
          const sweep = (x / COLS) * 0.6 + (y / rows) * 0.2;
          const edge = noise(x / 4, y / 4) * 0.3;
          // ember on a sparse lattice, never two touching
          const ember = (x * 7 + y * 11) % 23 === 0 && hash(x, y, 1) < 0.7;
          const peek = !ember && (x * 5 + y * 3) % 17 === 0;
          tiles.push({
            x, y, t: sweep + edge, ember, peek,
            x0: Math.round(x * cell), y0: Math.round(y * cell),
            x1: Math.round((x + 1) * cell), y1: Math.round((y + 1) * cell),
          });
        }
    }

    function size() {
      const r = cv!.parentElement!.getBoundingClientRect();
      COLS = colsFor(r.width);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv!.width = Math.round(r.width * dpr);
      cv!.height = Math.round(r.height * dpr);
      rows = Math.ceil(cv!.height / (cv!.width / COLS));
      seed();
    }

    function draw(p: number, now: number) {
      const W = cv!.width, H = cv!.height;
      ctx!.clearRect(0, 0, W, H);
      const reveal = clamp(p / 0.7, 0, 1);
      const idle = 1 - clamp(p / 0.25, 0, 1);
      // the wave: one diagonal band, 5.5 seconds per crossing
      const span = COLS + rows;
      const wave = ((now / 5500) % 1) * (span + 8) - 4;
      for (const t of tiles) {
        const local = clamp((reveal - t.t) / 0.1, 0, 1);
        if (local >= 1) continue;
        let k = 1 - outExpo(local);
        const d = t.x + t.y - wave;
        const inWave = d > -4 && d < 4 ? 1 - Math.abs(d) / 4 : 0; // 0..1, peak at the band centre
        const lift = smooth(inWave) * idle;
        if (t.peek && lift > 0) k *= 1 - lift * 0.9;
        const w = (t.x1 - t.x0) * k, h = (t.y1 - t.y0) * k;
        const ox = ((t.x1 - t.x0) - w) / 2, oy = ((t.y1 - t.y0) - h) / 2;
        if (t.ember) {
          ctx!.globalAlpha = 1;
          ctx!.fillStyle = NIGHT;
          ctx!.fillRect(t.x0 + ox, t.y0 + oy, w, h);
          ctx!.globalAlpha = 0.55 + 0.45 * lift + 0.45 * (1 - idle);
          ctx!.fillStyle = EMBER;
        } else {
          ctx!.globalAlpha = 1;
          const l = lift * 0.6;
          ctx!.fillStyle = l > 0.01 ? `rgb(${Math.round(4 + 16 * l)} ${Math.round(21 + 24 * l)} ${Math.round(20 + 22 * l)})` : NIGHT;
        }
        ctx!.fillRect(t.x0 + ox, t.y0 + oy, w, h);
      }
      ctx!.globalAlpha = 1;
    }

    let last = -1;
    function loop() {
      const p = progress.current;
      if (visible && (p < 0.72 || Math.abs(p - last) > 0.0005)) {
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
