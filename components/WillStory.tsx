"use client";

import { useState } from "react";
import { Lines, Eyebrow, Parallax } from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import { STORY_LONG } from "@/content/story";
import Photo from "@/components/Photo";
import { MEDIA } from "@/content/media";

// The red "name" section: a photo card over the giant name, a short teaser
// right, and Read more that opens the full story in place, as the reference does.
export default function WillStory() {
  const [open, setOpen] = useState(false);
  const teaser = STORY_LONG[2];
  return (
    <section className="on-dark bg-ember text-night relative overflow-hidden px-6 sm:px-10 py-24 sm:py-32">
      <div className="grain-local" aria-hidden="true" />
      <Parallax y={-5} className="absolute left-0 right-0 bottom-[-0.1em]">
        <p className="wordmark text-night/80" aria-hidden="true">
          Will
        </p>
      </Parallax>
      <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
        <Parallax y={-10}>
          <div className="card bg-night aspect-[4/5] max-w-md relative">
            <Photo media={MEDIA.ironman} />
          </div>
        </Parallax>
        <div className="lg:pt-10">
          <Eyebrow>Omaha, Nebraska</Eyebrow>
          <Lines as="h2" className="h-md mt-3 text-bone" lines={["Everything was stripped away.", "This is what I did next."]} />
          {!open ? (
            <>
              <p className="mt-5 text-night/90">{teaser}</p>
              <button type="button" onClick={() => setOpen(true)} className="btn btn-night mt-6">
                Read more
                <Arrow />
              </button>
            </>
          ) : (
            <div className="mt-5 space-y-4 text-night/90 max-h-[60vh] overflow-y-auto pr-3">
              {STORY_LONG.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <button type="button" onClick={() => setOpen(false)} className="btn btn-night mt-2">
                Back
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
