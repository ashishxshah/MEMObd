const NAV_LINKS = [
  { href: '#qualities', label: 'Qualities' },
  { href: '#garden', label: 'Garden' },
  { href: '#constellations', label: 'Constellations' },
  { href: '#reminders', label: 'Reminders' },
  { href: '#letter', label: 'Letter' },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#b8a5e3]/15 bg-[#080c1c]/82 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#f6efe6] hover:text-[#e3b5c8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8a5e3]"
        >
          Memo&apos;s Universe
        </a>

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
      </div>
    </header>
  );
}
