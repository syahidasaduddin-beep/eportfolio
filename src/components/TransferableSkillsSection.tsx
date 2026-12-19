import { ChevronLeft, ChevronRight, Code2, Database, Layers, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  IntegrationScreenshot,
  SECTION_E_COMPETENCY_GAPS,
  SECTION_E_INTEGRATION_SCREENSHOTS,
  SECTION_E_TRANSFERABLE_SKILLS,
} from '../data/part2Data';

const SKILL_ICONS = [Code2, Database, Layers];

function ScreenshotLightbox({
  screenshots,
  activeIndex,
  onClose,
  onNavigate,
}: {
  screenshots: IntegrationScreenshot[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const active = screenshots[activeIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % screenshots.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, onClose, onNavigate, screenshots.length]);

  if (!active) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-obsidian/92 flex flex-col justify-between p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-mustard">
            {active.label} · {active.stack}
          </span>
          <h3 id="lightbox-title" className="font-display text-xl sm:text-2xl text-cream mt-0.5">
            {active.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close screenshot viewer"
          className="w-10 h-10 bg-cream text-obsidian hover:bg-mustard flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex-1 min-h-0 flex items-center justify-center gap-3 sm:gap-6 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onNavigate((activeIndex - 1 + screenshots.length) % screenshots.length)}
          aria-label="Previous screenshot"
          className="w-10 h-10 bg-cream/10 hover:bg-mustard text-cream hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex-1 min-w-0 h-full max-h-[72vh] flex items-center justify-center bg-obsidian border border-cream/15 p-2">
          <img
            src={active.src}
            alt={active.title}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate((activeIndex + 1) % screenshots.length)}
          aria-label="Next screenshot"
          className="w-10 h-10 bg-cream/10 hover:bg-mustard text-cream hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <p
        className="max-w-3xl mx-auto text-center text-xs sm:text-sm text-cream/85 pt-4 leading-relaxed"
        onClick={(e) => e.stopPropagation()}
      >
        {active.caption}
      </p>
    </div>
  );
}

export function TransferableSkillsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openById = (id: string) => {
    const idx = SECTION_E_INTEGRATION_SCREENSHOTS.findIndex((s) => s.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      id="transferable-skills"
      className="bg-forest text-cream px-[5vw] py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-mustard mb-2">
            Section E — Skills &amp; Self-Assessment
          </p>
          <h2 className="font-display text-[clamp(34px,5.5vw,62px)] leading-[1.04] text-cream">
            Transferable Skills &amp; Competency Gaps
          </h2>
          <p className="text-sm sm:text-base text-cream/80 max-w-2xl mt-3 leading-relaxed">
            Mapping existing software development, database, and integration capabilities
            against core Systems Administration expectations to identify practical growth areas.
          </p>
        </div>

        {/* 1 & 2 Existing Transferable Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {SECTION_E_TRANSFERABLE_SKILLS.slice(0, 2).map((skill, idx) => {
            const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
            return (
              <article
                key={skill.number}
                className="bg-obsidian/45 border border-cream/15 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-display text-2xl text-mustard">
                    0{skill.number}
                  </span>
                  <div className="w-10 h-10 bg-mustard text-obsidian flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-display text-2xl text-cream mb-2.5">
                  {skill.title}
                </h3>
                <p className="text-sm text-cream/85 leading-relaxed">
                  {skill.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* 3. System Development and Integration + Attached PNG Evidence Gallery */}
        <article className="bg-cream text-obsidian p-6 sm:p-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-obsidian/15">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-terracotta text-xs font-bold uppercase tracking-[0.18em] mb-2">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Existing Skill 03 · Technical Evidence</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl text-obsidian mb-2">
                {SECTION_E_TRANSFERABLE_SKILLS[2].title}
              </h3>
              <p className="text-sm sm:text-base text-obsidian/80 leading-relaxed">
                {SECTION_E_TRANSFERABLE_SKILLS[2].description}
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider bg-obsidian text-mustard px-3 py-1.5 self-start md:self-auto shrink-0">
              Click any screenshot to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-7">
            {SECTION_E_INTEGRATION_SCREENSHOTS.map((shot, idx) => (
              <figure
                key={shot.id}
                className="group flex flex-col border border-obsidian/15 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-mustard focus-visible:outline-offset-2"
                >
                  <img
                    src={shot.src}
                    alt={shot.title}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute right-2.5 bottom-2.5 bg-obsidian/85 text-mustard px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    Inspect
                  </span>
                </button>
                <figcaption className="p-4 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                    {shot.label} · {shot.stack}
                  </span>
                  <h4 className="font-display text-xl text-obsidian mt-1 mb-1.5 leading-snug">
                    {shot.title}
                  </h4>
                  <p className="text-xs text-obsidian/75 leading-relaxed">
                    {shot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>

        {/* Competency Gap Matrix Table */}
        <div className="bg-obsidian text-cream p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-cream/15">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-mustard mb-1.5">
                Gap Analysis Matrix
              </p>
              <h3 className="font-display text-3xl text-cream">
                Competency Gaps &amp; Improvement Priorities
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="bg-mustard text-obsidian px-2.5 py-1 uppercase tracking-wider">
                Moderate Gap
              </span>
              <span className="bg-vermilion text-white px-2.5 py-1 uppercase tracking-wider">
                Major Gap
              </span>
            </div>
          </div>

          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-cream/20 text-[11px] font-bold uppercase tracking-[0.16em] text-mustard">
                  <th className="py-3.5 pr-4">Career Requirement</th>
                  <th className="py-3.5 px-4">My Current Capability</th>
                  <th className="py-3.5 px-4">Evidence</th>
                  <th className="py-3.5 px-4">Gap</th>
                  <th className="py-3.5 pl-4">Improvement Needed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream/10 text-sm">
                {SECTION_E_COMPETENCY_GAPS.map((row) => (
                  <tr key={row.requirement} className="align-top">
                    <td className="py-4 pr-4 font-display text-lg text-cream">
                      {row.requirement}
                    </td>
                    <td className="py-4 px-4 text-cream/90">
                      {row.currentCapability}
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-cream/80 text-xs leading-relaxed">
                        {row.evidenceSummary}
                      </p>
                      {row.evidenceImageIds && row.evidenceImageIds.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {row.evidenceImageIds.map((id) => {
                            const shot = SECTION_E_INTEGRATION_SCREENSHOTS.find(
                              (s) => s.id === id,
                            );
                            if (!shot) return null;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => openById(id)}
                                className="text-[11px] font-bold text-mustard underline decoration-mustard/50 underline-offset-2 hover:text-cream cursor-pointer"
                              >
                                View {shot.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 ${
                          row.gap === 'Major'
                            ? 'bg-vermilion text-white'
                            : 'bg-mustard text-obsidian'
                        }`}
                      >
                        {row.gap}
                      </span>
                    </td>
                    <td className="py-4 pl-4 text-cream/90 leading-relaxed max-w-[260px]">
                      {row.improvementNeeded}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {lightboxIndex !== null && (
        <ScreenshotLightbox
          screenshots={SECTION_E_INTEGRATION_SCREENSHOTS}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
