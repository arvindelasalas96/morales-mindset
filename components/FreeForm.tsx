"use client";

import { useState } from "react";
import { FREE } from "@/content/membership";

type State = "idle" | "sending" | "done" | "error";

// Netlify Forms. The static definition lives in public/__forms.html.
// Field names (name, email) must match it.
export default function FreeForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("form-name", "free-routine");
    setState("sending");
    const isLocal =
      typeof window !== "undefined" &&
      /localhost|127\.0\.0\.1/.test(window.location.hostname);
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

  return (
    <form
      onSubmit={onSubmit}
      name="free-routine"
      method="POST"
      data-netlify="true"
      className={compact ? "grid gap-3 sm:grid-cols-[1fr_1fr_auto]" : "grid gap-4 max-w-md"}
    >
      <input type="hidden" name="form-name" value="free-routine" />
      <p className="hidden">
        <label>
          Leave this empty <input name="bot-field" />
        </label>
      </p>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium">First name</span>
        <input name="name" required autoComplete="given-name" />
      </label>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium">Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className={`btn btn-amber ${compact ? "self-end" : "justify-self-start"}`}
      >
        {state === "sending" ? "Sending" : FREE.button}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm sm:col-span-3">
          That didn&apos;t go through. Try again, or email Will directly.
        </p>
      )}
    </form>
  );
}
