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
    <footer className="px-6 sm:px-10 pt-16 pb-28 sm:pb-12 text-night">
      <div className="border-t border-night/12 pt-10 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="display text-2xl font-extrabold">{SITE_NAME}</p>
          <p className="mt-2 text-night/65 max-w-sm">Ten minutes a day. Every joint. Omaha, Nebraska.</p>
        </div>
        <div>
          <p className="font-medium mb-3">Pages</p>
          <ul className="space-y-2 text-night/75">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-night">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-medium mb-3">Will</p>
          <button type="button" onClick={copy} disabled={!email} className="text-night/75 hover:text-night disabled:opacity-60 text-left">
            {copied ? "Copied" : email || "Email coming soon"}
          </button>
          <p className="mt-3 text-night/75">
            {SOCIAL.length ? (
              SOCIAL.map((s, i) => (
                <span key={s.href}>
                  <a href={s.href} className="hover:text-night" rel="noopener">
                    {s.label}
                  </a>
                  {i < SOCIAL.length - 1 ? ", " : ""}
                </span>
              ))
            ) : (
              <span className="text-night/50">Instagram, TikTok and YouTube links coming</span>
            )}
          </p>
        </div>
      </div>
      <p className="mt-10 text-xs text-night/50">
        {new Date().getFullYear()}, Will Morales. Built by Arvin De las Alas.
      </p>
    </footer>
  );
}
