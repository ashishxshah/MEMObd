import { useState } from 'react';
import type { AnimalCreature } from '../utils/universeData';
import { CreatureArtwork } from './CreatureIllustrations';

interface AnimalKingdomSectionProps {
  heading: string;
  intro: string;
  creatures: AnimalCreature[];
}

export function AnimalKingdomSection({
  heading,
  intro,
  creatures,
}: AnimalKingdomSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    creatures.find((c) => c.id === 'flower-snake')?.id ?? creatures[0]?.id ?? '',
  );

  const selectedCreature =
    creatures.find((c) => c.id === selectedId) ?? creatures[0];

  return (
    <section
      id="garden"
      aria-labelledby="garden-heading"
      className="relative z-10 max-w-6xl mx-auto px-6 py-24 sm:py-32"
    >
      <div className="max-w-2xl mx-auto text-center mb-14">
        <p className="text-xs tracking-[0.22em] uppercase text-[#e3b5c8]/85 mb-4">
          02 · Her Little Animal Kingdom
        </p>
        <h2
          id="garden-heading"
          className="font-serif text-3xl sm:text-5xl text-[#f6efe6] leading-tight"
        >
          {heading}
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#d7dce8]/85 leading-relaxed text-balance">
          {intro}
        </p>
      </div>

      {/* Moonlit Illustrated Botanical Garden */}
      <div className="relative rounded-3xl border border-[#b8a5e3]/22 bg-[radial-gradient(ellipse_at_top,rgba(184,165,227,0.12)_0%,rgba(16,23,49,0.88)_55%,rgba(10,15,34,0.96)_100%)] p-6 sm:p-10 overflow-hidden">
        <svg
          viewBox="0 0 1200 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24 opacity-45"
        >
          <path
            d="M0 78 Q160 44 330 74 T680 68 T1020 76 L1200 66 L1200 110 L0 110 Z"
            fill="#142336"
          />
          <path
            d="M0 92 Q240 66 520 88 T960 82 L1200 90 L1200 110 L0 110 Z"
            fill="#0b1326"
          />
        </svg>

        {/* Interactive Creatures Grid */}
        <div
          role="list"
          aria-label="Garden creatures"
          className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
        >
          {creatures.map((creature) => {
            const isSelected = creature.id === selectedCreature?.id;
            return (
              <div key={creature.id} role="listitem">
                <button
                  type="button"
                  onClick={() => setSelectedId(creature.id)}
                  aria-pressed={isSelected}
                  aria-label={`${creature.name} — ${creature.category}`}
                  className={`group w-full flex flex-col items-center text-center rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3b5c8] ${
                    isSelected
                      ? 'bg-[#b8a5e3]/18 border border-[#e3b5c8]/60 shadow-[0_0_28px_rgba(227,181,200,0.16)] -translate-y-1'
                      : 'bg-[#0c1229]/65 border border-[#b8a5e3]/15 hover:border-[#b8a5e3]/45 hover:bg-[#141c3b]/80 hover:-translate-y-1'
                  }`}
                >
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <CreatureArtwork
                      species={creature.species}
                      className="w-24 h-24 sm:w-28 sm:h-28"
                    />
                  </div>
                  <span className="mt-2 font-serif text-lg sm:text-xl text-[#f6efe6] leading-snug">
                    {creature.name}
                  </span>
                  <span className="mt-1 text-xs text-[#d7dce8]/70">
                    {creature.category}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Selected Creature Note Reveal */}
        {selectedCreature && (
          <div
            aria-live="polite"
            className="relative z-10 mt-8 sm:mt-10 pt-8 border-t border-[#b8a5e3]/18"
          >
            <div
              key={selectedCreature.id}
              className="animate-fade-up flex flex-col sm:flex-row items-center gap-6 max-w-3xl mx-auto text-center sm:text-left"
            >
              <div className="shrink-0 rounded-2xl bg-[#0b1025]/80 border border-[#b8a5e3]/20 p-3">
                <CreatureArtwork
                  species={selectedCreature.species}
                  className="w-20 h-20 sm:w-24 sm:h-24"
                />
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-[#e3b5c8]/90">
                  <span>{selectedCreature.name}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#d7dce8]/75">
                    {selectedCreature.category}
                  </span>
                </div>
                <p className="font-hand text-2xl sm:text-[1.7rem] text-[#f6efe6] leading-snug">
                  “{selectedCreature.note}”
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
