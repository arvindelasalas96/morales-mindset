"use client";

import Link from "next/link";
import { useState } from "react";
import { FOOTER_LINKS, SITE_NAME, SOCIAL, CONTACT_EMAIL } from "@/content/links";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = CONTACT_EMAIL;
  async function copy() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }
  return (
    <footer className="on-dark bg-ink text-bone relative overflow-hidden">
      <div className="grain-local" aria-hidden="true" />
      {/* The spark, a faint diagonal flare like the reference */}
      <svg className="absolute -right-40 -top-24 w-[60rem] opacity-20" viewBox="0 0 600 400" aria-hidden="true">
        <path d="M0 400 L600 60 L590 80 L20 400 Z" fill="#e7e6e2" opacity="0.5" />
        <path d="M520 0 C540 120 560 180 600 260 C560 240 540 220 520 0 Z" fill="#e7e6e2" opacity="0.6" />
      </svg>
      <div className="relative px-6 sm:px-10 pt-20 pb-10 grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="h-md display">Take your body back, together?</p>
          <p className="mt-3 text-bone/70 max-w-sm">Start with the free routine and move with Will every day.</p>
        </div>
        <div>
          <p className="font-medium mb-3">Quick links</p>
          <ul className="space-y-2 text-bone/80">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-bone">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-medium mb-3">Contact</p>
          <p className="text-bone/70 text-sm">Omaha, Nebraska</p>
          <button
            type="button"
            onClick={copy}
            disabled={!email}
            className="btn btn-ghost mt-4 !border-ember disabled:opacity-60"
          >
            {copied ? "Copied!" : email || "Email coming soon"}
          </button>
        </div>
      </div>
      <div className="relative px-6 sm:px-10 pb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <a href="#top" className="h-12 w-12 rounded-full border border-bone/30 grid place-items-center hover:bg-bone/10 mb-6" aria-label="Back to top">
            <span aria-hidden="true">&uarr;</span>
          </a>
          <p className="display text-3xl">{SITE_NAME}</p>
          <p className="text-sm text-bone/60 mt-1">
            {new Date().getFullYear()}, by Will Morales
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-bone/70">
          {SOCIAL.length ? (
            <ul className="flex gap-2">
              {SOCIAL.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="h-10 w-10 rounded-full bg-bone text-ink grid place-items-center display text-xs" rel="noopener">
                    {s.label.slice(0, 2)}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <span>Socials coming</span>
          )}
        </div>
      </div>
      <p className="relative px-6 sm:px-10 pb-6 text-right text-xs text-bone/40">Built by Arvin De las Alas</p>
    </footer>
  );
}
