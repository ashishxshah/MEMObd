import { ArrowUp } from 'lucide-react';
import { CrescentCatMoonScene } from './CreatureIllustrations';
import { Reveal } from './Reveal';

interface FinalSurpriseSectionProps {
  headline: string;
  body: string;
  closing: string;
  onReplayOpening: () => void;
}

export function FinalSurpriseSection({
  headline,
  body,
  closing,
  onReplayOpening,
}: FinalSurpriseSectionProps) {
  return (
    <section
      id="surprise"
      aria-labelledby="final-surprise-heading"
      className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-28 sm:pt-28 sm:pb-36 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-2 mx-auto w-[min(98vw,820px)] h-[520px] bg-[radial-gradient(ellipse_at_center,rgba(184,165,227,0.14)_0%,rgba(227,181,200,0.05)_42%,rgba(8,12,28,0)_68%)]"
      />

      <Reveal>
        <div className="relative z-10">
          <CrescentCatMoonScene />

          <h2
            id="final-surprise-heading"
            className="mt-8 font-serif text-4xl sm:text-6xl text-[#f6efe6] tracking-wide"
          >
            {headline}
          </h2>

          <p className="mt-6 max-w-xl mx-auto font-serif text-xl sm:text-2xl text-[#d7dce8]/95 leading-relaxed">
            {body}
          </p>

          <p className="mt-8 font-hand text-3xl sm:text-4xl text-[#e3b5c8]">
            {closing}
          </p>

          <div className="mt-14 pt-8 border-t border-[#b8a5e3]/15 flex flex-wrap items-center justify-center gap-6 text-xs text-[#d7dce8]/70">
            <span>December 6th · A Little Universe Made for Memo</span>
            <button
              type="button"
              onClick={onReplayOpening}
              className="inline-flex items-center gap-1.5 text-[#e3b5c8] hover:text-[#f6efe6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e3b5c8]"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to the Night Sky</span>
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
