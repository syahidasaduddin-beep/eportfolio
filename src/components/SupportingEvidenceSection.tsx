import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Play,
  Printer,
  Smartphone,
  Target,
  Globe,
} from 'lucide-react';
import {
  SECTION_H_CISCO_LINK,
  SECTION_H_CV,
  SECTION_H_PROJECTS,
  SECTION_H_TRAINING,
} from '../data/part2Data';

export function SupportingEvidenceSection() {
  const webProject = SECTION_H_PROJECTS.find((p) => p.platform === 'web');
  const mobileProjects = SECTION_H_PROJECTS.filter((p) => p.platform === 'mobile');

  return (
    <section
      id="supporting-evidence"
      className="px-[5vw] py-16 md:py-24 bg-cream text-obsidian"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Main Section Header */}
        <div className="border-b border-obsidian/15 pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-2">
            Section H — Evidence, Projects &amp; Profile
          </p>
          <h2 className="font-display text-[clamp(34px,5.5vw,62px)] leading-[1.04] text-obsidian">
            Supporting Evidence &amp; References
          </h2>
          <p className="text-sm sm:text-base text-obsidian/75 max-w-2xl mt-3 leading-relaxed">
            Recommended training platforms, full video walkthroughs of personal and academic
            software projects, and my current curriculum vitae.
          </p>
        </div>

        {/* H.1 Training Opportunities */}
        <div>
          <div className="flex items-center gap-2 text-forest text-xs font-bold uppercase tracking-[0.18em] mb-2">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>H.1 — Learning Resources</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl text-obsidian mb-6">
            Training Opportunities
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-obsidian/15 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-obsidian text-mustard text-[11px] font-bold uppercase tracking-[0.16em]">
                    <th className="py-3.5 px-5">Training</th>
                    <th className="py-3.5 px-5">Skills to Develop</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-obsidian/10 text-sm">
                  {SECTION_H_TRAINING.map((item) => (
                    <tr key={item.training}>
                      <td className="py-4 px-5 font-bold text-obsidian">
                        {item.training}
                      </td>
                      <td className="py-4 px-5 text-obsidian/80">
                        {item.skillsToDevelop}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-5 bg-forest text-cream p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-mustard block mb-2">
                  Recommended Starting Point
                </span>
                <h4 className="font-display text-2xl text-cream leading-snug mb-3">
                  {SECTION_H_CISCO_LINK.title}
                </h4>
                <p className="text-sm text-cream/85 leading-relaxed mb-6">
                  {SECTION_H_CISCO_LINK.description}
                </p>
              </div>
              <a
                href={SECTION_H_CISCO_LINK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 bg-mustard text-obsidian px-5 py-3 text-sm font-bold hover:bg-cream transition-colors"
              >
                <span>Open Cisco Networking Academy</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* H.2 Personal Projects & Technical Evidence (Videos) */}
        <div id="projects-evidence">
          <div className="flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-[0.18em] mb-2">
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>H.2 — Video Demonstrations</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl text-obsidian mb-3">
            Personal Projects &amp; Technical Evidence
          </h3>
          <p className="text-sm text-obsidian/75 max-w-2xl mb-8 leading-relaxed">
            Interactive screen recordings demonstrating mobile and web systems built with
            Flutter, Firebase, SQLite, CodeIgniter 4, and MySQL.
          </p>

          {/* Featured Landscape Web System: KampusMart */}
          {webProject && (
            <article className="bg-obsidian text-cream mb-8 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-[#141414] flex flex-col">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-cream/10 text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70">
                    <span className="inline-flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-mustard" aria-hidden="true" />
                      Web System Walkthrough
                    </span>
                    <span className="text-mustard">{webProject.roman}.</span>
                  </div>
                  <div className="aspect-video w-full bg-black">
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      className="w-full h-full object-contain"
                      aria-label={`Demo video for ${webProject.title}`}
                    >
                      <source src={webProject.videoSrc} type="video/mp4" />
                      Your browser does not support embedded video playback.
                    </video>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-mustard block mb-2">
                      {webProject.roman}. {webProject.category}
                    </span>
                    <h4 className="font-display text-2xl sm:text-3xl text-cream leading-snug mb-4">
                      {webProject.title}
                    </h4>
                    <ul className="space-y-2.5 text-sm text-cream/85 leading-relaxed mb-6">
                      {webProject.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-mustard shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-cream/15 flex flex-wrap gap-2">
                    {webProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-bold bg-cream/10 text-mustard px-2.5 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Side-by-Side Portrait Mobile Apps: Recipe Matcher & EduPlan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mobileProjects.map((project, idx) => (
              <article
                key={project.id}
                className="bg-white border border-obsidian/15 flex flex-col overflow-hidden"
              >
                <div
                  className={`px-6 py-4 flex items-center justify-between gap-4 ${
                    idx === 0 ? 'bg-forest text-cream' : 'bg-terracotta text-cream'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-mustard">
                    <Smartphone className="w-4 h-4" aria-hidden="true" />
                    {project.roman}. {project.category}
                  </span>
                </div>

                <div className="p-6 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                  {/* Phone-proportioned Video Frame */}
                  <div className="sm:col-span-5 flex justify-center">
                    <div className="w-full max-w-[230px] aspect-[9/19] bg-obsidian rounded-2xl p-1.5 shadow-lg border border-obsidian/30 overflow-hidden">
                      <video
                        controls
                        preload="metadata"
                        playsInline
                        className="w-full h-full object-contain rounded-[11px] bg-black"
                        aria-label={`Demo video for ${project.title}`}
                      >
                        <source src={project.videoSrc} type="video/mp4" />
                        Your browser does not support embedded video playback.
                      </video>
                    </div>
                  </div>

                  {/* Description & Stack */}
                  <div className="sm:col-span-7 flex flex-col justify-between h-full">
                    <div>
                      <h4 className="font-display text-2xl text-obsidian leading-snug mb-3">
                        {project.title}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-obsidian/85 leading-relaxed mb-5">
                        {project.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-forest shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-obsidian/15 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-bold bg-cream text-obsidian border border-obsidian/15 px-2.5 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* H.3 Professional Profile and CV */}
        <div id="cv-section">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest mb-1">
                H.3 — Curriculum Vitae
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-obsidian">
                Professional Profile &amp; CV
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border border-obsidian text-obsidian px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-obsidian hover:text-cream transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print View</span>
              </button>
              <a
                href={SECTION_H_CV.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-mustard text-obsidian px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-obsidian hover:text-cream transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Full e-Portfolio PDF</span>
              </a>
            </div>
          </div>

          {/* Editorial Resume Sheet */}
          <div className="bg-white border-2 border-obsidian shadow-md overflow-hidden">
            {/* CV Header */}
            <div className="bg-forest text-cream p-7 sm:p-10">
              <h4 className="font-display text-[clamp(26px,4vw,42px)] leading-tight text-cream">
                {SECTION_H_CV.fullName}
              </h4>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs sm:text-sm text-cream/90">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-mustard shrink-0" aria-hidden="true" />
                  {SECTION_H_CV.contactLine}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-mustard shrink-0" aria-hidden="true" />
                  {SECTION_H_CV.phone}
                </span>
                <a
                  href={`mailto:${SECTION_H_CV.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-mustard transition-colors"
                >
                  <Mail className="w-4 h-4 text-mustard shrink-0" aria-hidden="true" />
                  {SECTION_H_CV.email}
                </a>
              </div>
            </div>

            {/* CV Body */}
            <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Main Column */}
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-2.5">
                    Summary
                  </h5>
                  <p className="text-sm sm:text-base text-obsidian/85 leading-relaxed">
                    {SECTION_H_CV.summary}
                  </p>
                </div>

                <div>
                  <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-4">
                    <Briefcase className="w-4 h-4" aria-hidden="true" />
                    <span>Experience</span>
                  </h5>
                  {SECTION_H_CV.experience.map((exp) => (
                    <div
                      key={exp.role}
                      className="pb-4 border-b border-obsidian/15 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                        <h6 className="font-display text-xl text-obsidian">
                          {exp.role}
                        </h6>
                        <span className="text-xs font-bold uppercase tracking-wider bg-cream px-2.5 py-1 text-forest">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-obsidian/65 uppercase tracking-wider mb-3">
                        {exp.employer}
                      </p>
                      <ul className="space-y-1.5 text-sm text-obsidian/85 leading-relaxed">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 bg-terracotta mt-2 shrink-0"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div>
                  <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-4">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>Education</span>
                  </h5>
                  <div className="space-y-4">
                    {SECTION_H_CV.education.map((edu) => (
                      <div
                        key={edu.title}
                        className="pb-4 border-b border-obsidian/15 last:border-b-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                          <h6 className="font-display text-lg text-obsidian leading-snug">
                            {edu.title}
                          </h6>
                          <span className="text-xs font-bold text-forest bg-cream px-2.5 py-1 whitespace-nowrap">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-sm text-obsidian/80">{edu.institution}</p>
                        <p className="text-xs font-bold uppercase tracking-wider text-terracotta mt-1">
                          {edu.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Side Column */}
              <div className="lg:col-span-5 space-y-8 lg:border-l lg:border-obsidian/15 lg:pl-8">
                <div className="bg-cream p-5 border border-obsidian/10">
                  <h5 className="text-xs font-bold uppercase tracking-[0.18em] text-forest mb-3">
                    CV Skills
                  </h5>
                  <ul className="space-y-2 text-sm font-medium text-obsidian">
                    {SECTION_H_CV.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-terracotta shrink-0"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-mustard text-obsidian p-6">
                  <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-obsidian/75 mb-2.5">
                    <Target className="w-4 h-4" aria-hidden="true" />
                    <span>Career Goals</span>
                  </h5>
                  <p className="text-sm leading-relaxed text-obsidian/90">
                    {SECTION_H_CV.careerGoals}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
