import { useState, type FormEvent } from 'react';
import { MailOpen, PenLine, RotateCcw, Check } from 'lucide-react';
import { DEFAULT_UNIVERSE_CONTENT, type LetterContent } from '../utils/universeData';

interface BirthdayLetterSectionProps {
  heading: string;
  subheading: string;
  letter: LetterContent;
  onUpdateLetter: (next: LetterContent) => void;
}

export function BirthdayLetterSection({
  heading,
  subheading,
  letter,
  onUpdateLetter,
}: BirthdayLetterSectionProps) {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<LetterContent>(letter);

  const handleStartEdit = () => {
    setDraft(letter);
    setIsEnvelopeOpen(true);
    setIsEditing(true);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateLetter({
      salutation: draft.salutation.trim() || DEFAULT_UNIVERSE_CONTENT.letter.salutation,
      body: draft.body.trim() || DEFAULT_UNIVERSE_CONTENT.letter.body,
      closing: draft.closing.trim() || DEFAULT_UNIVERSE_CONTENT.letter.closing,
      signature: draft.signature.trim() || DEFAULT_UNIVERSE_CONTENT.letter.signature,
    });
    setIsEditing(false);
  };

  const handleReset = () => {
    const resetVal = { ...DEFAULT_UNIVERSE_CONTENT.letter };
    setDraft(resetVal);
    onUpdateLetter(resetVal);
    setIsEditing(false);
  };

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

      {/* Interactive Envelope + Letter Paper */}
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

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsEnvelopeOpen(true)}
                  className="px-6 py-2.5 rounded-full bg-[#f6efe6] text-[#1a1529] font-medium text-sm hover:bg-[#e3b5c8] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6efe6]"
                >
                  Open Envelope
                </button>
                <button
                  type="button"
                  onClick={handleStartEdit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#b8a5e3]/40 text-sm text-[#f6efe6] hover:bg-[#b8a5e3]/15 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a5e3]"
                >
                  <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Write Letter</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-up paper-stationery rounded-2xl border border-[#d6c8b6] text-[#2a2138] shadow-[0_24px_64px_rgba(0,0,0,0.55)] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-10 py-4 border-b border-[#8c7868]/20 text-xs text-[#69566e]">
              <span>December 6th · Memo&apos;s Day</span>
              <div className="flex items-center gap-3">
                {!isEditing && (
                  <button
                    type="button"
                    onClick={handleStartEdit}
                    className="inline-flex items-center gap-1.5 text-[#5b3d66] hover:text-[#2a2138] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5b3d66]"
                  >
                    <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit Letter</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setIsEnvelopeOpen(false);
                  }}
                  className="text-[#69566e] hover:text-[#2a2138] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5b3d66]"
                >
                  Fold Envelope
                </button>
              </div>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="p-6 sm:p-10 space-y-5">
                <div>
                  <label
                    htmlFor="letter-salutation"
                    className="block text-xs font-medium text-[#5c4a61] mb-1.5"
                  >
                    Salutation
                  </label>
                  <input
                    id="letter-salutation"
                    type="text"
                    value={draft.salutation}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, salutation: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#8c7868]/35 bg-white/70 px-3.5 py-2 font-hand text-2xl text-[#2a2138] focus:outline-none focus:border-[#785a8c]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="letter-body"
                    className="block text-xs font-medium text-[#5c4a61] mb-1.5"
                  >
                    Your Personal Birthday Letter
                  </label>
                  <textarea
                    id="letter-body"
                    rows={7}
                    value={draft.body}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, body: e.target.value }))
                    }
                    className="w-full rounded-lg border border-[#8c7868]/35 bg-white/70 px-3.5 py-3 font-hand text-2xl leading-relaxed text-[#2a2138] focus:outline-none focus:border-[#785a8c]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="letter-closing"
                      className="block text-xs font-medium text-[#5c4a61] mb-1.5"
                    >
                      Closing Line
                    </label>
                    <input
                      id="letter-closing"
                      type="text"
                      value={draft.closing}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, closing: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[#8c7868]/35 bg-white/70 px-3.5 py-2 font-hand text-2xl text-[#2a2138] focus:outline-none focus:border-[#785a8c]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="letter-signature"
                      className="block text-xs font-medium text-[#5c4a61] mb-1.5"
                    >
                      Signature
                    </label>
                    <input
                      id="letter-signature"
                      type="text"
                      value={draft.signature}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, signature: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[#8c7868]/35 bg-white/70 px-3.5 py-2 font-hand text-2xl text-[#2a2138] focus:outline-none focus:border-[#785a8c]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#8c7868]/35 text-xs font-medium text-[#5c4a61] hover:bg-[#e8dccb] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Placeholder</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 rounded-lg text-xs font-medium text-[#5c4a61] hover:text-[#2a2138] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#3c2d54] text-[#fffaf4] text-xs font-medium hover:bg-[#2a1f3d] transition-colors cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Save Letter</span>
                    </button>
                  </div>
                </div>
              </form>
            ) : (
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
            )}
          </div>
        )}
      </div>
    </section>
  );
}
