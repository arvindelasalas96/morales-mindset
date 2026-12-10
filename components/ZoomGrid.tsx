"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Photo from "@/components/Photo";
import { MEDIA, GRID_PHOTOS } from "@/content/media";

gsap.registerPlugin(ScrollTrigger);

// The reference's signature move: one card fills the stage, then as you
// scroll it shrinks into the middle of a photo grid that fades in around it.
// Pinned, scrubbed. 3 columns on phones (9 tiles), 5 from sm (15 tiles).
// Tiles are labeled seams until Will's photos arrive.
const PHOTOS = 14;

export default function ZoomGrid({ statement, caption }: { statement: string[]; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".zoom-card");
    const tiles = el.querySelectorAll<HTMLElement>(".zoom-tile");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(card, { scale: 1 });
      gsap.set(tiles, { autoAlpha: 1 });
      return;
    }
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1px)", () => {
      const scaleFrom = () => {
        const stage = el.getBoundingClientRect();
        const cell = (card as HTMLElement).getBoundingClientRect();
        return Math.max(stage.width / cell.width, stage.height / cell.height) * 1.02;
      };
      gsap.set(card, { scale: scaleFrom });
      gsap.set(tiles, { autoAlpha: 0, y: 40 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "center center",
          end: "+=140%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to(card, { scale: 1, ease: "power2.inOut", duration: 1 }, 0).to(
        tiles,
        { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.6, stagger: { each: 0.03, from: "center" } },
        0.35,
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="relative h-[min(100svh,56rem)] px-[var(--frame)] grid place-items-center overflow-hidden">
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4 w-full max-w-6xl">
        <div
          className="zoom-card on-dark card bg-night text-bone aspect-[4/5] grid place-items-center origin-center relative [order:var(--om)] sm:[order:var(--o)] [container-type:inline-size]"
          style={{ ["--om" as string]: 4, ["--o" as string]: 7 }}
        >
          <Photo media={MEDIA.handstand} sizes="100vw" className="opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/30 to-night/40" aria-hidden="true" />
          <div className="grain-local" aria-hidden="true" />
          <p className="relative display text-center leading-[0.95] px-[7cqw] text-[13cqw]">
            {statement.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
          <p className="absolute bottom-[4cqw] inset-x-2 text-[3.5cqw] text-bone/50 text-center">{caption}</p>
        </div>
        {Array.from({ length: PHOTOS }).map((_, k) => {
          const photo = GRID_PHOTOS[k];
          const mobileOrder = k < 4 ? k : k + 1;
          const smOrder = k < 7 ? k : k + 1;
          return (
            <div
              key={k}
              className={`zoom-tile card-sm bg-night/10 aspect-[4/5] overflow-hidden relative [order:var(--om)] sm:[order:var(--o)] ${k >= 8 ? "max-sm:hidden!" : ""}`}
              style={{ ["--om" as string]: mobileOrder, ["--o" as string]: smOrder }}
            >
              <Photo media={photo} sizes="(min-width: 640px) 20vw, 33vw" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
