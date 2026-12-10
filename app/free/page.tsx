import type { Metadata } from "next";
import { Routine, Close } from "@/components/Home";

export const metadata: Metadata = {
  title: "Free routine",
  description: "One full daily routine, exactly as Will does it. Ten minutes. Free.",
};

// The landing page for links from a bio or an ad: the routine, then the
// form. Nothing else.
export default function FreePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <Routine />
      <Close />
    </div>
  );
}
