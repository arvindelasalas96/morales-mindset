import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Members",
  description: "The member portal for Morales Mindset Daily.",
};

// Stub until the portal ships (Supabase auth + Stripe). See CLAUDE.md.
export default function MembersPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-20 pb-10">
      <div className="pipe" />
      <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold max-w-2xl">
        Today&apos;s routine lives here.
      </h1>
      <p className="mt-5 text-lg text-ink/85 max-w-xl">
        The member portal is being built. Members will sign in here to get
        today&apos;s routine and the full library, joint by joint.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/free" className="btn btn-amber">
          Start with the free routine
        </Link>
        <Link href="/membership" className="btn btn-outline">
          See the membership
        </Link>
      </div>
    </section>
  );
}
