import Quiz from "@/components/Quiz";
import { Lines } from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section className="px-[var(--frame)] pb-[var(--frame)]">
      <div className="on-dark card bg-night text-bone min-h-[80svh] relative flex items-end p-6 sm:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(100%_80%_at_60%_30%,#163431_0%,#041514_65%)]" aria-hidden="true" />
        <div className="grain-local" aria-hidden="true" />
        <p className="absolute top-6 right-6 text-xs text-bone/45">Photo slot: Will with people he coaches.</p>
        <div className="relative grid gap-8 lg:grid-cols-2 w-full items-end">
          <div>
            <Lines as="h2" className="h-xl" lines={["Ready to take", "your body back?"]} />
            <p className="mt-4 text-bone/80">The first step is the hardest, and the strongest.</p>
          </div>
          <Quiz className="lg:justify-self-end w-full max-w-md" />
        </div>
      </div>
    </section>
  );
}
