"use client";

import { useState } from "react";

// Lite YouTube embed: a poster with PLAY until clicked, then the iframe
// (youtube-nocookie). Poster can be one of our photos or YouTube's own.
export default function YouTube({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <>
      {children}
      <button
        type="button"
        onClick={() => setOn(true)}
        aria-label={`Play: ${title}`}
        className="absolute inset-0 grid place-items-center group"
      >
        <span className="display text-3xl sm:text-4xl flex items-center gap-3 text-bone drop-shadow">
          <span aria-hidden="true" className="inline-block border-y-[10px] border-y-transparent border-l-[16px] border-l-bone transition-transform group-hover:scale-110" />
          Play
        </span>
      </button>
    </>
  );
}
