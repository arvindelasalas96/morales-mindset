import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import YouTube from "@/components/YouTube";
import Arrow from "@/components/Arrow";
import { Eyebrow } from "@/components/Reveal";
import { STORY_LONG, BIO } from "@/content/story";
import { CREDENTIALS } from "@/content/credentials";
import { MEDIA, TEDX_ID, CARSON_ARTICLE } from "@/content/media";

export const metadata: Metadata = {
  title: "Will's story",
  description: "16 broken vertebrae at 23. Cancer at 36. A world title and an Ironman in between. Will Morales, in his own words.",
};

export default function StoryPage() {
  return (
    <article className="px-6 sm:px-10 pt-32 sm:pt-40 pb-10">
      <Eyebrow>Omaha, Nebraska</Eyebrow>
      <h1 className="h-xl mt-4 max-w-3xl">Everything was stripped away. This is what I did next.</h1>
      <p className="mt-4 text-night/65 max-w-xl">{BIO}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="space-y-6 text-lg text-night/90">
          {STORY_LONG.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="card bg-night aspect-video relative max-w-2xl">
            <YouTube id={TEDX_ID} title="Will's TEDx talk">
              <Photo media={MEDIA.tedx} className="object-[50%_35%]" />
              <div className="absolute inset-0 bg-night/40" aria-hidden="true" />
            </YouTube>
          </div>
          <p className="text-sm text-night/60">
            Also: <a href={CARSON_ARTICLE} className="underline underline-offset-4" rel="noopener" target="_blank">Will and Ron Carson on health, happiness and resilience</a>.
          </p>
        </div>
        <aside className="lg:sticky lg:top-28 self-start">
          <div className="card bg-night aspect-[4/5] relative mb-6">
            <Photo media={MEDIA.attic} />
          </div>
          <ul className="space-y-1.5 text-sm text-night/75">
            {CREDENTIALS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Link href="/free" className="btn btn-night mt-8">
            Send me the free routine
            <Arrow />
          </Link>
        </aside>
      </div>
    </article>
  );
}
