import { Lines, Fade } from "@/components/Reveal";
import Photo from "@/components/Photo";
import { RECEIPTS } from "@/content/story";
import { MEDIA } from "@/content/media";

// Numbers only. The reader checks the claim against the receipts.
export default function Receipts() {
  return (
    <section id="receipts" className="px-6 sm:px-10 py-20 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16 items-start">
        <div className="lg:sticky lg:top-24">
          <Lines as="h2" className="h-lg" lines={["I'm no different", "than you."]} />
          <Fade className="mt-5">
            <p className="text-night/80">
              All I chose was consistency. Here it is in numbers, so nobody has to take my word for it.
            </p>
          </Fade>
          <div className="mt-8 card bg-night aspect-[4/5] max-w-sm relative">
            <Photo media={MEDIA.ironman} sizes="(min-width: 1024px) 384px, 100vw" />
          </div>
        </div>
        <ol className="grid sm:grid-cols-2 gap-x-10 gap-y-10 lg:pt-4">
          {RECEIPTS.map((r, i) => (
            <li key={r.n + i}>
              <Fade delay={i * 0.05}>
                <p className="num text-[clamp(3.5rem,7vw,6rem)] text-ember">{r.n}</p>
                <p className="mt-2 text-night/85 max-w-xs">{r.label}</p>
              </Fade>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
