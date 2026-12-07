"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// Loading screen: the wordmark rises from the bottom edge, holds, then the
// whole screen wipes up. Plays once per full load. Any key or click skips it.
export default function Loader({ word }: { word: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mark = el.querySelector(".wordmark") as HTMLElement;
    const finish = () => {
      el.style.display = "none";
      document.documentElement.removeAttribute("data-loading");
      document.documentElement.setAttribute("data-intro", "play");
    };
    if (reduced) {
      finish();
      return;
    }
    document.documentElement.setAttribute("data-loading", "");
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(mark, { yPercent: 100 }, { yPercent: 18, duration: 1.0, ease: "power4.out" })
      .to(mark, { yPercent: 18, duration: 0.35 })
      .to(el, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.05");
    const skip = () => tl.progress(1);
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      tl.kill();
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);
  return (
    <div ref={ref} className="loader" aria-hidden="true">
      <div className="wordmark text-bone px-[var(--frame)]">{word}</div>
    </div>
  );
}
