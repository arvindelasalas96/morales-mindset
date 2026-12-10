"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Nav from "@/components/Nav";
import Quiz from "@/components/Quiz";
import Photo from "@/components/Photo";
import Arrow from "@/components/Arrow";
import { HERO } from "@/content/story";
import { MEDIA } from "@/content/media";

// Split hero: the insight and the claim on the left, one sharp photo on the
// right in a card that never grows past the photo's own pixels. Entrance
// plays once the loader ends.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = el.querySelectorAll<HTMLElement>(".hero-line > span");
    const rest = el.querySelectorAll<HTMLElement>(".hero-rest");
    if (reduced) {
      gsap.set([lines, rest], { clearProps: "all" });
      return;
    }
    gsap.set(rest, { autoAlpha: 0, y: 18 });
    const play = () => {
      gsap
        .timeline()
        .to(lines, { y: 0, duration: 1, ease: "power4.out", stagger: 0.1 }, 0.1)
        .to(rest, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 }, 0.5);
    };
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
      <div className="on-dark card bg-night text-bone relative isolate overflow-hidden">
        <div className="grain-local" aria-hidden="true" />
        <Nav overlay />
        <div className="relative px-6 sm:px-10 pt-24 sm:pt-28 lg:pt-12 pb-10 sm:pb-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="max-w-2xl">
            <h1 className="h-xl lines">
              <span className="line hero-line">
                <span>{HERO.insight}</span>
              </span>
              <span className="line hero-line">
                <span className="text-bone/55">{HERO.insight2}</span>
              </span>
            </h1>
            <p className="hero-rest mt-6 text-lg sm:text-xl text-bone/90 max-w-xl">{HERO.claim}</p>
            <p className="hero-rest mt-3 text-sm text-bone/60 max-w-md">{HERO.proof}</p>
            <div className="hero-rest mt-7 flex flex-wrap gap-3">
              <Link href={HERO.primary.href} className="btn btn-bone">
                {HERO.primary.label}
                <Arrow />
              </Link>
              <Link href={HERO.secondary.href} className="btn btn-ghost">
                {HERO.secondary.label}
              </Link>
            </div>
          </div>
          <div className="hero-rest lg:justify-self-end w-full max-w-[440px]">
            <div className="card bg-night/60 aspect-square relative">
              <Photo media={MEDIA.windmill} priority sizes="(min-width: 1024px) 440px, 100vw" />
            </div>
            <p className="mt-3 text-xs text-bone/50">{HERO.chip}. Will Morales, barefoot, the way he trains.</p>
          </div>
        </div>
        <div className="hero-rest relative px-6 sm:px-10 pb-8 sm:pb-10">
          <Quiz className="max-w-xl" />
        </div>
      </div>
    </section>
  );
}
