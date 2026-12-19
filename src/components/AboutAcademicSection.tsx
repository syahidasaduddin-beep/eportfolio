import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import portraitNight from '../assets/portrait-night.png';
import { PART_1_ACADEMIC } from '../data/part1Data';
import { PROFILE } from '../data/profile';

export function AboutAcademicSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div id="about">
      {/* Cream Editorial About Section */}
      <section className="px-[5vw] py-16 md:py-24 bg-cream text-obsidian">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Bio Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-3">
              Section A — Background, Interests &amp; Direction
            </p>
            <h2 className="font-display text-[clamp(48px,7.5vw,92px)] leading-[1.02] tracking-tight text-obsidian mb-6">
              Hello,
              <br />
              I&rsquo;m {PROFILE.shortName}!
            </h2>

            <p className="text-base md:text-lg leading-relaxed text-obsidian/85 max-w-xl mb-8">
              {PART_1_ACADEMIC.introParagraph}
            </p>

            {/* Computing Areas of Interest */}
            <div className="mb-8 max-w-xl">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-forest mb-3">
                Computing Areas That Interest Me
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PART_1_ACADEMIC.computingInterests.map((area) => (
                  <div
                    key={area.name}
                    className="border border-obsidian/15 bg-white/50 p-3.5"
                  >
                    <div className="font-display text-lg text-obsidian leading-snug mb-1">
                      {area.name}
                    </div>
                    <p className="text-xs text-obsidian/75 leading-relaxed">
                      {area.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#exploration"
                className="inline-flex items-center gap-2 bg-vermilion text-white px-5 py-3 rounded-full text-sm font-bold hover:bg-obsidian transition-colors"
              >
                Explore Career Paths
              </a>
            </div>
          </div>

          {/* Right Portrait + Obsidian Contact Card */}
          <div className="lg:col-span-5">
            <div className="relative max-w-[420px] mx-auto">
              <div className="relative">
                <img
                  src={portraitNight}
                  alt="Syahid Asaduddin night portrait"
                  className="w-full h-auto block"
                />
                <span className="hidden sm:inline-block absolute -left-3 top-[52%] bg-mustard text-obsidian px-4 py-2 rounded-full text-xs font-bold shadow-md">
                  STPM 3.67 CGPA
                </span>
                <span className="hidden sm:inline-block absolute -right-3 top-[70%] bg-mustard text-obsidian px-4 py-2 rounded-full text-xs font-bold shadow-md">
                  {PROFILE.nationality}
                </span>
              </div>

              <div className="bg-obsidian text-cream p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl text-mustard">Contact</h3>
                  <span className="text-xs uppercase tracking-[0.16em] text-cream/65">
                    {PROFILE.nationality}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-cream/90">
                  <MapPin className="w-4 h-4 text-mustard shrink-0" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-cream/90">
                  <Phone className="w-4 h-4 text-mustard shrink-0" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-sm text-cream/90">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-2.5 hover:text-mustard transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 text-mustard shrink-0" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 text-xs font-bold bg-cream/10 hover:bg-mustard hover:text-obsidian text-cream px-2.5 py-1 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Forest Education & Technical Skills Band */}
      <section className="bg-forest text-cream px-[5vw] py-16 md:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Education Timeline */}
          <div>
            <h2 className="font-display text-[clamp(34px,5vw,56px)] text-mustard mb-6 leading-tight">
              Education
            </h2>
            <div className="space-y-6">
              {PART_1_ACADEMIC.education.map((edu) => (
                <div
                  key={edu.qualification}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 pb-5 border-b border-cream/15 last:border-b-0"
                >
                  <div className="font-display text-2xl text-cream min-w-[100px] shrink-0">
                    {edu.period}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-bold text-base text-cream">
                        {edu.qualification}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider bg-mustard text-obsidian px-2 py-0.5">
                        {edu.highlight}
                      </span>
                    </div>
                    <p className="text-sm text-cream/80 mt-1">{edu.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Grid */}
          <div>
            <h2 className="font-display text-[clamp(34px,5vw,56px)] text-mustard mb-6 leading-tight">
              Technical Skills
            </h2>
            <p className="text-sm text-cream/80 mb-5 leading-relaxed">
              Core development tools, backend environments, and visual design software applied
              across coursework and personal builds:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PART_1_ACADEMIC.technicalSkills.map((skill) => (
                <div
                  key={skill}
                  className="bg-obsidian text-cream px-4 py-3 text-sm font-medium border border-cream/10"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mustard Inset Highlight Box: Personal Skills & Work Direction */}
      <div className="px-[5vw] -mt-4 md:-mt-6 pb-12">
        <section className="max-w-6xl mx-auto bg-mustard text-obsidian p-7 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-obsidian/70 mb-2">
                Personal Strengths
              </p>
              <h2 className="font-display text-[clamp(30px,4vw,46px)] leading-tight text-obsidian mb-5">
                Personal Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PART_1_ACADEMIC.personalSkills.map((skill) => (
                  <div
                    key={skill}
                    className="bg-obsidian text-cream px-3.5 py-2.5 text-sm font-medium"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-obsidian/20 lg:pl-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-obsidian/70 mb-2">
                Career Direction
              </p>
              <h2 className="font-display text-[clamp(30px,4vw,46px)] leading-tight text-obsidian mb-5">
                Type of Work That Interests Me
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {PART_1_ACADEMIC.workInterests.map((work, idx) => (
                  <div
                    key={work.name}
                    className="bg-cream/85 text-obsidian p-4 border border-obsidian/15"
                  >
                    <span className="font-display text-lg text-terracotta block mb-1">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl text-obsidian mb-1.5">
                      {work.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-obsidian/80">
                      {work.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
