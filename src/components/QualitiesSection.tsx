import type { QualityItem } from '../utils/universeData';
import { Reveal } from './Reveal';

interface QualitiesSectionProps {
  heading: string;
  intro: string;
  qualities: QualityItem[];
}

export function QualitiesSection({ heading, intro, qualities }: QualitiesSectionProps) {
  return (
    <section
      id="qualities"
      aria-labelledby="qualities-heading"
      className="relative z-10 max-w-5xl mx-auto px-6 py-24 sm:py-32"
    >
      <div className="max-w-2xl mx-auto text-center mb-16">
        <p className="text-xs tracking-[0.22em] uppercase text-[#e3b5c8]/85 mb-4">
          01 · A Little Introduction
        </p>
        <h2
          id="qualities-heading"
          className="font-serif text-3xl sm:text-5xl text-[#f6efe6] leading-tight"
        >
          {heading}
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#d7dce8]/85 leading-relaxed">
          {intro}
        </p>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {qualities.map((quality, index) => (
          <li key={quality.id}>
            <Reveal delayMs={index * 70}>
              <div className="group relative rounded-2xl border border-[#b8a5e3]/20 bg-[#10162f]/68 p-7 sm:p-8 transition-colors duration-300 hover:border-[#e3b5c8]/40">
                <div className="flex items-start gap-5">
                  <span
                    aria-hidden="true"
                    className="font-serif italic text-2xl text-[#b8a5e3]/90 tabular-nums shrink-0 leading-none pt-1"
                  >
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-[#f6efe6] leading-snug">
                    {quality.text}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
