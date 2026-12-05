import { useState } from 'react';
import { MailOpen } from 'lucide-react';
import type { LetterContent } from '../utils/universeData';

interface BirthdayLetterSectionProps {
  heading: string;
  subheading: string;
  letter: LetterContent;
}

export function BirthdayLetterSection({
  heading,
  subheading,
  letter,
}: BirthdayLetterSectionProps) {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative z-10 max-w-4xl mx-auto px-6 py-24 sm:py-32"
    >
      <div className="max-w-2xl mx-auto text-center mb-14">
        <p className="text-xs tracking-[0.22em] uppercase text-[#e3b5c8]/85 mb-4">
          05 · Handwritten Keepsake
        </p>
        <h2
          id="letter-heading"
          className="font-serif text-3xl sm:text-5xl text-[#f6efe6] leading-tight"
        >
          {heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#d7dce8]/85 leading-relaxed text-balance">
          {subheading}
        </p>
      </div>

      <div className="relative max-w-2xl mx-auto">
        {!isEnvelopeOpen ? (
          <div className="relative rounded-3xl border border-[#b8a5e3]/28 bg-[#121836]/90 p-8 sm:p-12 text-center shadow-[0_28px_60px_rgba(3,5,14,0.6)] overflow-hidden">
            <svg
              viewBox="0 0 600 180"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 w-full h-32 opacity-40"
            >
              <path
                d="M0 0 L300 130 L600 0"
                fill="none"
                stroke="#e3b5c8"
                strokeWidth="1.4"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center py-6">
              <button
                type="button"
                onClick={() => setIsEnvelopeOpen(true)}
                aria-label="Open birthday letter envelope"
                className="group relative flex items-center justify-center w-20 h-20 rounded-full bg-[#b96b88] text-[#fff8f0] shadow-[0_8px_24px_rgba(185,107,136,0.45)] border border-[#f6efe6]/30 hover:scale-105 transition-transform duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e3b5c8]"
              >
                <MailOpen className="w-8 h-8" aria-hidden="true" />
              </button>

              <p className="mt-6 font-hand text-3xl text-[#f6efe6]">
                For Memo — December 6th
              </p>
              <p className="mt-2 text-sm text-[#d7dce8]/75">
                Sealed with stardust. Tap the seal to unfold your letter.
              </p>

              <button
                type="button"
                onClick={() => setIsEnvelopeOpen(true)}
                className="mt-7 px-6 py-2.5 rounded-full bg-[#f6efe6] text-[#1a1529] font-medium text-sm hover:bg-[#e3b5c8] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6efe6]"
              >
                Open Envelope
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-up paper-stationery rounded-2xl border border-[#d6c8b6] text-[#2a2138] shadow-[0_24px_64px_rgba(0,0,0,0.55)] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 py-4 border-b border-[#8c7868]/20 text-xs text-[#69566e]">
              <span>December 6th · Memo&apos;s Day</span>
              <button
                type="button"
                onClick={() => setIsEnvelopeOpen(false)}
                className="text-[#69566e] hover:text-[#2a2138] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5b3d66]"
              >
                Fold Envelope
              </button>
            </div>

            <div className="paper-ruled px-7 sm:px-12 py-9 sm:py-12 font-hand text-[1.65rem] sm:text-[1.85rem] leading-[36px] text-[#2a2138]">
              <p className="mb-6 font-medium">{letter.salutation}</p>
              <p className="whitespace-pre-wrap mb-8">{letter.body}</p>
              <div className="pt-2">
                <p>{letter.closing}</p>
                <p className="text-[1.9rem] font-semibold text-[#5b3d66]">
                  {letter.signature}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
