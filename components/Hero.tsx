"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import SelfCheck from "@/components/SelfCheck";
import { Eyebrow } from "@/components/Reveal";
import { HERO } from "@/content/story";
import { CHECK } from "@/content/check";

// The hero is a test, not a headline. One dark card: the ask to check
// three joints, then the three checks. No pills, no quiz, no photo
// competing with the test. Lines rise once on load.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = el.querySelectorAll<HTMLElement>(".hero-line > span");
    const rest = el.querySelectorAll<HTMLElement>(".hero-rest");
    if (reduced) return;
    gsap.set(rest, { autoAlpha: 0, y: 14 });
    gsap
      .timeline()
      .to(lines, { y: 0, duration: 0.9, ease: "power4.out", stagger: 0.09 }, 0.05)
      .to(rest, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }, 0.4);
  }, []);

  return (
    <section id="hero" ref={ref} className="p-[var(--frame)] pb-0">
      <div className="on-dark card bg-night text-bone relative isolate overflow-hidden">
        <div className="grain-local" aria-hidden="true" />
        <div className="relative px-6 sm:px-10 pt-28 sm:pt-32 pb-10 sm:pb-14">
          <div className="max-w-3xl">
            <Eyebrow className="hero-rest text-bone">{CHECK.eyebrow}</Eyebrow>
            <h1 className="h-xl lines mt-4">
              {CHECK.heading.map((l, i) => (
                <span key={l} className="line hero-line">
                  <span className={i === 1 ? "text-bone/55" : ""}>{l}</span>
                </span>
              ))}
            </h1>
            <p className="hero-rest mt-5 text-sm text-bone/60 max-w-md">{HERO.proof}</p>
          </div>
          <div className="hero-rest mt-10">
            <SelfCheck />
          </div>
        </div>
      </div>
    </section>
  );
}
