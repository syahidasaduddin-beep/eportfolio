import { ArrowRight, Award, Briefcase, Building2, CheckCircle2, Layers, Shield, UserCheck } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { CareerPathway, PART_1_CAREER_EXPLORATION } from '../data/part1Data';

const TONE_CLASSES: Record<CareerPathway['cardTone'], string> = {
  forest: 'bg-forest text-cream',
  terracotta: 'bg-terracotta text-cream',
  obsidian: 'bg-obsidian text-cream',
};

function CareerDossier({ career }: { career: CareerPathway }) {
  return (
    <div className="bg-white border border-obsidian/15 p-6 sm:p-9 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-obsidian/15">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta block mb-1.5">
            Security Career Pathway Dossier
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-obsidian">
            {career.title}
          </h3>
          <p className="text-sm text-obsidian/75 mt-1">{career.subtitle}</p>
        </div>

        <div className="text-xs font-bold uppercase tracking-[0.14em] bg-mustard text-obsidian px-3 py-1.5 self-start md:self-auto">
          7 Core Dimensions
        </div>
      </div>

      {/* 6 Structured Dimension Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-7">
        <div className="bg-cream/65 p-5 border border-obsidian/10">
          <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-[0.15em] mb-3">
            <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Main Responsibilities</span>
          </div>
          <ul className="space-y-2 text-sm text-obsidian/90 leading-relaxed">
            {career.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-cream/65 p-5 border border-obsidian/10">
          <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-[0.15em] mb-3">
            <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Technical Skills</span>
          </div>
          <ul className="space-y-2 text-sm text-obsidian/90 leading-relaxed">
            {career.technicalSkills.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-cream/65 p-5 border border-obsidian/10">
          <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-[0.15em] mb-3">
            <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Personal &amp; Professional Skills</span>
          </div>
          <ul className="space-y-2 text-sm text-obsidian/90 leading-relaxed">
            {career.personalSkills.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-obsidian shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-cream/65 p-5 border border-obsidian/10">
          <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-[0.15em] mb-3">
            <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Qualifications &amp; Certifications</span>
          </div>
          <ul className="space-y-2 text-sm text-obsidian/90 leading-relaxed">
            {career.qualifications.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-cream/65 p-5 border border-obsidian/10">
          <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-[0.15em] mb-3">
            <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Possible Industries</span>
          </div>
          <ul className="space-y-2 text-sm text-obsidian/90 leading-relaxed">
            {career.industries.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-obsidian text-cream p-5">
          <div className="flex items-center gap-2 text-mustard font-bold text-xs uppercase tracking-[0.15em] mb-3">
            <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Career Progression</span>
          </div>
          <ol className="space-y-2 text-sm">
            {career.progression.map((stage, index) => (
              <li key={stage} className="flex items-center gap-2.5">
                <span className="font-display text-mustard text-base min-w-[20px]">
                  {index + 1}.
                </span>
                <span className="text-cream/95 leading-snug">{stage}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function CareerComparisonTable({
  careers,
  onSelectCareer,
}: {
  careers: CareerPathway[];
  onSelectCareer: (id: string) => void;
}) {
  const rows: {
    label: string;
    render: (career: CareerPathway) => ReactNode;
  }[] = [
    {
      label: 'Main Responsibilities',
      render: (c) => (
        <ul className="space-y-1.5">
          {c.responsibilities.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Technical Skills',
      render: (c) => (
        <ul className="space-y-1.5">
          {c.technicalSkills.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Personal & Professional Skills',
      render: (c) => (
        <ul className="space-y-1.5">
          {c.personalSkills.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-obsidian shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Qualifications & Certifications',
      render: (c) => (
        <ul className="space-y-1.5">
          {c.qualifications.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Possible Industries',
      render: (c) => (
        <ul className="space-y-1.5">
          {c.industries.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: 'Career Progression',
      render: (c) => (
        <ol className="space-y-1.5">
          {c.progression.map((stage, idx) => (
            <li key={stage} className="flex items-start gap-1.5">
              <span className="font-bold text-terracotta shrink-0">{idx + 1}.</span>
              <span>{stage}</span>
            </li>
          ))}
        </ol>
      ),
    },
  ];

  return (
    <div className="bg-white border-2 border-obsidian shadow-sm overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[820px]">
        <thead>
          <tr>
            <th className="w-[18%] p-5 bg-cream border-b-2 border-r border-obsidian/15 text-xs font-bold uppercase tracking-[0.16em] text-obsidian/70 align-bottom">
              Dimension
            </th>
            {careers.map((career, idx) => (
              <th
                key={career.id}
                className={`w-[27.3%] p-5 border-b-2 border-obsidian/15 align-top ${TONE_CLASSES[career.cardTone]}`}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-mustard block mb-1">
                  Pathway 0{idx + 1}
                </span>
                <div className="font-display text-xl text-cream leading-snug">
                  {career.title}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCareer(career.id)}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-mustard hover:text-cream underline underline-offset-4 cursor-pointer"
                >
                  Open full dossier
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-obsidian/15 text-xs sm:text-sm text-obsidian/88 leading-relaxed">
          {rows.map((row) => (
            <tr key={row.label} className="align-top">
              <th
                scope="row"
                className="p-4 sm:p-5 bg-cream/65 border-r border-obsidian/15 font-display text-base text-obsidian font-normal"
              >
                {row.label}
              </th>
              {careers.map((career) => (
                <td key={career.id} className="p-4 sm:p-5 border-r border-obsidian/10 last:border-r-0">
                  {row.render(career)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CareerExplorationSection() {
  const [selectedId, setSelectedId] = useState<string>(PART_1_CAREER_EXPLORATION[0].id);
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused');

  const activeCareer =
    PART_1_CAREER_EXPLORATION.find((c) => c.id === selectedId) ??
    PART_1_CAREER_EXPLORATION[0];

  return (
    <section id="exploration" className="px-[5vw] py-16 md:py-24 bg-cream text-obsidian">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-2">
              Section B — Career Exploration
            </p>
            <h2 className="font-display text-[clamp(34px,5.5vw,62px)] leading-[1.05] text-obsidian">
              Security Career Pathways
            </h2>
            <p className="text-sm sm:text-base text-obsidian/75 max-w-2xl mt-3 leading-relaxed">
              An exploration of three core security-related computing pathways—comparing
              day-to-day responsibilities, technical toolkits, certifications, industries, and
              long-term career progression.
            </p>
          </div>

          <div
            role="group"
            aria-label="Career view mode"
            className="inline-flex border border-obsidian bg-white self-start shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('focused')}
              aria-pressed={viewMode === 'focused'}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                viewMode === 'focused'
                  ? 'bg-obsidian text-cream'
                  : 'text-obsidian hover:bg-cream'
              }`}
            >
              Interactive View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              aria-pressed={viewMode === 'all'}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                viewMode === 'all'
                  ? 'bg-obsidian text-cream'
                  : 'text-obsidian hover:bg-cream'
              }`}
            >
              Compare All (3)
            </button>
          </div>
        </div>

        {viewMode === 'focused' ? (
          <>
            {/* 3 Signature Color-Blocked Selector Cards matching the reference layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {PART_1_CAREER_EXPLORATION.map((career, idx) => {
                const isSelected = career.id === selectedId;
                return (
                  <button
                    key={career.id}
                    type="button"
                    onClick={() => setSelectedId(career.id)}
                    aria-pressed={isSelected}
                    className={`${TONE_CLASSES[career.cardTone]} text-left p-6 min-h-[210px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-mustard focus-visible:outline-offset-2 ${
                      isSelected ? 'ring-4 ring-mustard' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-mustard">
                        Pathway 0{idx + 1}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected ? 'text-mustard translate-x-1' : 'text-cream/70'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-8">
                      <h3 className="font-display text-2xl sm:text-[26px] leading-tight text-cream">
                        {career.title}
                      </h3>
                      <p className="text-xs text-cream/80 mt-2 leading-relaxed">
                        {career.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <CareerDossier career={activeCareer} />
          </>
        ) : (
          <CareerComparisonTable
            careers={PART_1_CAREER_EXPLORATION}
            onSelectCareer={(id) => {
              setSelectedId(id);
              setViewMode('focused');
            }}
          />
        )}
      </div>
    </section>
  );
}
