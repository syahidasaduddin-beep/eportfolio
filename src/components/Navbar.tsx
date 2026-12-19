import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Exploration', href: '#exploration' },
  { label: 'Systems Admin', href: '#selected-career' },
  { label: 'Skills & Plan', href: '#transferable-skills' },
  { label: 'Reflection', href: '#reflection' },
  { label: 'Evidence & CV', href: '#supporting-evidence' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      aria-label="Primary Navigation"
      className="relative z-40 px-[5vw] py-5 text-cream"
    >
      <div className="flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl tracking-tight text-cream hover:text-mustard transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-mustard focus-visible:outline-offset-4"
        >
          <span className="text-mustard mr-1.5" aria-hidden="true">
            ✦
          </span>
          {PROFILE.name}
        </a>

        <div className="flex items-center gap-3 lg:gap-6">
          <div className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-cream/90 hover:text-mustard transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-mustard focus-visible:outline-offset-4"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="bg-mustard text-obsidian px-4 py-2 rounded-full text-xs sm:text-sm font-bold tracking-tight hover:bg-cream transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cream focus-visible:outline-offset-2"
          >
            Get in touch!
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden w-9 h-9 border border-cream/30 flex items-center justify-center text-cream hover:border-mustard hover:text-mustard transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden mt-4 bg-obsidian/95 border border-cream/15 p-4 grid grid-cols-2 gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-cream/90 hover:text-mustard px-3 py-2 bg-cream/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
