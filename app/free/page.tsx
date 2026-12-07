import type { Metadata } from "next";
import FreeForm from "@/components/FreeForm";
import { FREE } from "@/content/membership";
import { KIT } from "@/content/kit";
import { KIT_ART } from "@/components/Kit";

export const metadata: Metadata = {
  title: "Free routine",
  description: "The full daily routine, exactly as Will does it. Ten minutes. Free.",
};

export default function FreePage() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 sm:pt-20 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <div>
        <div className="pipe" />
        <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold max-w-2xl">{FREE.heading}</h1>
        <p className="mt-5 text-lg text-ink/85">{FREE.body}</p>
        <div className="mt-8">
          <FreeForm />
        </div>
        <p className="mt-6 text-sm text-slate max-w-md">
          One email with the routine. After that, only what I&apos;d send a friend.
        </p>
      </div>
      <aside className="on-dark bg-iron text-bone rounded-xl p-6 sm:p-8">
        <p className="text-bone/70 text-sm">Have these ready</p>
        <ul className="mt-4 grid grid-cols-2 gap-6 text-amber">
          {KIT.items.map((item, i) => {
            const Art = KIT_ART[i];
            return (
              <li key={item.name}>
                <Art className="w-full max-w-[7.5rem] h-auto" />
                <p className="display mt-2 text-bone text-lg font-bold">{item.name}</p>
                <p className="text-bone/70 text-sm">{item.note}</p>
              </li>
            );
          })}
        </ul>
      </aside>
    </section>
  );
}
