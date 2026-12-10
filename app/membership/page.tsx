import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import Arrow from "@/components/Arrow";
import { Lines, Fade, Eyebrow } from "@/components/Reveal";
import { MEMBERSHIP, COACHING, CHECKOUT_MONTHLY, CHECKOUT_YEARLY, COACHING_APPLY_URL, WEEK, NOT_FOR_YOU } from "@/content/membership";
import { TEACHES, NOT_THIS } from "@/content/routine";

export const metadata: Metadata = {
  title: "The daily",
  description: "Do the ten-minute routine with Will every day. A lifestyle, not a fix.",
};

export default function MembershipPage() {
  // Until Stripe links are set, the buttons send people to the free routine.
  const monthlyHref = CHECKOUT_MONTHLY || "/free";
  const yearlyHref = CHECKOUT_YEARLY || "/free";
  const applyHref = COACHING_APPLY_URL || "/free";

  return (
    <>
      <section className="px-6 sm:px-10 pt-32 sm:pt-40 pb-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Eyebrow>The daily</Eyebrow>
          <Lines as="h1" className="h-xl mt-4 max-w-2xl" lines={[MEMBERSHIP.heading]} />
          <Fade className="mt-6 space-y-4 text-night/85">
            <p>{MEMBERSHIP.body}</p>
            <p>{MEMBERSHIP.body2}</p>
            <p className="font-medium">{NOT_FOR_YOU}</p>
          </Fade>
          <Fade className="mt-8">
            <p className="text-night/70">
              <span className="num text-ember text-3xl">${MEMBERSHIP.monthly}</span> a month, or ${MEMBERSHIP.yearly} a year.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={monthlyHref} className="btn btn-night">
                {MEMBERSHIP.button}
                <Arrow />
              </Link>
              <Link href={yearlyHref} className="btn btn-ghost-dark">
                Pay yearly, two months free
              </Link>
            </div>
            {!CHECKOUT_MONTHLY && <p className="mt-3 text-xs text-night/55">Checkout opens soon. Until then, start with the free routine.</p>}
          </Fade>
        </div>
        <Fade>
          <div className="card bg-night text-bone p-6 sm:p-8 on-dark">
            <p className="text-sm text-bone/60">A week inside the daily</p>
            <ol className="mt-4">
              {WEEK.map((d) => (
                <li key={d.day} className="flex items-baseline gap-5 py-3 border-t border-bone/10 first:border-0">
                  <span className="num text-ember w-10 text-lg">{d.day}</span>
                  <span className="text-bone/90">{d.focus}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs text-bone/50">{NOT_THIS.slice(0, 3).join(". ")}.</p>
          </div>
        </Fade>
      </section>

      <section className="px-6 sm:px-10 py-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16 border-t border-night/10">
        <div>
          <Eyebrow>What I teach</Eyebrow>
          <Lines as="h2" className="h-lg mt-4" lines={[TEACHES.heading]} />
        </div>
        <Fade className="space-y-4 text-night/85">
          <p>{TEACHES.prose}</p>
          <p className="text-night/65">{TEACHES.closer}</p>
        </Fade>
      </section>

      <section className="px-6 sm:px-10 py-16 grid gap-10 lg:grid-cols-2 lg:gap-16 border-t border-night/10">
        <div>
          <Lines as="h2" className="h-md" lines={[MEMBERSHIP.scholarship.heading]} />
          <Fade className="mt-4 text-night/85">
            <p>{MEMBERSHIP.scholarship.body}</p>
          </Fade>
          <a href={MEMBERSHIP.scholarship.href || "/free"} className="btn btn-ghost-dark mt-6">
            {MEMBERSHIP.scholarship.button}
          </a>
        </div>
        <div>
          <Lines as="h2" className="h-md" lines={[COACHING.heading]} />
          <Fade className="mt-4 text-night/85">
            <p>{COACHING.body}</p>
          </Fade>
          <Link href={applyHref} className="btn btn-night mt-6">
            {COACHING.button}
            <Arrow />
          </Link>
        </div>
      </section>

      <Faq />
    </>
  );
}
