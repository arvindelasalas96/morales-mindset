"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV, NAV_CTA, SITE_NAME } from "@/content/links";
import Arrow from "@/components/Arrow";

// The nav sits inside the hero's inset frame on the home page (light text
// over the video) and on a bone bar elsewhere. `dark` picks the variant.
export default function Nav({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const tone = overlay ? "text-bone" : "text-night";
  return (
    <header className={`${overlay ? "absolute inset-x-0 top-0 z-30" : "relative z-30 bg-bone"} ${tone}`}>
      <nav aria-label="Main" className="px-6 sm:px-10 h-20 sm:h-24 flex items-center justify-between gap-4">
        <Link href="/" className="display text-xl sm:text-2xl tracking-tight font-extrabold">
          {SITE_NAME}
        </Link>
        <ul className="hidden md:flex items-center gap-7 text-[1.05rem] absolute left-1/2 -translate-x-1/2">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:opacity-70 transition-opacity">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Link href={NAV_CTA.href} className={`btn ${overlay ? "btn-ghost" : "btn-night"}`}>
              {NAV_CTA.label}
              <Arrow />
            </Link>
          </span>
          <span className="md:hidden">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className={`btn !px-4 ${overlay ? "btn-ghost" : "btn-ghost-dark"}`}
            >
              {open ? "Close" : "Menu"}
            </button>
          </span>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="md:hidden absolute inset-x-4 top-20 z-40 card bg-night text-bone p-6">
          <ul className="grid gap-4 display text-2xl">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={NAV_CTA.href} className="btn btn-bone mt-6" onClick={() => setOpen(false)}>
            {NAV_CTA.label}
            <Arrow />
          </Link>
        </div>
      )}
    </header>
  );
}
