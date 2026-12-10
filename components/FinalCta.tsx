import Quiz from "@/components/Quiz";
import { Lines } from "@/components/Reveal";
import Photo from "@/components/Photo";
import { MEDIA } from "@/content/media";

export default function FinalCta() {
  return (
    <section className="px-[var(--frame)] pb-[var(--frame)]">
      <div className="on-dark card bg-night text-bone min-h-[80svh] relative flex items-end p-6 sm:p-10">
        <Photo media={MEDIA.sunValley} sizes="100vw" className="opacity-80 object-[50%_40%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/50 to-night/20" aria-hidden="true" />
        <div className="grain-local" aria-hidden="true" />
        <div className="relative grid gap-8 lg:grid-cols-2 w-full items-end">
          <div>
            <Lines as="h2" className="h-xl" lines={["Ten minutes tomorrow morning.", "That's the whole ask."]} />
            <p className="mt-4 text-bone/80 max-w-md">Answer three questions and the routine is in your inbox. Do it once. Then decide.</p>
          </div>
          <Quiz className="lg:justify-self-end w-full max-w-md" />
        </div>
      </div>
    </section>
  );
}
