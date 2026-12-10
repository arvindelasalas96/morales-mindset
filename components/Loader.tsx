"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

// The loading screen. Plays on every full page load and on every page
// change (link clicks, back and forward). Bone screen, a faint tile grid
// like the hero's wall, an ember dot, one line typing in Will's words,
// the destination route small in the corner, then a wipe up into the
// page. About 1.1 s on a full load, 0.7 s on a page change. Under reduced
// motion nothing shows and navigation is instant.
//
// In-page links (#free-form, #routine, /#insight when already home) do
// not trigger it. External links and new tabs do not either.

const LINES = ["Ten minutes. Every joint.", "Every joint, every day.", "Same 24 hours as everyone else."];
const FULL_MS = 1100;
const NAV_MS = 700;
const COVER_MS = 240;

type Mode = "hidden" | "cover" | "shown" | "wipe";

export default function Loader() {
  const router = useRouter();
  const pathname = usePathname();
  const [mode, setMode] = useState<Mode>("hidden");
  const [dest, setDest] = useState("/");
  const [line, setLine] = useState(0);
  const pending = useRef<string | null>(null);
  const timer = useRef<number>(0);
  const reduced = useRef(false);

  function finish(after: number) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setMode("wipe");
      timer.current = window.setTimeout(() => setMode("hidden"), 520);
    }, after);
  }

  // Full load: show at once, then wipe.
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) return;
    setDest(window.location.pathname);
    setLine(0);
    setMode("shown");
    finish(FULL_MS);
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Page changes: intercept same-site link clicks, cover, then push.
  useEffect(() => {
    if (reduced.current) return;
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const samePage = url.pathname === window.location.pathname;
      if (samePage) return; // in-page anchors and the current page: no loader
      e.preventDefault();
      e.stopPropagation();
      pending.current = url.pathname + url.search + url.hash;
      setDest(url.pathname);
      setLine((l) => (l + 1) % LINES.length);
      setMode("cover");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setMode("shown");
        router.push(pending.current!);
      }, COVER_MS);
    }
    function onPop() {
      setDest(window.location.pathname);
      setLine((l) => (l + 1) % LINES.length);
      setMode("shown");
      finish(NAV_MS);
    }
    // capture phase, so this runs before next/link's own handler
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // The route changed: hold the screen a beat, then wipe.
  useEffect(() => {
    if (!pending.current) return;
    const hash = pending.current.split("#")[1];
    pending.current = null;
    if (!hash) window.scrollTo(0, 0);
    finish(NAV_MS - COVER_MS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (mode === "hidden") return null;
  return (
    <div className="loader" data-mode={mode} aria-hidden="true">
      <div className="loader-grid" />
      <div className="loader-center">
        <p className="loader-brand">Morales Mindset</p>
        <p className="loader-line" key={line}>
          <span className="loader-dot" />
          <span className="loader-type">
            {LINES[line]}
            <span className="loader-cursor">_</span>
          </span>
        </p>
      </div>
      <p className="loader-dest">{dest}</p>
      <p className="loader-corner">Omaha, Nebraska</p>
    </div>
  );
}
