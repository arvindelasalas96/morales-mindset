import Link from "next/link";
import { Lines, Fade, Eyebrow, Parallax } from "@/components/Reveal";
import Photo from "@/components/Photo";
import Counter from "@/components/Counter";
import WordFill from "@/components/WordFill";
import FreeForm from "@/components/FreeForm";
import Arrow from "@/components/Arrow";
import { TRUST, BEFORE_AFTER } from "@/content/story";
import { ROUTINE } from "@/content/routine";
import { STATS } from "@/content/kit";
import { WEEK, AFTER_STEPS, FREE, MEMBERSHIP } from "@/content/membership";
import { FRIEND } from "@/content/credentials";
import { MEDIA } from "@/content/media";

const wrap = "px-6 sm:px-10";

/* 2. Trust strip: text only */
export function TrustStrip() {
  return (
    <section className={`${wrap} pt-8 pb-2`}>
      <p className="text-sm text-night/60">
        <span className="text-night/80">Seen at</span>{" "}
        {TRUST.map((t, i) => (
          <span key={t}>
            {t}
            {i < TRUST.length - 1 ? <span className="mx-2 text-ember" aria-hidden="true">&middot;</span> : null}
          </span>
        ))}
      </p>
    </section>
  );
}

/* 3. The insight, filled word by word */
export function Insight() {
  return (
    <section id="insight" className={`${wrap} py-24 sm:py-32 scroll-mt-24`}>
      <WordFill text={ROUTINE.heading} className="display h-xl max-w-4xl" />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Fade>
          <p className="text-lg text-night/85">{ROUTINE.lead}</p>
        </Fade>
        <Fade delay={0.1} className="space-y-4 text-night/80">
          {ROUTINE.body.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </Fade>
      </div>
    </section>
  );
}

/* 4. Before and after, numbers only */
export function BeforeAfter() {
  const { before, after, bridge } = BEFORE_AFTER;
  return (
    <section id="receipts" className={`${wrap} pb-24 sm:pb-32 scroll-mt-24`}>
      <Lines as="h2" className="h-lg max-w-2xl" lines={["I'm no different than you.", "All I chose was consistency."]} />
      <div className="mt-10 card bg-bone border border-night/10 grid lg:grid-cols-[1fr_1.1fr]">
        <div className="p-7 sm:p-9 border-b lg:border-b-0 lg:border-r border-night/10">
          <Eyebrow>{before.label}</Eyebrow>
          <ul className="mt-5 space-y-2.5 text-night/85">
            {before.lines.map((l) => (
              <li key={l} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 rounded-full bg-night/30 shrink-0" />
                {l}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-7 sm:p-9">
          <Eyebrow>{after.label}</Eyebrow>
          <ol className="mt-5 grid grid-cols-2 gap-x-6 gap-y-7">
            {after.stats.map((s) => (
              <li key={s.label}>
                <Counter to={s.n} suffix={s.suffix} decimals={Number.isInteger(s.n) ? 0 : 1} className="text-[clamp(2.4rem,4.5vw,3.6rem)] text-ember" />
                <p className="mt-1 text-sm text-night/75 max-w-[14rem]">{s.label}</p>
              </li>
            ))}
          </ol>
          <div className="mt-7 card aspect-[4/3] relative max-w-xs">
            <Photo media={MEDIA.ironman} className="object-[50%_35%]" />
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
        <p className="text-night/80 max-w-xl">{bridge}</p>
        <Link href="/story" className="btn btn-ghost-dark">
          Read the whole story
          <Arrow />
        </Link>
      </div>
    </section>
  );
}

/* 5. What ten minutes looks like: a week with Will, and the kit */
export function TenMinutes() {
  return (
    <section id="daily" className="on-dark bg-night text-bone relative scroll-mt-24">
      <div className="grain-local" aria-hidden="true" />
      <div className={`${wrap} py-24 sm:py-32 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
        <div>
          <Eyebrow className="text-bone">Ten minutes, every morning</Eyebrow>
          <Lines as="h2" className="h-lg mt-4" lines={["Every joint gets", "its turn."]} />
          <Fade className="mt-6 text-bone/80 space-y-4">
            <p>{MEMBERSHIP.body}</p>
            <p>{MEMBERSHIP.body2}</p>
          </Fade>
          <Fade className="mt-6 flex flex-wrap gap-3 items-center">
            <Link href="/free" className="btn btn-bone">
              Do one for free
              <Arrow />
            </Link>
            <Link href="/membership" className="btn btn-ghost">
              The daily, ${MEMBERSHIP.monthly} a month
            </Link>
          </Fade>
        </div>
        <Fade>
          <div className="card bg-bone text-night p-6 sm:p-8">
            <p className="text-sm text-night/60">A week inside the daily</p>
            <ol className="mt-4 hairline">
              {WEEK.map((d) => (
                <li key={d.day} className="flex items-baseline gap-5 py-3">
                  <span className="num text-ember w-10 text-lg">{d.day}</span>
                  <span className="text-night/90">{d.focus}</span>
                </li>
              ))}
            </ol>
          </div>
        </Fade>
      </div>
      <div className={`${wrap} pb-24 sm:pb-32`}>
        <Lines as="h3" className="h-md max-w-xl" lines={["Everything you need costs about five dollars."]} />
        <div className="mt-8 grid gap-4 sm:grid-cols-3 max-w-5xl">
          {STATS.map((s, i) => (
            <Parallax key={s.small} y={[-6, -12, -18][i]}>
              <div className="card bg-night/60 aspect-[4/5] relative flex flex-col justify-end p-6">
                <Photo media={[MEDIA.tree, MEDIA.ikmf, MEDIA.gondola][i]} className="opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" aria-hidden="true" />
                <p className="relative num text-[clamp(3rem,5vw,4.5rem)]">
                  {s.big}
                  <span className="block text-[0.38em] font-bold tracking-tight">{s.small}</span>
                </p>
                <p className="relative mt-2 text-sm text-bone/75">{s.note}</p>
              </div>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Photo wall: three columns at different speeds, every photo at its own size */
export function PhotoWall() {
  const cols = [
    [MEDIA.sunValley, MEDIA.bjj, MEDIA.wallHandstand],
    [MEDIA.kbHandstand, MEDIA.attic, MEDIA.thumb9090],
    [MEDIA.tedx, MEDIA.gravel, MEDIA.vest],
  ];
  return (
    <section className={`${wrap} py-16 sm:py-20 overflow-hidden`} aria-label="Photos of Will">
      <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-6xl mx-auto">
        {cols.map((col, c) => (
          <Parallax key={c} y={[-8, 6, -14][c]} className={c === 1 ? "mt-10 sm:mt-16" : ""}>
            <ul className="grid gap-3 sm:gap-5">
              {col.map((m) => (
                <li key={m.src} className="card bg-night/10 relative" style={{ aspectRatio: `${m.w} / ${m.h}` }}>
                  <Photo media={m} />
                </li>
              ))}
            </ul>
          </Parallax>
        ))}
      </div>
    </section>
  );
}

/* 6. One story */
export function Story() {
  return (
    <section className={`${wrap} py-20 sm:py-28 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 items-center`}>
      <div>
        <Eyebrow>{FRIEND.who}</Eyebrow>
        <Lines as="h2" className="h-lg mt-4" lines={["Same neighborhood.", "Same town as me."]} />
        <Fade className="mt-6 space-y-4 text-night/85">
          <p>{FRIEND.body}</p>
          <p className="font-medium">{FRIEND.why}</p>
          <p className="text-sm text-night/60">Did the routine for a week and something changed? Write me. That is the only kind of story that goes here.</p>
        </Fade>
      </div>
      <div className="card seam seam-light aspect-[4/5] max-w-sm lg:justify-self-end">
        <span className="text-xs">Photo of the friend, once he says yes</span>
      </div>
    </section>
  );
}

/* 7. Close: the form, and what happens after */
export function Close() {
  return (
    <section id="free-form" className="p-[var(--frame)] scroll-mt-4">
      <div className="on-dark card bg-night text-bone relative overflow-hidden px-6 sm:px-10 py-16 sm:py-24 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="grain-local" aria-hidden="true" />
        <div className="relative">
          <Lines as="h2" className="h-lg" lines={["Ten minutes tomorrow morning.", "That's the whole ask."]} />
          <Fade className="mt-5 text-bone/80">
            <p>{FREE.body}</p>
          </Fade>
          <div className="mt-7 relative">
            <FreeForm compact dark />
          </div>
        </div>
        <div className="relative lg:pt-2">
          <p className="text-sm text-bone/60">What happens after you press the button</p>
          <ol className="mt-4 space-y-4">
            {AFTER_STEPS.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="num text-ember text-2xl leading-none w-6 shrink-0">{i + 1}</span>
                <p className="text-bone/90">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-bone/55">There is no step four.</p>
        </div>
      </div>
    </section>
  );
}
