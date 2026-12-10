"use client";

import Link from "next/link";
import YouTube from "@/components/YouTube";
import Arrow from "@/components/Arrow";
import { CHECKS, CHECK } from "@/content/check";
import { setAnswer, useResults, type Answer } from "@/lib/check-store";

// Three checks the visitor runs on their own body. Each card: Will's clip
// (a seam until he films it), the check in two sentences, two buttons.
// When all three are answered the question lands.
export default function SelfCheck() {
  const results = useResults();
  const answered = CHECKS.filter((c) => results[c.key]).length;
  const done = answered === CHECKS.length;
  const misses = CHECKS.filter((c) => results[c.key] === "couldnt").length;

  return (
    <div>
      <p className="text-bone/70 max-w-md">{CHECK.intro}</p>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {CHECKS.map((c, i) => {
          const a = results[c.key];
          return (
            <li key={c.key} className="card bg-bone/[0.06] border border-bone/15 flex flex-col">
              <div className="relative aspect-video bg-night overflow-hidden">
                {c.video ? (
                  <YouTube id={c.video} title={`${c.name} check with Will`}>
                    <img
                      src={`https://i.ytimg.com/vi/${c.video}/hqdefault.jpg`}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </YouTube>
                ) : (
                  <div className="seam absolute inset-0 grid place-items-end p-4">
                    <span className="text-xs text-bone/50">Will&apos;s clip, 30 seconds</span>
                  </div>
                )}
                <span className="absolute top-4 left-4 num text-ember text-xl leading-none">{i + 1}</span>
              </div>
              <div className="p-5 flex flex-col gap-3 grow">
                <p className="text-xs text-bone/55">{c.name}</p>
                <p className="text-lg leading-snug">{c.how}</p>
                <p className={`text-sm transition-colors ${a === "couldnt" ? "text-bone" : "text-bone/60"}`}>{c.miss}</p>
                <div className="mt-auto pt-2 flex gap-2" role="group" aria-label={`${c.name}: what happened`}>
                  <Choice label={CHECK.could} on={a === "could"} onClick={() => setAnswer(c.key, "could")} />
                  <Choice label={CHECK.couldnt} on={a === "couldnt"} onClick={() => setAnswer(c.key, "couldnt")} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 min-h-[5.5rem]" aria-live="polite">
        {done ? (
          <div className="max-w-2xl">
            <p className="display text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.05]">
              {CHECK.question}{" "}
              <span className="text-bone/60">{misses > 0 ? CHECK.reveal : CHECK.allClear}</span>
            </p>
            <Link href="#insight" className="btn btn-bone mt-6">
              {CHECK.next}
              <Arrow />
            </Link>
          </div>
        ) : (
          <p className="text-sm text-bone/45">
            {answered} of {CHECKS.length}
          </p>
        )}
      </div>
    </div>
  );
}

function Choice({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`choice ${on ? "is-on" : ""}`}
    >
      {label}
    </button>
  );
}

export type { Answer };
