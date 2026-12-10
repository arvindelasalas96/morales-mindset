import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { Close } from "@/components/Home";

export const metadata: Metadata = {
  title: "Free routine",
  description: "One full daily routine, exactly as Will does it. Ten minutes. Free.",
};

// The clean landing page for links from a bio or an ad: the hero with the
// quiz, then the form. Nothing else.
export default function FreePage() {
  return (
    <>
      <Hero compact />
      <Close />
    </>
  );
}
