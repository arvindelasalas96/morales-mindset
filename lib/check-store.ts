"use client";

import { useSyncExternalStore } from "react";
import type { Check } from "@/content/check";

// The visitor's self-check results, shared between the hero and the form
// so they ride along with the email as `answers` (the signals Will reads
// before he replies). In memory, mirrored to sessionStorage so /free still
// has them. Nothing is sent anywhere until the visitor submits the form.

export type Answer = "could" | "couldnt";
export type Results = Partial<Record<Check["key"], Answer>>;

const KEY = "mm-check";
let results: Results = {};
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) results = JSON.parse(raw) as Results;
  } catch {
    results = {};
  }
}

function emit() {
  for (const l of listeners) l();
}

export function setAnswer(key: Check["key"], value: Answer) {
  load();
  results = { ...results, [key]: value };
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(results));
  } catch {
    /* private mode, fine */
  }
  emit();
}

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
}

const empty: Results = {};

export function useResults(): Results {
  return useSyncExternalStore(
    subscribe,
    () => results,
    () => empty,
  );
}

// One string for the form field, readable by a human in the Netlify
// dashboard or in Resend: "neck: couldn't | toe: could | breath: couldn't".
export function resultsToAnswers(r: Results): string {
  const order: Check["key"][] = ["neck", "toe", "breath"];
  return order
    .filter((k) => r[k])
    .map((k) => `${k}: ${r[k] === "could" ? "could" : "couldn't"}`)
    .join(" | ");
}
