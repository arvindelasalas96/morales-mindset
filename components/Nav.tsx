import Link from "next/link";
import { NAV, SITE_NAME } from "@/content/links";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-chalk/95 border-b border-ink/10">
      <nav
        aria-label="Main"
        className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="display text-lg sm:text-xl font-bold tracking-tight"
        >
          {SITE_NAME}
        </Link>
        <ul className="flex items-center gap-4 sm:gap-7 text-[0.95rem]">
          {NAV.map((item) => (
            <li key={item.href} className="hidden sm:block">
              <Link
                href={item.href}
                className="hover:text-slate transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/free" className="btn btn-amber !min-h-10 !py-2 !px-4">
              Free routine
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
