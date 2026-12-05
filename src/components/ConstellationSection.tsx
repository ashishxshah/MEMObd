import { useMemo, useState } from 'react';
import type { ConstellationGroup, StarNode } from '../utils/universeData';
import { getConstellationProgress } from '../utils/shareState';

interface ConstellationSectionProps {
  heading: string;
  quote: string;
  constellations: ConstellationGroup[];
  stars: StarNode[];
}

export function ConstellationSection({
  heading,
  quote,
  constellations,
  stars,
}: ConstellationSectionProps) {
  const [selectedStarId, setSelectedStarId] = useState<string>(stars[0]?.id ?? '');
  const [discoveredIds, setDiscoveredIds] = useState<Set<string>>(
    () => new Set(stars[0] ? [stars[0].id] : []),
  );

  const starById = useMemo(() => {
    const map = new Map<string, StarNode>();
    for (const star of stars) {
      map.set(star.id, star);
    }
    return map;
  }, [stars]);

  const constellationById = useMemo(() => {
    const map = new Map<string, ConstellationGroup>();
    for (const c of constellations) {
      map.set(c.id, c);
    }
    return map;
  }, [constellations]);

  const selectedStar = starById.get(selectedStarId) ?? stars[0];
  const selectedConstellation = selectedStar
    ? constellationById.get(selectedStar.constellationId)
    : undefined;

  const progress = getConstellationProgress(discoveredIds, stars.length);

  const handleSelectStar = (starId: string) => {
    setSelectedStarId(starId);
    setDiscoveredIds((prev) => {
      if (prev.has(starId)) return prev;
      const next = new Set(prev);
      next.add(starId);
      return next;
    });
  };

  return (
    <section
      id="constellations"
      aria-labelledby="constellation-heading"
      className="relative z-10 max-w-6xl mx-auto px-6 py-24 sm:py-32"
    >
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-xs tracking-[0.22em] uppercase text-[#e3b5c8]/85 mb-4">
          03 · Constellations for Memo
        </p>
        <h2
          id="constellation-heading"
          className="font-serif text-3xl sm:text-5xl text-[#f6efe6] leading-tight"
        >
          {heading}
        </h2>
        <blockquote className="mt-6 font-serif italic text-xl sm:text-2xl text-[#e3b5c8] leading-relaxed max-w-2xl mx-auto">
          “{quote}”
        </blockquote>
      </div>

      {/* Interactive Celestial Chart */}
      <div className="rounded-3xl border border-[#b8a5e3]/24 bg-[radial-gradient(circle_at_50%_35%,rgba(44,50,104,0.42)_0%,rgba(11,16,38,0.92)_70%)] p-5 sm:p-8 shadow-[0_24px_60px_rgba(3,5,14,0.65)]">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#b8a5e3]/15 text-xs text-[#d7dce8]/80">
          <div className="flex flex-wrap items-center gap-3">
            {constellations.map((c, idx) => (
              <span key={c.id} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span
                  className={
                    selectedConstellation?.id === c.id
                      ? 'text-[#f6efe6] font-medium'
                      : 'text-[#d7dce8]/70'
                  }
                >
                  {c.latinName} ({c.englishName})
                </span>
              </span>
            ))}
          </div>
          <span className="tabular-nums text-[#e3b5c8]">
            {progress.discovered} of {progress.total} stars illuminated
          </span>
        </div>

        {/* Star Chart Canvas */}
        <div
          data-testid="constellation-sky"
          className="relative mt-6 w-full h-[360px] sm:h-[440px] rounded-2xl bg-[#070b1b]/80 border border-[#b8a5e3]/15 overflow-hidden"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#b8a5e3"
              strokeOpacity="0.08"
              strokeWidth="0.25"
              strokeDasharray="1 1.5"
            />
            <circle
              cx="50"
              cy="50"
              r="26"
              fill="none"
              stroke="#e3b5c8"
              strokeOpacity="0.08"
              strokeWidth="0.25"
            />

            {constellations.map((group) => {
              const isGroupActive = selectedConstellation?.id === group.id;
              return group.edges.map(([fromId, toId]) => {
                const from = starById.get(fromId);
                const to = starById.get(toId);
                if (!from || !to) return null;
                const bothDiscovered =
                  discoveredIds.has(fromId) && discoveredIds.has(toId);
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={isGroupActive || bothDiscovered ? '#e3b5c8' : '#b8a5e3'}
                    strokeOpacity={isGroupActive ? 0.65 : bothDiscovered ? 0.42 : 0.2}
                    strokeWidth={isGroupActive ? 0.45 : 0.28}
                    strokeDasharray={isGroupActive ? undefined : '0.8 0.8'}
                  />
                );
              });
            })}
          </svg>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[17%] top-[44%] font-serif italic text-xs sm:text-sm text-[#b8a5e3]/60"
          >
            Felis · The Little Cat
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[46%] top-[67%] font-serif italic text-xs sm:text-sm text-[#b8a5e3]/60"
          >
            Serpens · The Gentle Serpent
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[72%] top-[43%] font-serif italic text-xs sm:text-sm text-[#b8a5e3]/60"
          >
            Papilio · The Butterfly
          </span>

          {stars.map((star) => {
            const isSelected = star.id === selectedStar?.id;
            const isDiscovered = discoveredIds.has(star.id);
            const cName = constellationById.get(star.constellationId)?.englishName ?? '';
            const dotSize =
              star.size === 'lg'
                ? 'w-4 h-4'
                : star.size === 'md'
                  ? 'w-3 h-3'
                  : 'w-2.5 h-2.5';

            return (
              <button
                key={star.id}
                type="button"
                onClick={() => handleSelectStar(star.id)}
                aria-label={`Reveal star ${star.label} in ${cName}`}
                aria-pressed={isSelected}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e3b5c8]"
              >
                <span
                  aria-hidden="true"
                  className={`absolute rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'w-9 h-9 bg-[#e3b5c8]/30 scale-110'
                      : isDiscovered
                        ? 'w-6 h-6 bg-[#b8a5e3]/22 group-hover:scale-125'
                        : 'w-5 h-5 bg-[#f6efe6]/10 group-hover:bg-[#b8a5e3]/25 group-hover:scale-125'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`relative rounded-full transition-transform duration-200 ${dotSize} ${
                    isSelected
                      ? 'bg-[#fffaf2] shadow-[0_0_16px_#e3b5c8] scale-125'
                      : isDiscovered
                        ? 'bg-[#e3b5c8] shadow-[0_0_10px_rgba(227,181,200,0.7)]'
                        : 'bg-[#f6efe6]/90 shadow-[0_0_8px_rgba(246,239,230,0.5)] group-hover:scale-125'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Revealed Star Message Panel */}
        {selectedStar && (
          <div aria-live="polite" className="mt-6 pt-6 border-t border-[#b8a5e3]/15">
            <div
              key={selectedStar.id}
              className="animate-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-3xl mx-auto text-center sm:text-left"
            >
              <div>
                <p className="text-xs text-[#e3b5c8]/90">
                  {selectedStar.label}
                  <span className="mx-2 text-[#d7dce8]/45" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#d7dce8]/75">
                    {selectedConstellation?.latinName} ({selectedConstellation?.englishName})
                  </span>
                </p>
                <p className="mt-2 font-serif text-xl sm:text-2xl text-[#f6efe6] leading-snug">
                  “{selectedStar.message}”
                </p>
              </div>
              <p className="text-xs text-[#d7dce8]/65 shrink-0">
                Tap another star above
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
