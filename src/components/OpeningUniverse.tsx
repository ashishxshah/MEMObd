import { Sparkles } from 'lucide-react';

interface OpeningUniverseProps {
  openingLead: string;
  openingDate: string;
  enterButtonLabel: string;
  onEnter: () => void;
}

export function OpeningUniverse({
  openingLead,
  openingDate,
  enterButtonLabel,
  onEnter,
}: OpeningUniverseProps) {
  return (
    <section
      aria-label="Opening night sky"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden"
    >
      {/* Atmospheric celestial moonlight radial halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,760px)] h-[min(92vw,760px)] rounded-full bg-[radial-gradient(circle,rgba(184,165,227,0.14)_0%,rgba(227,181,200,0.06)_38%,rgba(8,12,28,0)_72%)]"
      />

      {/* Glowing Crescent Moon & Tiny Butterfly Silhouette */}
      <div className="relative mb-10 flex items-center justify-center animate-fade-up">
        <svg
          viewBox="0 0 180 140"
          className="w-40 h-32 sm:w-48 sm:h-36 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="openingMoonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f6efe6" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#b8a5e3" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#080c1c" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="openingMoonBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffaf2" />
              <stop offset="100%" stopColor="#e5daf5" />
            </linearGradient>
          </defs>
          <circle cx="88" cy="68" r="58" fill="url(#openingMoonGlow)" />
          <path
            d="M100 28a36 36 0 1 0 28 56.5A29 29 0 0 1 100 28Z"
            fill="url(#openingMoonBody)"
          />
          <path
            d="M44 40l1.5 4.2L50 45.8l-4.5 1.5L44 51.5l-1.5-4.2-4.5-1.5 4.5-1.6Z"
            fill="#e3b5c8"
            className="animate-star-pulse"
          />
          <path
            d="M136 34l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2Z"
            fill="#f6efe6"
            className="animate-star-pulse"
          />
          <g transform="translate(122, 66)">
            <g className="animate-butterfly-drift">
              <g className="animate-wing-flutter">
                <path
                  d="M0 0 C-7 -9 -15 -4 -10 3 C-14 8 -6 12 0 5 Z"
                  fill="#e3b5c8"
                  opacity="0.88"
                />
                <path
                  d="M0 0 C7 -9 15 -4 10 3 C14 8 6 12 0 5 Z"
                  fill="#b8a5e3"
                  opacity="0.88"
                />
              </g>
              <rect x="-0.8" y="-3" width="1.6" height="9" rx="0.8" fill="#f6efe6" />
            </g>
          </g>
        </svg>
      </div>

      <div className="relative max-w-2xl mx-auto space-y-6">
        <p
          style={{ animationDelay: '140ms' }}
          className="animate-fade-up font-serif text-2xl sm:text-4xl md:text-[2.65rem] leading-[1.28] text-[#f6efe6] tracking-wide"
        >
          {openingLead}
        </p>

        <h1
          style={{ animationDelay: '340ms' }}
          className="animate-fade-up font-serif italic text-3xl sm:text-5xl text-[#e3b5c8] tracking-wide pt-1"
        >
          {openingDate}
        </h1>

        <div style={{ animationDelay: '540ms' }} className="animate-fade-up pt-8">
          <button
            type="button"
            onClick={onEnter}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#f6efe6]/10 border border-[#b8a5e3]/45 text-[#f6efe6] font-serif text-xl tracking-wide shadow-[0_0_32px_rgba(184,165,227,0.18)] hover:bg-[#b8a5e3]/20 hover:border-[#e3b5c8]/70 hover:shadow-[0_0_40px_rgba(227,181,200,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e3b5c8] transition-all duration-300 cursor-pointer whitespace-nowrap"
          >
            <Sparkles
              className="w-4 h-4 text-[#e3b5c8] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
              aria-hidden="true"
            />
            <span>{enterButtonLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
