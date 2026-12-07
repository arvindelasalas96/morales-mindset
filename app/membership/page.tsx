import type { Metadata } from "next";
import Nav from "@/components/Nav";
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
    <Nav />
    <>
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-20">
        <span className="eyebrow is-in">Morales Mindset</span>
        <h1 className="mt-6 h-xl  max-w-3xl">{MEMBERSHIP.heading}</h1>
        <p className="mt-5 text-lg text-night/85">{MEMBERSHIP.body}</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <ul className="space-y-3 text-lg text-night/90">
            {MEMBERSHIP.includes.map((i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-1.5 w-5 rounded-full bg-ember shrink-0" />
                {i}
              </li>
            ))}
          </ul>
          <div className="on-dark bg-night text-bone card p-7 sm:p-9">
            <p className="text-bone/70">{MEMBERSHIP.name}</p>
            <p className="display mt-2 text-6xl ">
              ${MEMBERSHIP.monthly}
              <span className="text-xl  text-bone/70"> a month</span>
            </p>
            <div className="mt-6 grid gap-3">
              <Link href={monthlyHref} className="btn btn-ember justify-center">
                {MEMBERSHIP.button}, monthly
              </Link>
              <Link href={yearlyHref} className="btn btn-ghost justify-center">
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
          <span className="eyebrow is-in">Morales Mindset</span>
          <h2 className="mt-6 h-lg ">{TEACHES.heading}</h2>
          <p className="mt-4 text-xl font-medium">{TEACHES.lead}</p>
        </div>
        <div>
          <ul className="space-y-2 text-night/90">
            {TEACHES.items.map((i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-4 rounded-full bg-ember shrink-0" />
                {i}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-night/60">{TEACHES.closer}</p>
        </div>
      </section>

      <section className="bg-night/5 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h-md ">{MEMBERSHIP.scholarship.heading}</h2>
            <p className="mt-4 text-night/85">{MEMBERSHIP.scholarship.body}</p>
            <a href={MEMBERSHIP.scholarship.href || "/free"} className="btn btn-ghost-dark mt-6">
              {MEMBERSHIP.scholarship.button}
            </a>
          </div>
          <div>
            <h2 className="h-md ">{COACHING.heading}</h2>
            <p className="mt-4 text-night/85">{COACHING.body}</p>
            <Link href={applyHref} className="btn btn-night mt-6">
              {COACHING.button}
            </Link>
          </div>
        </div>
      </section>
    </>
    </>
  );
}
