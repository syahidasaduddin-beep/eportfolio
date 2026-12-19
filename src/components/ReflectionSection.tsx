import { SECTION_G_REFLECTIONS } from '../data/part2Data';

export function ReflectionSection() {
  return (
    <section
      id="reflection"
      className="bg-terracotta text-cream px-[5vw] py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-cream/25">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mustard mb-2">
              Section G — Synthesis &amp; Growth
            </p>
            <h2 className="font-display text-[clamp(34px,5.5vw,62px)] leading-[1.04] text-cream">
              Personal Reflection
            </h2>
          </div>
          <p className="text-sm sm:text-base text-cream/90 max-w-md leading-relaxed">
            Reflections on Systems Administration, network security responsibilities,
            transferable strengths, and my first committed steps forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTION_G_REFLECTIONS.map((entry) => (
            <article
              key={entry.number}
              className="bg-cream text-obsidian p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-obsidian/15">
                  <span className="font-display text-2xl text-terracotta">
                    {entry.number}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest text-right">
                    {entry.topic}
                  </span>
                </div>
                <p className="text-sm text-obsidian/88 leading-relaxed">
                  {entry.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
