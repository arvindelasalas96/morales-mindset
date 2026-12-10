import Hero from "@/components/Hero";
import { TrustStrip, Insight, BeforeAfter, Routine, Story, Close } from "@/components/Home";

// Six beats, one ask: the test, the why, the proof, the routine (free, no
// wall), the email, the story.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Insight />
      <BeforeAfter />
      <Routine />
      <Close />
      <Story />
    </>
  );
}
