import { FAQ } from "@/content/faq";
import { Lines } from "@/components/Reveal";

export default function Faq() {
  return (
    <section className="px-6 sm:px-10 py-20 sm:py-28 grid gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <Lines as="h2" className="h-lg" lines={["Things people", "ask me first"]} />
      </div>
      <ul className="hairline border-y border-night/12">
        {FAQ.map((f) => (
          <li key={f.q}>
            <details className="group">
              <summary className="flex items-center justify-between gap-6 py-5 font-medium text-lg">
                {f.q}
                <span className="plus text-xl leading-none text-ember" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-6 text-night/80 max-w-none">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
