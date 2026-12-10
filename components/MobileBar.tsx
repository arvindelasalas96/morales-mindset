"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Arrow from "@/components/Arrow";

// One button that stays under the thumb on phones once the hero is past.
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className="mobilebar sm:hidden">
      <Link href="/free" className="btn btn-night w-full justify-center shadow-lg">
        Send me the free routine
        <Arrow />
      </Link>
    </div>
  );
}
