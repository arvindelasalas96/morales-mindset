import Link from "next/link";
import Hero from "@/components/Hero";
import FreeForm from "@/components/FreeForm";
import { BEATS, QUESTION, STORY_CLOSER } from "@/content/story";
import { ROUTINE, NOT_THIS } from "@/content/routine";
import { KIT } from "@/content/kit";
import { CREDENTIALS, FRIEND } from "@/content/credentials";
import { MEMBERSHIP, FREE } from "@/content/membership";
import { KIT_ART } from "@/components/Kit";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Video seam. Will's hero video replaces this. */}
      <section className={`${wrap} pb-20`}>
        <div className="seam aspect-video rounded-xl bg-ink/5">
          Video of Will doing the daily routine goes here. Phone footage is fine.
        </div>
      </section>

      {/* The question. Quiet, big, on chalk. */}
      <section className={`${wrap} py-10 sm:py-16`}>
        <div className="pipe" />
        <p className="display mt-6 text-3xl sm:text-5xl lg:text-6xl font-bold max-w-4xl">
          {QUESTION}
        </p>
      </section>

      {/* The story in three beats. Dark section. */}
      <section className="on-dark bg-iron text-bone py-20 sm:py-28">
        <div className={wrap}>
          <h2 className="text-3xl sm:text-5xl font-bold">
            I&apos;m no different than you.
          </h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {BEATS.map((b) => (
              <article key={b.age} className="lg:border-l lg:border-bone/20 lg:pl-6">
                <p className="display text-6xl sm:text-7xl font-extrabold text-amber">
                  {b.age}
                </p>
                <h3 className="mt-3 text-xl sm:text-2xl font-bold">{b.title}</h3>
                <p className="mt-3 text-bone/80 max-w-prose">{b.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-14 text-lg sm:text-xl max-w-2xl">{STORY_CLOSER}</p>
          <Link href="/story" className="btn btn-outline mt-6">
            Read the whole story
          </Link>
        </div>
      </section>

      {/* What the routine does */}
      <section className={`${wrap} py-20 sm:py-28 grid gap-10 lg:grid-cols-[1fr_1.2fr]`}>
        <div>
          <div className="pipe" />
          <h2 className="mt-6 text-3xl sm:text-5xl font-bold">{ROUTINE.heading}</h2>
          <p className="mt-5 text-xl sm:text-2xl font-medium max-w-md">{ROUTINE.lead}</p>
        </div>
        <div className="space-y-5 lg:pt-16">
          {ROUTINE.body.map((p) => (
            <p key={p.slice(0, 20)} className="text-ink/85">{p}</p>
          ))}
          <p className="text-slate">{ROUTINE.philosophy}</p>
        </div>
      </section>

      {/* The kit. The one bold moment. */}
      <section className={`${wrap} py-10`}>
        <div className="on-dark bg-iron text-bone rounded-xl p-7 sm:p-12 lg:p-16">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold max-w-3xl">
            {KIT.heading}
          </h2>
          <p className="mt-5 text-xl text-bone/85 max-w-xl">{KIT.lead}</p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-amber">
            {KIT.items.map((item, i) => {
              const Art = KIT_ART[i];
              return (
                <li key={item.name}>
                  <Art className="w-full max-w-[10rem] h-auto" />
                  <p className="display mt-3 text-bone text-2xl font-bold">{item.name}</p>
                  <p className="mt-1 text-bone/70 text-sm">{item.note}</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {KIT.body.map((p) => (
              <p key={p.slice(0, 20)} className="text-bone/85">{p}</p>
            ))}
          </div>
          <p className="mt-10 display text-2xl sm:text-3xl font-bold max-w-2xl">{KIT.mission}</p>
        </div>
      </section>

      {/* A friend's story. Name and photo held until Will confirms permission. */}
      <section className={`${wrap} py-20 sm:py-28 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center`}>
        <div className="seam aspect-[4/5] max-w-sm rounded-xl bg-ink/5">
          Photo slot. Waiting on permission before a name or a picture goes here.
        </div>
        <div>
          <div className="pipe" />
          <h2 className="mt-6 text-3xl sm:text-5xl font-bold">{FRIEND.who}</h2>
          <p className="mt-5 text-ink/85">{FRIEND.body}</p>
          <p className="mt-4 text-xl font-medium">{FRIEND.why}</p>
        </div>
      </section>

      {/* Membership, quiet */}
      <section className="bg-bone py-20 sm:py-28">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.2fr_1fr]`}>
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold">{MEMBERSHIP.heading}</h2>
            <p className="mt-5 text-ink/85">{MEMBERSHIP.body}</p>
            <ul className="mt-6 space-y-2 text-ink/85">
              {MEMBERSHIP.includes.map((i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-4 rounded-full bg-amber shrink-0" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pl-10 lg:border-l lg:border-ink/10">
            <p className="display text-5xl sm:text-6xl font-extrabold">
              ${MEMBERSHIP.monthly}
              <span className="text-xl font-bold text-slate"> a month</span>
            </p>
            <p className="mt-1 text-slate">or ${MEMBERSHIP.yearly} a year</p>
            <Link href="/membership" className="btn btn-ink mt-6">
              {MEMBERSHIP.button}
            </Link>
            <ul className="mt-8 space-y-1 text-slate text-sm">
              {NOT_THIS.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Credentials strip, quiet */}
      <section className={`${wrap} py-14`}>
        <p className="text-slate text-sm mb-4">Earned, not learned</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-ink/80">
          {CREDENTIALS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      {/* Final ask */}
      <section className="on-dark bg-iron text-bone py-20 sm:py-28">
        <div className={wrap}>
          <h2 className="text-3xl sm:text-5xl font-bold">{FREE.heading}</h2>
          <p className="mt-4 text-bone/80 max-w-xl">{FREE.body}</p>
          <div className="mt-8 max-w-2xl">
            <FreeForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
