import Link from "next/link";
import { NAV, SITE_NAME, SOCIAL } from "@/content/links";

export default function Footer() {
  return (
    <footer className="on-dark bg-iron text-bone mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-2xl font-bold">{SITE_NAME}</p>
          <p className="mt-3 text-bone/75 max-w-sm">
            A daily joint-by-joint practice from Omaha, Nebraska. I&apos;m no
            different than you.
          </p>
        </div>
        <div>
          <p className="font-medium mb-3">Pages</p>
          <ul className="space-y-2 text-bone/80">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-bone">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/free" className="hover:text-bone">
                Free routine
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium mb-3">Follow</p>
          {SOCIAL.length === 0 ? (
            <p className="text-bone/60 text-sm">Links coming soon.</p>
          ) : (
            <ul className="space-y-2 text-bone/80">
              {SOCIAL.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="hover:text-bone" rel="noopener">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-bone/15">
        <p className="mx-auto max-w-6xl px-5 sm:px-8 py-5 text-sm text-bone/60">
          &copy; {new Date().getFullYear()} Will Morales. Use difficulty in
          your favor.
        </p>
      </div>
    </footer>
  );
}
