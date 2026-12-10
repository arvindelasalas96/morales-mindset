"use client";

import Link from "next/link";
import YouTube from "@/components/YouTube";
import Arrow from "@/components/Arrow";
import { CHECKS, CHECK, type Check } from "@/content/check";
import { setAnswer, useResults, type Answer } from "@/lib/check-store";

// One check: Will's clip (a seam until he films it), the check in two
// sentences, two buttons. Used in the pinned hero stage (check one) and
// in the row that follows it (checks two and three).
export function CheckCard({ check, index, className = "" }: { check: Check; index: number; className?: string }) {
  const results = useResults();
  const a = results[check.key];
  return (
    <div className={`card bg-bone/[0.06] border border-bone/15 flex flex-col ${className}`}>
      <div className="relative aspect-video bg-night overflow-hidden">
        {check.video ? (
          <YouTube id={check.video} title={`${check.name} check with Will`}>
            <img src={`https://i.ytimg.com/vi/${check.video}/hqdefault.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </YouTube>
        ) : (
          <div className="seam absolute inset-0 grid place-items-end p-4">
            <span className="text-xs text-bone/50">Will&apos;s clip, 30 seconds</span>
          </div>
        )}
        <span className="absolute top-4 left-4 num text-ember text-xl leading-none">{index + 1}</span>
      </div>
      <div className="p-5 flex flex-col gap-3 grow">
        <p className="text-xs text-bone/55">{check.name}</p>
        <p className="text-lg leading-snug">{check.how}</p>
        <p className={`text-sm transition-colors ${a === "couldnt" ? "text-bone" : "text-bone/60"}`}>{check.miss}</p>
        <div className="mt-auto pt-2 flex gap-2" role="group" aria-label={`${check.name}: what happened`}>
          <Choice label={CHECK.could} on={a === "could"} onClick={() => setAnswer(check.key, "could")} />
          <Choice label={CHECK.couldnt} on={a === "couldnt"} onClick={() => setAnswer(check.key, "couldnt")} />
        </div>
      </div>
    </div>
  );
}

// Checks two and three, then the question once all three are answered.
export default function SelfCheck() {
  const results = useResults();
  const answered = CHECKS.filter((c) => results[c.key]).length;
  const done = answered === CHECKS.length;
  const misses = CHECKS.filter((c) => results[c.key] === "couldnt").length;

  return (
    <div>
      <ol className="grid gap-4 md:grid-cols-2 max-w-4xl">
        {CHECKS.slice(1).map((c, i) => (
          <li key={c.key}>
            <CheckCard check={c} index={i + 1} className="h-full" />
          </li>
        ))}
      </ol>
      <div className="mt-8 min-h-[5.5rem]" aria-live="polite">
        {done ? (
          <div className="max-w-2xl">
            <p className="display text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.05]">
              {CHECK.question} <span className="text-bone/60">{misses > 0 ? CHECK.reveal : CHECK.allClear}</span>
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
    <button type="button" aria-pressed={on} onClick={onClick} className={`choice ${on ? "is-on" : ""}`}>
      {label}
    </button>
  );
}

export type { Answer };
