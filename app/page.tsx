import Hero from "@/components/Hero";
import { TrustStrip, Insight, BeforeAfter, TenMinutes, PhotoWall, Story, Close } from "@/components/Home";

// Seven beats, one ask: the free routine.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Insight />
      <BeforeAfter />
      <TenMinutes />
      <PhotoWall />
      <Story />
      <Close />
    </>
  );
}
