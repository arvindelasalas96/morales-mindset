"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Arrow from "@/components/Arrow";

// One button under the thumb on phones once the self-check is past.
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // Only once the hero (the self-check) is fully past, never over the test.
    const onScroll = () => {
      const hero = document.getElementById("hero");
      const past = hero ? hero.offsetTop + hero.offsetHeight - window.innerHeight * 0.5 : window.innerHeight * 0.8;
      setShow(window.scrollY > past);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className="mobilebar sm:hidden">
      <Link href="#routine" className="btn btn-night w-full justify-center shadow-lg">
        Do the free routine
        <Arrow />
      </Link>
    </div>
  );
}
