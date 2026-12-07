import Hero from "@/components/Hero";
import ZoomGrid from "@/components/ZoomGrid";
import WillStory from "@/components/WillStory";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import { Lines, Fade } from "@/components/Reveal";
import { Stats, Marquee, DarkRows, BigWord, Stories, VideoBlock, Closer } from "@/components/Sections";
import { STORY_CLOSER } from "@/content/story";
import { KIT } from "@/content/kit";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Statement, then the pinned zoom-out grid */}
      <section className="px-6 sm:px-10 pt-28 sm:pt-40 pb-10 text-center">
        <Lines as="h2" className="h-lg" lines={["You don't need", "a gym"]} />
        <Fade className="mt-6 mx-auto max-w-xl">
          <p className="mx-auto text-night/80">{KIT.body[0]}</p>
        </Fade>
      </section>
      <ZoomGrid statement={["I'm no", "different", "than you"]} caption="Video slot: Will, training" />

      <Stats />

      <Marquee text={STORY_CLOSER.split(".")[0]} />

      <DarkRows />

      <BigWord word="Consistency" />

      <Stories />
      <VideoBlock />

      <WillStory />

      <Faq />

      <Closer />

      <FinalCta />
    </>
  );
}
