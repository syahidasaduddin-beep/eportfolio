import { PROFILE } from '../data/profile';

interface FooterProps {
  onOpenContact: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="bg-obsidian text-cream text-center px-[5vw] py-14 md:py-20">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cream/65 mb-3">
          {PROFILE.name} — Computing &amp; Security e-Portfolio
        </p>
        <h2 className="font-display text-[clamp(34px,6vw,64px)] text-mustard leading-tight mb-6">
          Let&rsquo;s work together
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-mustard text-obsidian px-6 py-3 rounded-full text-sm font-bold hover:bg-cream transition-colors cursor-pointer"
          >
            Get in touch!
          </button>
        </div>
        <p className="text-xs text-cream/55 mt-8">
          Complete e-Portfolio (Sections A–H) · Ready for GitHub Pages deployment
        </p>
      </div>
    </footer>
  );
}
