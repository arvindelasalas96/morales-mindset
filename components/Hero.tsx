"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Nav from "@/components/Nav";
import Quiz from "@/components/Quiz";
import { HERO } from "@/content/story";
import { KIT_ART } from "@/components/Kit";

// The hero: one inset rounded card filling the viewport, the video behind,
// the nav inside the frame, the headline bottom left, the quiz card under it,
// and the wordmark bleeding off the bottom edge. Entrance plays once the
// loader ends: the headline lines rise, then the quiz card, then the chips.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = el.querySelectorAll<HTMLElement>(".hero-line > span");
    const rest = el.querySelectorAll<HTMLElement>(".hero-rest");
    const mark = el.querySelector<HTMLElement>(".hero-mark");
    if (reduced) {
      gsap.set([lines, rest], { clearProps: "all", opacity: 1, y: 0 });
      return;
    }
    gsap.set(rest, { autoAlpha: 0, y: 20 });
    const play = () => {
      const tl = gsap.timeline();
      tl.to(lines, { y: 0, duration: 1, ease: "power4.out", stagger: 0.1 }, 0.1)
        .fromTo(mark, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.2, ease: "power3.out" }, 0.2)
        .to(rest, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12 }, 0.6);
    };
    // Wait for the loader (it sets data-intro when done), with a 2.5s cap.
    if (document.documentElement.getAttribute("data-intro") === "play" || !document.documentElement.hasAttribute("data-loading")) {
      play();
      return;
    }
    const obs = new MutationObserver(() => {
      if (document.documentElement.getAttribute("data-intro") === "play") {
        obs.disconnect();
        play();
      }
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
    const cap = setTimeout(() => {
      obs.disconnect();
      play();
    }, 2500);
    return () => {
      obs.disconnect();
      clearTimeout(cap);
    };
  }, []);

  return (
    <section ref={ref} className="p-[var(--frame)] pb-0">
      <div className="on-dark card bg-night text-bone min-h-[calc(100svh-var(--frame))] relative isolate">
        {/* Video seam. Will's routine video goes here: muted, looping, no controls. */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_70%_20%,#163431_0%,#041514_60%)]" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night/85 via-night/20 to-night/40" aria-hidden="true" />
        <div className="grain-local" aria-hidden="true" />
        <p className="absolute right-6 bottom-6 sm:right-10 sm:top-28 sm:bottom-auto z-10 text-xs text-bone/45 max-w-[12rem] text-right">
          Hero video slot: Will doing the routine, phone footage, muted loop.
        </p>

        <Nav overlay />

        <div className="relative z-10 px-6 sm:px-10 pt-36 sm:pt-44 pb-28 sm:pb-36 lg:pb-[19rem] flex flex-col justify-end min-h-[calc(100svh-var(--frame))]">
          <h1 className="h-xl lines">
            {HERO.headline.map((l) => (
              <span key={l} className="line hero-line">
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <div className="hero-rest mt-6 max-w-md lg:absolute lg:left-10 lg:bottom-8">
            <Quiz />
          </div>
          <div className="hero-rest hidden lg:flex absolute right-10 bottom-12 items-center gap-4">
            <ul className="flex -space-x-2 text-ember" aria-label="The kit">
              {KIT_ART.map((Art, i) => (
                <li key={i} className="h-11 w-11 rounded-full bg-bone/10 border border-bone/20 grid place-items-center">
                  <Art className="h-6 w-7" />
                </li>
              ))}
            </ul>
            <div className="leading-tight">
              <p className="display text-2xl">$5 kit</p>
              <p className="text-sm text-bone/70">{HERO.chip}</p>
            </div>
          </div>
        </div>

        {/* The wordmark, clipped by the card's bottom edge */}
        <div className="hero-mark absolute left-0 right-0 bottom-0 overflow-hidden h-[0.62em] wordmark text-bone/90 mix-blend-overlay pointer-events-none" aria-hidden="true">
          <span className="block translate-y-[0.1em] px-6 sm:px-10">{HERO.wordmark}</span>
        </div>
      </div>
    </section>
  );
}
