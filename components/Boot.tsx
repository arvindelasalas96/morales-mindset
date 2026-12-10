"use client";

import { useEffect } from "react";

// Marks the document as JS-capable so CSS reveal states apply. No loader,
// no smooth-scroll library: native scroll on purpose.
export default function Boot() {
  useEffect(() => {
    document.documentElement.classList.remove("no-js");
    document.documentElement.setAttribute("data-intro", "play");
  }, []);
  return null;
}
