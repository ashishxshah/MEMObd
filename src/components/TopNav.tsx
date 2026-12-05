import { PenLine } from 'lucide-react';

interface TopNavProps {
  onOpenPersonalize: () => void;
}

const NAV_LINKS = [
  { href: '#qualities', label: 'Qualities' },
  { href: '#garden', label: 'Garden' },
  { href: '#constellations', label: 'Constellations' },
  { href: '#reminders', label: 'Reminders' },
  { href: '#letter', label: 'Letter' },
];

export function TopNav({ onOpenPersonalize }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#b8a5e3]/15 bg-[#080c1c]/82 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#f6efe6] hover:text-[#e3b5c8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8a5e3]"
        >
          Memo&apos;s Universe
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Universe chapters"
          className="hidden md:flex items-center gap-6 text-sm text-[#d7dce8]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 border-b border-transparent hover:border-[#e3b5c8]/60 hover:text-[#f6efe6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8a5e3]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenPersonalize}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#b8a5e3]/35 bg-[#b8a5e3]/12 text-sm text-[#f6efe6] hover:bg-[#b8a5e3]/22 hover:border-[#e3b5c8]/55 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3b5c8]"
          >
            <PenLine className="w-3.5 h-3.5 text-[#e3b5c8]" aria-hidden="true" />
            <span>Personalize</span>
          </button>
        </div>
      </div>
    </header>
  );
}
