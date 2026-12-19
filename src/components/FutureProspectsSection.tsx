import { Cloud, Cpu, Sparkles } from 'lucide-react';
import { PART_1_FUTURE_PROSPECTS } from '../data/part1Data';

const DEV_ICONS = [Cpu, Cloud];

export function FutureProspectsSection() {
  return (
    <section
      id="future-prospects"
      className="px-[5vw] py-16 md:py-24 bg-cream text-obsidian"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-2">
            Section D — Looking Ahead
          </p>
          <h2 className="font-display text-[clamp(34px,5.5vw,62px)] leading-[1.05] text-obsidian">
            Future Prospects &amp; Emerging Developments
          </h2>
          <p className="text-sm sm:text-base text-obsidian/75 max-w-2xl mt-3 leading-relaxed">
            How artificial intelligence automation and cloud-native infrastructure are
            reshaping Systems Administration and the defensive capabilities required next.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PART_1_FUTURE_PROSPECTS.map((dev, index) => {
            const Icon = DEV_ICONS[index % DEV_ICONS.length];
            const isFirst = index === 0;
            return (
              <article
                key={dev.id}
                className="bg-white border border-obsidian/15 flex flex-col justify-between"
              >
                <div
                  className={`p-6 sm:p-8 ${
                    isFirst ? 'bg-terracotta text-cream' : 'bg-obsidian text-cream'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-display text-3xl text-mustard">
                      {dev.number}
                    </span>
                    <div className="w-10 h-10 bg-cream/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-mustard" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl leading-tight text-cream">
                    {dev.title}
                  </h3>
                </div>

                <div className="p-6 sm:p-8 space-y-7 flex-1">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-forest mb-3">
                      (a) How This May Change My Career
                    </h4>
                    <ul className="space-y-2.5 text-sm text-obsidian/85 leading-relaxed">
                      {dev.howItChangesCareer.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-terracotta mt-2 shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-obsidian/15">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-terracotta mb-3">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>(b) New Security Knowledge &amp; Skills Needed</span>
                    </h4>
                    <ul className="space-y-2.5 text-sm text-obsidian/85 leading-relaxed">
                      {dev.newSkillsNeeded.map((skill) => (
                        <li key={skill} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-forest mt-2 shrink-0"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
