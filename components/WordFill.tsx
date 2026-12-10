"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Each word fills from faint to full, first to last, driven by scroll.
// Scrolling back up reverses it. Screen readers get one plain sentence.
export default function WordFill({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = el.querySelectorAll<HTMLElement>("span");
    if (reduced) {
      el.classList.add("is-done");
      return;
    }
    const ctx = gsap.context(() => {
      gsap.to(words, {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "center 40%", scrub: true },
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={`wordfill ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true">
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
