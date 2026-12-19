import { Check, Copy, Mail, MapPin, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-cream text-obsidian w-full max-w-md border-2 border-obsidian shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-obsidian/15">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-1">
              Connect
            </p>
            <h2
              id="contact-modal-title"
              className="font-display text-3xl text-obsidian"
            >
              Get in touch
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 bg-obsidian text-cream flex items-center justify-center hover:bg-terracotta transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="py-6 space-y-4">
          <div className="flex items-center gap-3 text-sm text-obsidian/85">
            <MapPin className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex items-center gap-3 text-sm text-obsidian/85">
            <Phone className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
            <span>{PROFILE.phone}</span>
          </div>

          <div className="bg-white border border-obsidian/15 p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Mail className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium truncate">{PROFILE.email}</span>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-obsidian text-cream hover:bg-forest px-3 py-1.5 transition-colors cursor-pointer shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-mustard" aria-hidden="true" />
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

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-mustard text-obsidian font-bold text-sm px-4 py-3 hover:bg-obsidian hover:text-cream transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
