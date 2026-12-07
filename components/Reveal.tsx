"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Line reveal. Pass the headline as an array of lines; each line is masked
// and rises in when the element enters the viewport, as SplitText does on
// the reference. Also used for eyebrows (the ember dot scales in).
export function Lines({
  lines,
  as: Tag = "h2",
  className = "",
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll<HTMLElement>(".line > span");
    const ctx = gsap.context(() => {
      gsap.to(spans, {
        y: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onComplete: () => el.classList.add("is-in"),
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <Tag ref={ref as never} className={`lines ${className}`}>
      {lines.map((l) => (
        <span key={l} className="line">
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => el.classList.add("is-in"),
    });
    return () => st.kill();
  }, []);
  return (
    <p ref={ref} className={`eyebrow ${className}`}>
      {children}
    </p>
  );
}

// Fade and rise for paragraphs and buttons.
export function Fade({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.9, delay, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } },
      );
    });
    return () => ctx.revert();
  }, [delay]);
  return (
    <div ref={ref} className={className} style={{ visibility: "hidden" }}>
      {children}
    </div>
  );
}

// Parallax: moves the element by yPercent across its scroll through the viewport.
export function Parallax({ children, y = -20, className = "" }: { children: ReactNode; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: y,
        ease: "none",
        scrollTrigger: { trigger: el, start: "clamp(top bottom)", end: "clamp(bottom top)", scrub: true },
      });
    });
    return () => ctx.revert();
  }, [y]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
