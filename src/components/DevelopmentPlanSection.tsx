import { Calendar, CheckCircle2, Target } from 'lucide-react';
import { useState } from 'react';
import {
  DevelopmentGoal,
  SECTION_F_GOALS,
  SECTION_F_PLAN_INTRO,
  SECTION_F_TIMELINE_PHASES,
} from '../data/part2Data';

type FilterKey = 'all' | DevelopmentGoal['phaseKey'];

const PHASE_FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Goals (10)' },
  { key: '1-3', label: '3 months' },
  { key: '3-6', label: '3–6 months' },
  { key: '6-9', label: '6–9 months' },
  { key: '6-12', label: '6–12 months' },
  { key: '9-12', label: '9–12 months' },
  { key: '12-18', label: '12–18 months' },
  { key: 'ongoing', label: 'Ongoing' },
];

export function DevelopmentPlanSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleGoals =
    activeFilter === 'all'
      ? SECTION_F_GOALS
      : SECTION_F_GOALS.filter((g) => g.phaseKey === activeFilter);

  return (
    <section
      id="development-plan"
      className="px-[5vw] py-16 md:py-24 bg-cream text-obsidian"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-2">
              Section F — Action Roadmap
            </p>
            <h2 className="font-display text-[clamp(34px,5.5vw,62px)] leading-[1.04] text-obsidian">
              Personal Career Development Plan
            </h2>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-mustard text-obsidian p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-obsidian/75 mb-2">
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Strategic Focus</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-obsidian/90">
                {SECTION_F_PLAN_INTRO}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Timeline Filter */}
        <div
          role="group"
          aria-label="Filter career development goals by timeline"
          className="flex flex-wrap gap-2 mb-6"
        >
          {PHASE_FILTERS.map((filter) => {
            const active = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                aria-pressed={active}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? 'bg-obsidian text-mustard border-obsidian'
                    : 'bg-white text-obsidian border-obsidian/20 hover:border-obsidian'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* 10-Goal Action Plan Table */}
        <div className="bg-white border border-obsidian/15 overflow-x-auto mb-14">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-obsidian text-mustard text-[11px] font-bold uppercase tracking-[0.16em]">
                <th className="py-4 px-5 w-[22%]">Goal</th>
                <th className="py-4 px-5 w-[38%]">Action</th>
                <th className="py-4 px-5 w-[26%]">Expected Evidence</th>
                <th className="py-4 px-5 w-[14%]">Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-obsidian/10 text-sm">
              {visibleGoals.map((row) => (
                <tr key={row.id} className="align-top hover:bg-cream/40 transition-colors">
                  <td className="py-4 px-5 font-display text-lg text-obsidian leading-snug">
                    {row.goal}
                  </td>
                  <td className="py-4 px-5 text-obsidian/85 leading-relaxed">
                    {row.action}
                  </td>
                  <td className="py-4 px-5 text-obsidian/80 leading-relaxed">
                    {row.expectedEvidence}
                  </td>
                  <td className="py-4 px-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-cream text-forest border border-forest/25 px-2.5 py-1 whitespace-nowrap">
                      <Calendar className="w-3 h-3" aria-hidden="true" />
                      {row.timeline}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 5-Phase Timeline Overview */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest mb-1">
                18-Month Progression
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-obsidian">
                Timeline Overview
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {SECTION_F_TIMELINE_PHASES.map((phase, idx) => {
              const headerTone =
                idx % 3 === 0
                  ? 'bg-forest text-cream'
                  : idx % 3 === 1
                    ? 'bg-terracotta text-cream'
                    : 'bg-obsidian text-cream';
              return (
                <article
                  key={phase.phase}
                  className="border border-obsidian/15 bg-white flex flex-col"
                >
                  <div className={`${headerTone} p-4`}>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="font-display text-2xl text-mustard">
                        {phase.phase}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cream/85">
                        {phase.range}
                      </span>
                    </div>
                    <h4 className="font-display text-xl text-cream leading-snug">
                      {phase.title}
                    </h4>
                  </div>

                  <ul className="p-4 space-y-2.5 text-xs text-obsidian/85 leading-relaxed flex-1">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-forest shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
