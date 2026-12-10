import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Link from "next/link";
import { STORY_LONG, TED_TALK_URL } from "@/content/story";
import { CREDENTIALS } from "@/content/credentials";

export const metadata: Metadata = {
  title: "My story",
  description: "16 broken vertebrae at 23. Cancer at 36. A world title and an Ironman in between. Will Morales, in his own words.",
};

export default function StoryPage() {
  return (
    <>
    <Nav />
    <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-20">
      <span className="eyebrow is-in">Morales Mindset</span>
      <h1 className="mt-6 h-xl  max-w-3xl">
        Use difficulty in your favor.
      </h1>
      <p className="mt-4 text-night/60">Will Morales, Omaha, Nebraska. In his own words.</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-6 text-lg text-night/90">
          {STORY_LONG.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {TED_TALK_URL ? (
            <a href={TED_TALK_URL} className="btn btn-night" rel="noopener" target="_blank">
              Watch the TEDx talk
            </a>
          ) : (
            <div className="seam card py-8 max-w-md">TED talk embed goes here once Will sends the link.</div>
          )}
        </div>
        <aside className="lg:sticky lg:top-24 self-start">
          <div className="seam aspect-[4/5] card bg-ink/5 mb-6">
            Photo of Will. Training, kettlebell, or the mountain.
          </div>
          <p className="text-sm text-night/60 mb-2">Earned, not learned</p>
          <ul className="space-y-1.5 text-sm text-night/80">
            {CREDENTIALS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Link href="/free" className="btn btn-ember mt-8">
            Get the free routine
          </Link>
        </aside>
      </div>
    </article>
    </>
  );
}
