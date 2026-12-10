"use client";

import { useState } from "react";
import { QUIZ, QUIZ_STEPS } from "@/content/quiz";
import FreeForm from "@/components/FreeForm";
import Arrow from "@/components/Arrow";

// Three steps with a progress bar, then the free routine form. Answers ride
// along as hidden fields so Will sees them with the email.
export default function Quiz({ className = "" }: { className?: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [choice, setChoice] = useState("");
  const total = QUIZ_STEPS.length;
  const done = step >= total;
  const pct = Math.min(100, Math.round(((done ? total : step) / total) * 100));

  function next() {
    if (!choice) return;
    setAnswers((a) => [...a.slice(0, step), choice]);
    setChoice("");
    setStep((s) => s + 1);
  }
  function back() {
    setStep((s) => Math.max(0, s - 1));
    setChoice(answers[step - 1] || "");
  }

  return (
    <div className={`on-dark card bg-bone/[0.06] border border-bone/15 text-bone p-5 sm:p-6 ${className}`}>
      <div className="flex items-center gap-4">
        <span className="text-ember text-sm font-medium">
          {QUIZ.stepLabel} {Math.min(step + 1, total)}/{total}
        </span>
        <span className="h-[3px] w-36 rounded-full bg-bone/15 overflow-hidden" aria-hidden="true">
          <span className="block h-full bg-ember transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </span>
      </div>

      {!done ? (
        <>
          <p className="display mt-4 text-[1.5rem] leading-[1]">{QUIZ_STEPS[step].question}</p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <select
              aria-label={QUIZ_STEPS[step].question}
              value={choice}
              onChange={(e) => setChoice(e.target.value)}
              className="sm:flex-1 appearance-none"
            >
              <option value="" disabled>
                Make a choice
              </option>
              {QUIZ_STEPS[step].options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <button type="button" onClick={next} disabled={!choice} className="btn btn-bone disabled:opacity-50">
              {QUIZ.next}
              <Arrow />
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-bone/70">
            <span>{QUIZ.footnote}</span>
            {step > 0 && (
              <button type="button" onClick={back} className="underline underline-offset-4 hover:text-bone">
                {QUIZ.back}
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          <p className="display mt-4 text-[1.5rem] leading-[1]">{QUIZ.done.heading}</p>
          <p className="mt-2 text-bone/75 text-sm">{QUIZ.done.body}</p>
          <div className="mt-4">
            <FreeForm compact dark extra={{ answers: answers.join(" | ") }} />
          </div>
        </>
      )}
    </div>
  );
}
