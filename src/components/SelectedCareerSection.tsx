import { Activity, KeyRound, Lock, Server, ShieldAlert } from 'lucide-react';
import { PART_1_SELECTED_CAREER } from '../data/part1Data';

const RELEVANCE_ICONS = [ShieldAlert, KeyRound, Activity];

export function SelectedCareerSection() {
  return (
    <section
      id="selected-career"
      className="bg-forest text-cream px-[5vw] py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Definition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-cream/20">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mustard mb-2">
              Section C — Preferred Career Pathway
            </p>
            <h2 className="font-display text-[clamp(36px,5.5vw,66px)] leading-[1.02] text-cream">
              {PART_1_SELECTED_CAREER.pathwayTitle}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-obsidian/45 border border-cream/15 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-mustard text-xs font-bold uppercase tracking-[0.16em] mb-2">
                <Server className="w-4 h-4" aria-hidden="true" />
                <span>Role Overview</span>
              </div>
              <p className="text-sm sm:text-base text-cream/90 leading-relaxed">
                {PART_1_SELECTED_CAREER.roleDefinition}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Personal Alignment Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-10">
          <article className="bg-cream text-obsidian p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta block mb-2">
                Motivation
              </span>
              <h3 className="font-display text-2xl text-obsidian mb-3">
                Why I Selected This Career
              </h3>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                {PART_1_SELECTED_CAREER.whySelected}
              </p>
            </div>
          </article>

          <article className="bg-terracotta text-cream p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mustard block mb-2">
                Curiosity &amp; Problem Solving
              </span>
              <h3 className="font-display text-2xl text-cream mb-3">
                Relation to My Interests
              </h3>
              <p className="text-sm text-cream/95 leading-relaxed">
                {PART_1_SELECTED_CAREER.relationToInterests}
              </p>
            </div>
          </article>

          <article className="bg-obsidian text-cream p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-mustard block mb-2">
                Academic Foundation
              </span>
              <h3 className="font-display text-2xl text-cream mb-3">
                Relation to My Background
              </h3>
              <p className="text-sm text-cream/90 leading-relaxed mb-4">
                {PART_1_SELECTED_CAREER.relationToBackground}
              </p>
            </div>
            <div className="pt-3 border-t border-cream/15 flex flex-wrap gap-2">
              {PART_1_SELECTED_CAREER.supportingToolsFromBackground.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-bold bg-cream/10 text-mustard px-2.5 py-1"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        </div>

        {/* Network Security Relevance & Security Responsibilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          {/* Where Network Security Is Relevant */}
          <div className="lg:col-span-6 bg-cream text-obsidian p-7 sm:p-8">
            <div className="flex items-center gap-2 text-forest text-xs font-bold uppercase tracking-[0.18em] mb-2">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Network Security Integration</span>
            </div>
            <h3 className="font-display text-3xl text-obsidian mb-6">
              Where Network Security Applies
            </h3>

            <div className="space-y-5">
              {PART_1_SELECTED_CAREER.networkSecurityRelevance.map((point, index) => {
                const Icon = RELEVANCE_ICONS[index % RELEVANCE_ICONS.length];
                return (
                  <div
                    key={point.title}
                    className="flex items-start gap-4 pb-5 border-b border-obsidian/15 last:border-b-0 last:pb-0"
                  >
                    <div className="w-10 h-10 bg-forest text-mustard flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-display text-xl text-obsidian mb-1">
                        {point.title}
                      </h4>
                      <p className="text-sm text-obsidian/80 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Security Responsibilities */}
          <div className="lg:col-span-6 bg-mustard text-obsidian p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-obsidian/70 mb-2">
              Operational Protection
            </p>
            <h3 className="font-display text-3xl text-obsidian mb-6">
              Security Responsibilities Involved
            </h3>

            <div className="space-y-4">
              {PART_1_SELECTED_CAREER.securityResponsibilities.map((item) => (
                <div
                  key={item.number}
                  className="bg-obsidian text-cream p-5 flex items-start gap-4"
                >
                  <span className="font-display text-2xl text-mustard leading-none shrink-0 pt-0.5">
                    {item.number}
                  </span>
                  <div>
                    <h4 className="font-display text-xl text-cream mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-cream/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
