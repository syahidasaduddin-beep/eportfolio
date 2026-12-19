import portraitHero from '../assets/portrait-hero.jpg';
import { PROFILE } from '../data/profile';
import { Navbar } from './Navbar';

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  return (
    <header
      id="top"
      className="bg-forest text-cream relative overflow-hidden"
    >
      <Navbar onOpenContact={onOpenContact} />

      {/* Oversized Editorial Headline Lockup matching the reference poster aesthetic */}
      <div className="px-[5vw] pt-2 md:pt-4 relative z-20 select-none">
        <h1 className="font-display text-[clamp(52px,13.5vw,184px)] leading-[0.88] tracking-[-0.02em]">
          <span className="block text-cream">PORTFOLIO</span>
          <span aria-hidden="true" className="block portfolio-outline leading-[0.8]">
            PORTFOLIO
          </span>
          <span aria-hidden="true" className="block portfolio-outline leading-[0.8]">
            PORTFOLIO
          </span>
        </h1>
      </div>

      {/* Stage area with overlapping terracotta photo column and obsidian ground bar */}
      <div className="relative min-h-[340px] sm:min-h-[400px] md:h-[clamp(360px,46vw,520px)] -mt-[2vw]">
        {/* Obsidian bottom bar */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 bottom-0 h-[30%] bg-obsidian z-0"
        />

        {/* Sparkle accent */}
        <span
          aria-hidden="true"
          className="text-mustard text-2xl sm:text-3xl md:text-4xl absolute left-[3.5vw] top-[16%] z-20 select-none"
        >
          ✦
        </span>

        {/* Terracotta portrait frame */}
        <div className="relative md:absolute left-[8vw] top-0 w-[68vw] max-w-[380px] sm:w-[44vw] md:w-[clamp(220px,33vw,380px)] h-[320px] sm:h-[380px] md:h-full bg-terracotta overflow-hidden z-10 shadow-2xl">
          <img
            src={portraitHero}
            alt="Portrait of Syahid Asaduddin"
            className="w-full h-full object-cover object-[center_22%]"
          />
        </div>

        {/* Metadata block positioned alongside portrait on desktop, below on mobile */}
        <div className="relative md:absolute md:left-[calc(8vw+clamp(240px,37vw,420px))] md:top-[12%] px-[5vw] md:px-0 pt-6 pb-20 md:py-0 z-20 max-w-xl">
          <p className="text-xs uppercase tracking-[0.18em] text-mustard font-bold mb-3">
            Sections A–H — Complete e-Portfolio
          </p>
          <dl className="space-y-1.5 text-sm sm:text-base md:text-[clamp(15px,1.7vw,21px)] leading-relaxed text-cream">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold text-mustard">TRACK:</dt>
              <dd>{PROFILE.preferredPathway}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold text-mustard">BASE:</dt>
              <dd>{PROFILE.currentRole}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold text-mustard">LOC:</dt>
              <dd>{PROFILE.location}</dd>
            </div>
          </dl>
        </div>

        {/* Tagline over bottom obsidian bar */}
        <p className="relative md:absolute left-0 md:left-[5vw] bottom-0 md:bottom-[5%] px-[5vw] md:px-0 pb-5 md:pb-0 md:max-w-[290px] text-xs sm:text-sm text-cream/90 z-20 leading-relaxed">
          {PROFILE.tagline}
        </p>
      </div>
    </header>
  );
}
