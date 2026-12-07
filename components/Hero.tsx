import Link from "next/link";
import { HERO } from "@/content/story";
import { KIT } from "@/content/kit";
import { KIT_ART } from "@/components/Kit";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-20 pb-16 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      <div>
        <h1 className="text-[2.75rem] sm:text-6xl lg:text-8xl font-extrabold">
          <span className="block rise">{HERO.headline[0]}</span>
          <span className="block rise rise-2 text-slate">{HERO.headline[1]}</span>
        </h1>
        <p className="rise rise-3 mt-6 text-lg sm:text-xl text-ink/85 max-w-xl">
          {HERO.sub}
        </p>
        <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
          <Link href={HERO.primary.href} className="btn btn-amber">
            {HERO.primary.label}
          </Link>
          <Link href={HERO.secondary.href} className="btn btn-outline">
            {HERO.secondary.label}
          </Link>
        </div>
      </div>

      {/* The kit panel. On desktop it sits beside the headline. */}
      <aside
        aria-label="Everything you need"
        className="on-dark bg-iron text-bone rounded-xl p-6 sm:p-8"
      >
        <p className="text-bone/70 text-sm">Everything you need</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 text-amber">
          {KIT.items.map((item, i) => {
            const Art = KIT_ART[i];
            return (
              <li key={item.name}>
                <Art className="w-full max-w-[7.5rem] h-auto" />
                <p className="display mt-2 text-bone text-lg font-bold">
                  {item.name}
                </p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-bone/75 text-sm">{KIT.lead}</p>
      </aside>
    </section>
  );
}
