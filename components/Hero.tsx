"use client";

import { useEffect, useRef } from "react";
import Dissolve from "@/components/Dissolve";
import SelfCheck, { CheckCard } from "@/components/SelfCheck";
import Photo from "@/components/Photo";
import { HERO } from "@/content/story";
import { CHECKS, CHECK } from "@/content/check";
import { MEDIA } from "@/content/media";

// The hero is a test, not a headline. A pinned stage: Will's photo under a
// wall of tiles that your scroll peels away (Dissolve). As he appears the
// headline rises, the first check slides in, and his question decodes
// letter by letter. Then the stage unpins into checks two and three.
// Everything is driven by scroll position; nothing runs on its own.
// Without JavaScript or under reduced motion: no pin, no tiles, the photo
// and every line simply there.

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const outExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
const GLYPHS = "abcdefghijklmnopqrstuvwxyz";

function decode(q: string, p: number): string {
  if (p <= 0) return "";
  const n = Math.floor(q.length * p);
  const ahead = 6;
  let out = "";
  for (let i = 0; i < q.length; i++) {
    const c = q[i];
    if (i < n) out += c;
    else if (i < n + ahead && c !== " ") out += `<span class="pending">${GLYPHS[(i * 7 + Math.floor(p * 60)) % 26]}</span>`;
    else out += `<span class="pending">${c === " " ? " " : " "}</span>`;
  }
  return out;
}

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const eye = useRef<HTMLParagraphElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const q = useRef<HTMLParagraphElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.motion = "on";
    let raf = 0;
    let lastQ = "";
    let lastP = -1;
    let smoothed = -1;

    function frame() {
      const r = el!.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const target = total > 0 ? clamp(-r.top / total, 0, 1) : 1;
      // Glide toward the scroll position instead of stepping with each
      // wheel tick. Snaps on the first frame and when close enough.
      if (smoothed < 0) smoothed = target;
      smoothed += (target - smoothed) * 0.14;
      if (Math.abs(target - smoothed) < 0.0004) smoothed = target;
      const p = smoothed;
      if (p !== lastP) {
        lastP = p;
        progress.current = p;
        const copy = clamp((p - 0.6) / 0.15, 0, 1);
        const c = clamp((p - 0.78) / 0.14, 0, 1);
        if (eye.current) eye.current.style.opacity = String(copy);
        if (h1.current) {
          h1.current.style.opacity = String(copy);
          h1.current.style.transform = `translateY(${20 - 20 * ease(copy)}px)`;
        }
        if (card.current) card.current.style.transform = `translateX(${120 - 120 * outExpo(c)}%)`;
        if (photo.current) photo.current.style.transform = `scale(${1.06 - 0.06 * p})`;
        if (hint.current) hint.current.style.opacity = p > 0.05 ? "0" : "1";
        const html = decode(CHECK.question, clamp((p - 0.7) / 0.28, 0, 1));
        if (html !== lastQ && q.current) {
          q.current.innerHTML = html;
          lastQ = html;
        }
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="hero" className="p-[var(--frame)] pb-0">
      <div className="on-dark card hero-shell bg-night text-bone relative">
        <div className="grain-local" aria-hidden="true" />
        <div ref={stage} className="hero-stage">
          <div className="hero-pin">
            <div ref={photo} className="absolute inset-0 will-change-transform">
              <Photo media={MEDIA.windmill} priority className="object-[50%_30%]" />
            </div>
            <Dissolve progress={progress} />
            <div className="hero-scrim" aria-hidden="true" />
            <div ref={card} className="hero-card">
              <CheckCard check={CHECKS[0]} index={0} />
            </div>
            <div className="hero-copy">
              <p ref={eye} className="eyebrow is-in text-bone">
                {CHECK.eyebrow}
              </p>
              <h1 ref={h1} className="h-xl display mt-3">
                {CHECK.heading[0]}
                <br />
                <span className="text-bone/55">{CHECK.heading[1]}</span>
              </h1>
              <p ref={q} className="hero-q" aria-hidden="true" />
              <p className="sr-only">{CHECK.question}</p>
            </div>
            <div ref={hint} className="hero-cue" aria-hidden="true">
              <span className="hero-cue-track">
                <span className="hero-cue-dot" />
              </span>
              <span>Scroll to reveal</span>
            </div>
          </div>
        </div>
        <div className="relative px-6 sm:px-10 pt-10 sm:pt-14 pb-10 sm:pb-14">
          <p className="text-bone/70 max-w-md">{CHECK.intro}</p>
          <p className="mt-2 text-sm text-bone/50 max-w-md">{HERO.proof}</p>
          <div className="mt-8">
            <SelfCheck />
          </div>
        </div>
      </div>
    </section>
  );
}
