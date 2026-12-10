"use client";

import { useState } from "react";
import { FREE } from "@/content/membership";
import { useResults, resultsToAnswers } from "@/lib/check-store";
import Arrow from "@/components/Arrow";

type State = "idle" | "sending" | "done" | "error";

// Netlify Forms. The static definition lives in public/__forms.html.
// Field names (name, email, answers) must match it. `answers` carries the
// self-check results so Will knows which joint to write about.
export default function FreeForm({
  compact = false,
  dark = false,
  extra = {},
}: {
  compact?: boolean;
  dark?: boolean;
  extra?: Record<string, string>;
}) {
  const [state, setState] = useState<State>("idle");
  const answers = resultsToAnswers(useResults());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("form-name", "free-routine");
    setState("sending");
    const isLocal = typeof window !== "undefined" && /localhost|127\.0\.0\.1/.test(window.location.hostname);
    try {
      if (isLocal) {
        console.log("free-routine", Object.fromEntries(data.entries()));
      } else {
        const res = await fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
        });
        if (!res.ok) throw new Error(String(res.status));
      }
      setState("done");
      form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p role="status" className="text-lg font-medium">
        {FREE.afterSubmit}
      </p>
    );
  }

  const field = dark ? "" : "border-night/30 text-night placeholder:text-night/50";

  return (
    <form
      onSubmit={onSubmit}
      name="free-routine"
      method="POST"
      data-netlify="true"
      className={compact ? "grid gap-3 sm:grid-cols-[1fr_1.2fr_auto]" : "grid gap-3 max-w-md"}
    >
      <input type="hidden" name="form-name" value="free-routine" />
      <input type="hidden" name="answers" value={answers} />
      {Object.entries(extra).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <p className="hidden">
        <label>
          Leave this empty <input name="bot-field" />
        </label>
      </p>
      <input name="name" required autoComplete="given-name" placeholder="First name" aria-label="First name" className={field} />
      <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={field} />
      <button type="submit" disabled={state === "sending"} className={`btn ${dark ? "btn-bone" : "btn-night"}`}>
        {state === "sending" ? "Sending" : FREE.button}
        <Arrow />
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm sm:col-span-3">
          That didn&apos;t go through. Try again, or email Will directly.
        </p>
      )}
    </form>
  );
}
