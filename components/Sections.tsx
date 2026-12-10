import Link from "next/link";
import { Lines, Eyebrow, Fade, Parallax } from "@/components/Reveal";
import { KIT_ART } from "@/components/Kit";
import Arrow from "@/components/Arrow";
import { STATS, KIT } from "@/content/kit";
import { ROUTINE, TEACHES, NOT_THIS } from "@/content/routine";
import { MEMBERSHIP, COACHING } from "@/content/membership";
import { CREDENTIALS, FRIEND } from "@/content/credentials";
import { STORY_CLOSER } from "@/content/story";
import Photo from "@/components/Photo";
import YouTube from "@/components/YouTube";
import { MEDIA, WILL_VIDEO_IDS, TEDX_ID, CARSON_ARTICLE } from "@/content/media";
import { BIO } from "@/content/story";

const wrap = "px-6 sm:px-10";

/* Three stat cards with parallax, like 600+ / 2100+ / 200+ */
export function Stats() {
  return (
    <section className={`${wrap} pt-10 pb-24 sm:pb-32`}>
      <div className="text-center">
        <Lines as="h2" className="h-lg" lines={["Everything you need", "costs about five dollars."]} />
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-3 max-w-6xl mx-auto">
        {STATS.map((s, i) => {
          const Art = KIT_ART[i];
          return (
            <Parallax key={s.small} y={[-10, -18, -26][i]} className={i === 1 ? "sm:mt-16" : i === 2 ? "sm:mt-32" : ""}>
              <div className="on-dark card bg-night text-bone aspect-[4/5] p-6 flex flex-col justify-between relative">
                <Photo media={[MEDIA.tree, MEDIA.ikmf, MEDIA.windmill][i]} sizes="(min-width: 640px) 33vw, 100vw" className="opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" aria-hidden="true" />
                <div className="grain-local" aria-hidden="true" />
                <span className="absolute top-4 right-4 h-2.5 w-2.5 rounded-full bg-ember" aria-hidden="true" />
                <Art className="relative w-1/2 h-auto text-ember" />
                <div className="relative">
                  <p className="num text-[clamp(3.5rem,7vw,6rem)]">
                    {s.big}
                    <span className="block text-[0.4em] font-bold tracking-tight">{s.small}</span>
                  </p>
                  <p className="mt-3 text-sm text-bone/70">{s.note}</p>
                </div>
              </div>
            </Parallax>
          );
        })}
      </div>
    </section>
  );
}

/* Marquee band */
export function Marquee({ text }: { text: string }) {
  const items = Array.from({ length: 8 }, () => text);
  return (
    <section className="on-dark bg-night text-bone py-8 sm:py-10 border-y border-bone/10 relative">
      <div className="grain-local" aria-hidden="true" />
      <div className="marquee" aria-label={text}>
        <div className="marquee-track display text-[clamp(1.8rem,4.5vw,3.6rem)]">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {t}
              <span aria-hidden="true" className="h-3 w-3 bg-ember rounded-full" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* One alternating row inside the dark section */
function Row({
  id,
  eyebrow,
  lines,
  body,
  cta,
  media,
  flip = false,
  children,
}: {
  id?: string;
  eyebrow: string;
  lines: string[];
  body: string[];
  cta?: { label: string; href: string };
  media: React.ReactNode;
  flip?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div id={id} className={`grid gap-10 lg:grid-cols-2 lg:gap-16 items-center scroll-mt-10 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <div>
        <Eyebrow className="text-bone">{eyebrow}</Eyebrow>
        <Lines as="h2" className="h-lg mt-4" lines={lines} />
        <Fade className="mt-6 space-y-4 text-bone/80">
          {body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {children}
          {cta && (
            <Link href={cta.href} className="btn btn-bone mt-2">
              {cta.label}
              <Arrow />
            </Link>
          )}
        </Fade>
      </div>
      <Parallax y={-8}>{media}</Parallax>
    </div>
  );
}

type Media = { src: string; alt: string; w: number; h: number };
function Seam({ label, ratio = "aspect-[4/5]", media }: { label: string; ratio?: string; media?: Media }) {
  if (media) {
    return (
      <div className={`card bg-night ${ratio} w-full relative`}>
        <Photo media={media} />
      </div>
    );
  }
  return (
    <div className={`card seam ${ratio} w-full`}>
      <span className="flex items-center gap-2 text-xs">
        <span className="h-2 w-2 rounded-full bg-ember" />
        {label}
      </span>
    </div>
  );
}

/* The long dark section: routine, what I teach, the daily, Will */
export function DarkRows() {
  return (
    <section className={`on-dark bg-night text-bone ${wrap} py-24 sm:py-36 space-y-28 sm:space-y-44 relative`}>
      <div className="grain-local" aria-hidden="true" />
      <Row
        id="insight"
        eyebrow="The part nobody told you"
        lines={["How do you have pain", "if you have full", "range of motion?"]}
        body={[ROUTINE.lead, ...ROUTINE.body]}
        cta={{ label: "Get the free routine", href: "/free" }}
        media={
          <div className="card bg-night aspect-[4/5] w-full relative">
            <YouTube id={WILL_VIDEO_IDS[0]} title="Will's daily routine">
              <Photo media={MEDIA.windmill} />
              <div className="absolute inset-0 bg-night/30" aria-hidden="true" />
            </YouTube>
          </div>
        }
      />
      <Row
        flip
        eyebrow="What I teach"
        lines={["Earned knowledge,", "not learned knowledge."]}
        body={[TEACHES.prose, TEACHES.closer]}
        media={
          <div className="on-dark card bg-ember text-bone aspect-[4/5] p-6 sm:p-8 flex flex-col justify-end relative">
            <Photo media={MEDIA.kbHandstand} className="opacity-95" sizes="(min-width: 1024px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent" aria-hidden="true" />
            <p className="relative text-sm text-bone/85">Years into this practice: a one-arm handstand on a kettlebell. This is coming from a guy who was in bed for months.</p>
          </div>
        }
      />
      <Row
        id="daily"
        eyebrow="The daily"
        lines={[MEMBERSHIP.heading]}
        body={[MEMBERSHIP.body, MEMBERSHIP.body2]}
        cta={{ label: `${MEMBERSHIP.button}, $${MEMBERSHIP.monthly} a month`, href: "/membership" }}
        media={
          <div className="on-dark card bg-ember text-bone aspect-[4/5] p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between">
            <div>
              <p className="text-bone/80 text-sm">Morales Mindset Daily</p>
              <p className="num text-[clamp(3.5rem,7vw,6rem)] mt-2">
                ${MEMBERSHIP.monthly}
                <span className="text-[0.3em] font-bold tracking-tight"> a month</span>
              </p>
              <p className="text-bone/85 text-sm mt-1">or ${MEMBERSHIP.yearly} a year</p>
            </div>
            <p className="text-sm text-bone/90 max-w-xs">{NOT_THIS[3]} Can&apos;t afford it right now? Write me. There are seats for you.</p>
          </div>
        }
      >
        <p className="text-sm text-bone/60">{MEMBERSHIP.scholarship.body}</p>
      </Row>
      <Row
        id="will"
        flip
        eyebrow="Who's talking"
        lines={["Will Morales"]}
        body={[BIO, COACHING.body]}
        cta={{ label: COACHING.button, href: "/membership" }}
        media={<Seam label="" media={MEDIA.attic} />}
      >
        <p className="text-xs text-bone/60 pt-2">{CREDENTIALS.slice(-3).join(". ")}.</p>
        <p className="text-xs text-bone/60">
          Read: <a href={CARSON_ARTICLE} className="underline underline-offset-4 hover:text-bone" rel="noopener" target="_blank">Will Morales and Ron Carson on health, happiness and resilience</a>
        </p>
      </Row>
    </section>
  );
}

/* The red section: giant word behind a photo collage, plus follow */
export function BigWord({ word }: { word: string }) {
  return (
    <section id="kit" className="on-dark bg-ember text-night relative overflow-hidden min-h-[90svh] flex items-center scroll-mt-0">
      <div className="grain-local" aria-hidden="true" />
      <div className="absolute inset-x-6 sm:inset-x-10 top-10 max-w-xl">
        <h2 className="h-lg">{word}</h2>
        <p className="mt-3 text-night/85 max-w-md">Use difficulty in your favor. Use suffering in your favor. That&apos;s what I hope to bring here.</p>
      </div>
      <div className={`relative ${wrap} w-full pt-44 pb-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-center`}>
        <Parallax y={-16}>
          <Seam label="" ratio="aspect-[3/4]" media={MEDIA.gondola} />
        </Parallax>
        <Parallax y={10} className="sm:-mt-24">
          <Seam label="" ratio="aspect-square" media={MEDIA.wallHandstand} />
        </Parallax>
        <div className="flex flex-col items-center text-center gap-3 col-span-2 sm:col-span-1">
          <p className="display text-xl font-bold">Follow Will</p>
          <ul className="flex gap-2">
            {["IG", "TT", "YT"].map((s) => (
              <li key={s} className="h-10 w-10 rounded-full bg-bone text-night grid place-items-center display text-sm">
                {s}
              </li>
            ))}
          </ul>
          <p className="text-xs text-night/60">Handles coming</p>
        </div>
        <Parallax y={-22} className="sm:mt-24">
          <Seam label="" ratio="aspect-[3/4]" media={MEDIA.sunValley} />
        </Parallax>
      </div>

    </section>
  );
}

/* Stories: the friend, plus honest empty slots */
export function Stories() {
  return (
    <section className={`on-dark bg-night text-bone ${wrap} py-24 sm:py-32 relative`}>
      <div className="grain-local" aria-hidden="true" />
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div className="text-center mx-auto">
          <Lines as="h2" className="h-lg" lines={["One guy from", "the same neighborhood."]} />
        </div>
      </div>
      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        <Fade>
          <article className="card bg-bone text-night p-7 sm:p-8 min-h-[22rem] flex flex-col">
            <h3 className="h-md">{FRIEND.who}</h3>
            <p className="mt-4 text-sm text-night/85">{FRIEND.body}</p>
            <p className="mt-auto pt-6 text-sm font-medium">{FRIEND.why}</p>
          </article>
        </Fade>
        <Fade delay={0.1}>
          <Seam label="Photo: the friend, with his OK" ratio="aspect-[4/5] lg:aspect-auto lg:h-full min-h-[22rem]" />
        </Fade>
        <Fade delay={0.2}>
          <article className="card border border-bone/20 p-7 sm:p-8 min-h-[22rem] flex flex-col text-bone/70">
            <h3 className="h-md text-bone/40">Yours goes here</h3>
            <p className="mt-4 text-sm">Do the free routine for a week. If something changed, write me and tell me what. That is the only kind of story that goes on this page.</p>
            <Link href="/free" className="btn btn-ghost mt-auto self-start">
              Start with the free routine
              <Arrow />
            </Link>
          </article>
        </Fade>
      </div>
    </section>
  );
}

/* Full-bleed video block with PLAY */
export function VideoBlock() {
  return (
    <section className={`on-dark bg-night text-bone ${wrap} pb-24 sm:pb-32`}>
      <div className="card bg-[#0b1f1d] aspect-[16/10] sm:aspect-[21/9] relative">
        <YouTube id={TEDX_ID} title="Will's TEDx talk">
          <Photo media={MEDIA.tedx} sizes="100vw" className="object-[50%_35%]" />
          <div className="absolute inset-0 bg-ember/40 mix-blend-multiply" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" aria-hidden="true" />
          <span className="absolute top-6 right-6 btn btn-ghost !min-h-10 !py-2 text-sm pointer-events-none">Watch</span>
          <p className="absolute left-6 bottom-6 sm:left-10 sm:bottom-8 h-md display">Will at TEDxOmaha</p>
        </YouTube>
      </div>
    </section>
  );
}

/* Credentials strip after the video */
export function Closer() {
  return (
    <section className={`${wrap} py-20 text-center`}>
      <Lines as="p" className="display h-md max-w-4xl mx-auto" lines={[STORY_CLOSER]} />
    </section>
  );
}
