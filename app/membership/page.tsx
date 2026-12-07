import type { Metadata } from "next";
import Link from "next/link";
import {
  MEMBERSHIP,
  COACHING,
  CHECKOUT_MONTHLY,
  CHECKOUT_YEARLY,
  COACHING_APPLY_URL,
} from "@/content/membership";
import { NOT_THIS, TEACHES } from "@/content/routine";

export const metadata: Metadata = {
  title: "Membership",
  description: "Do the daily routine with Will, every day. A lifestyle, not a fix.",
};

export default function MembershipPage() {
  // Until Stripe links are set, both buttons send people to the free routine.
  const monthlyHref = CHECKOUT_MONTHLY || "/free";
  const yearlyHref = CHECKOUT_YEARLY || "/free";
  const applyHref = COACHING_APPLY_URL || "/free";

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-20">
        <div className="pipe" />
        <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold max-w-3xl">{MEMBERSHIP.heading}</h1>
        <p className="mt-5 text-lg text-ink/85">{MEMBERSHIP.body}</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <ul className="space-y-3 text-lg text-ink/90">
            {MEMBERSHIP.includes.map((i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-1.5 w-5 rounded-full bg-amber shrink-0" />
                {i}
              </li>
            ))}
          </ul>
          <div className="on-dark bg-iron text-bone rounded-xl p-7 sm:p-9">
            <p className="text-bone/70">{MEMBERSHIP.name}</p>
            <p className="display mt-2 text-6xl font-extrabold">
              ${MEMBERSHIP.monthly}
              <span className="text-xl font-bold text-bone/70"> a month</span>
            </p>
            <div className="mt-6 grid gap-3">
              <Link href={monthlyHref} className="btn btn-amber justify-center">
                {MEMBERSHIP.button}, monthly
              </Link>
              <Link href={yearlyHref} className="btn btn-outline justify-center">
                ${MEMBERSHIP.yearly} a year, two months free
              </Link>
            </div>
            {!CHECKOUT_MONTHLY && (
              <p className="mt-4 text-xs text-bone/60">
                Checkout opens soon. Until then, start with the free routine.
              </p>
            )}
            <ul className="mt-8 space-y-1 text-bone/70 text-sm">
              {NOT_THIS.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <div className="pipe" />
          <h2 className="mt-6 text-3xl sm:text-5xl font-bold">{TEACHES.heading}</h2>
          <p className="mt-4 text-xl font-medium">{TEACHES.lead}</p>
        </div>
        <div>
          <ul className="space-y-2 text-ink/90">
            {TEACHES.items.map((i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-4 rounded-full bg-amber shrink-0" />
                {i}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-slate">{TEACHES.closer}</p>
        </div>
      </section>

      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">{MEMBERSHIP.scholarship.heading}</h2>
            <p className="mt-4 text-ink/85">{MEMBERSHIP.scholarship.body}</p>
            <a href={MEMBERSHIP.scholarship.href || "/free"} className="btn btn-outline mt-6">
              {MEMBERSHIP.scholarship.button}
            </a>
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">{COACHING.heading}</h2>
            <p className="mt-4 text-ink/85">{COACHING.body}</p>
            <Link href={applyHref} className="btn btn-ink mt-6">
              {COACHING.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
