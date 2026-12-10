"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, NAV_CTA, SITE_NAME } from "@/content/links";
import Arrow from "@/components/Arrow";

// Floating pill nav. Shrinks past 80px of scroll. One pill on every page.
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 80));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <header className={`pillnav ${scrolled ? "is-scrolled" : ""}`}>
      <nav aria-label="Main" className="flex items-center justify-between gap-4">
        <Link href="/" className="display text-[1.05rem] font-extrabold tracking-tight whitespace-nowrap pr-2">
          {SITE_NAME}
        </Link>
        <ul className="hidden md:flex items-center gap-6 text-[0.95rem]">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:opacity-60 transition-opacity">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <span className="hidden md:inline-flex">
            <Link href={NAV_CTA.href} className="btn btn-night !min-h-10 !py-2 !px-4 text-sm">
              {NAV_CTA.label}
              <Arrow />
            </Link>
          </span>
          <span className="md:hidden inline-flex">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="btn btn-ghost-dark !min-h-10 !py-2 !px-3 text-sm"
            >
              {open ? "Close" : "Menu"}
            </button>
          </span>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="md:hidden mt-3 pb-2 border-t border-night/10 pt-3">
          <ul className="grid gap-2 text-lg">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-1">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={NAV_CTA.href} onClick={() => setOpen(false)} className="block py-1 font-medium">
                {NAV_CTA.label}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
