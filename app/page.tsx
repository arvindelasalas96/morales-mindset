import Hero from "@/components/Hero";
import Receipts from "@/components/Receipts";
import ZoomGrid from "@/components/ZoomGrid";
import WillStory from "@/components/WillStory";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import { Lines, Fade } from "@/components/Reveal";
import { Stats, Marquee, DarkRows, BigWord, Stories, VideoBlock } from "@/components/Sections";

// Order follows the sale: insight, proof, remove the objection, the offer
// ladder, the story, the answers, the same ask again.
export default function Home() {
  return (
    <>
      <Hero />
      <DarkRows />
      <Receipts />
      <section className="px-6 sm:px-10 pt-10 pb-6 text-center">
        <Lines as="h2" className="h-lg" lines={["You don't need a gym.", "You need a stick."]} />
        <Fade className="mt-6 mx-auto max-w-xl">
          <p className="mx-auto text-night/80">A PVC pipe, two balls, and a yoga block. Five dollars. It takes a lot less than you think.</p>
        </Fade>
      </section>
      <ZoomGrid statement={["The world", "is your gym"]} caption="Omaha, Nebraska" />
      <Stats />
      <Marquee text="Use difficulty in your favor" />
      <Stories />
      <VideoBlock />
      <WillStory />
      <BigWord word="Consistency is freedom." />
      <Faq />
      <FinalCta />
    </>
  );
}
