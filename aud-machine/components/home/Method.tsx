import { fiveE } from "@/lib/content";

// The 5E framework is a real sequence, so numbering fits here.
export default function Method() {
  return (
    <section className="bg-transparent">
      <div className="aud-shell py-20">
        <h2 className="text-3xl sm:text-4xl">How every lesson works</h2>
        <p className="mt-4 max-w-2xl text-lg">
          We teach with the 5E framework, so students discover ideas first and
          then build with them.
        </p>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          {/* the track connecting the steps */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[22px] top-0 w-3 bg-lime md:bottom-auto md:left-0 md:right-0 md:top-[22px] md:h-3 md:w-auto"
          />
          {fiveE.map((step, i) => (
            <li key={step.name} className="relative pl-16 md:pl-0 md:pt-16">
              <span className="absolute left-0 top-0 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-navy/20 bg-cream font-heading text-xl text-navy shadow-sm md:h-14 md:w-14">
                {i + 1}
              </span>
              <div className="ios-gloss-card h-full rounded-2xl border border-navy/12 p-4">
                <h3 className="text-xl">{step.name}</h3>
                <p className="mt-2 text-navy/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
