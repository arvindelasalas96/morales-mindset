import { FAQ } from "@/content/faq";
import { Lines } from "@/components/Reveal";

export default function Faq() {
  return (
    <section className="px-6 sm:px-10 py-24 sm:py-32 grid gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <Lines as="h2" className="h-lg" lines={["Things people", "ask me first"]} />
        <svg viewBox="0 0 64 40" className="w-16 text-ember mt-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="22" cy="20" r="14" />
          <circle cx="42" cy="20" r="14" />
        </svg>
      </div>
      <ul className="grid gap-3">
        {FAQ.map((f) => (
          <li key={f.q}>
            <details className="card-sm bg-bone border border-night/10 group">
              <summary className="flex items-center justify-between gap-6 px-6 py-5 font-medium text-lg">
                {f.q}
                <span className="plus text-xl leading-none" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 text-night/80 max-w-none">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
