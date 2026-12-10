"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Quiz from "@/components/Quiz";
import Photo from "@/components/Photo";
import Arrow from "@/components/Arrow";
import { HERO, TAGS } from "@/content/story";
import { MEDIA } from "@/content/media";

// Split hero on one dark card: the insight, the tag pills (what people want
// gone), one claim, one button, the quiz. Photo at its own size, never
// upscaled. Lines rise once on load.
export default function Hero({ compact = false }: { compact?: boolean }) {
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
    <section ref={ref} className="p-[var(--frame)] pb-0">
      <div className="on-dark card bg-night text-bone relative isolate overflow-hidden">
        <div className="grain-local" aria-hidden="true" />
        <div className="relative px-6 sm:px-10 pt-28 sm:pt-32 pb-10 sm:pb-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="max-w-2xl">
            <ul className="hero-rest flex flex-wrap gap-2 mb-5" aria-label="What people come here to get rid of">
              {TAGS.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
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
            {compact ? null : (
              <div className="hero-rest mt-7">
                <Link href={HERO.primary.href} className="btn btn-bone">
                  {HERO.primary.label}
                  <Arrow />
                </Link>
              </div>
            )}
          </div>
          <div className="hero-rest lg:justify-self-end w-full max-w-[420px]">
            <div className="card bg-night/60 aspect-square relative">
              <Photo media={MEDIA.windmill} priority />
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
