import { useEffect, useState } from 'react';
import { X, Link2, Check, RotateCcw } from 'lucide-react';
import { DEFAULT_UNIVERSE_CONTENT, type UniverseContent } from '../utils/universeData';
import { buildShareUrl } from '../utils/shareState';

type EditorTab = 'letter' | 'qualities' | 'animals' | 'stars' | 'reminders';

interface PersonalizeDrawerProps {
  isOpen: boolean;
  content: UniverseContent;
  onChangeContent: (next: UniverseContent) => void;
  onResetAll: () => void;
  onClose: () => void;
}

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'letter', label: 'Letter' },
  { id: 'qualities', label: 'Qualities' },
  { id: 'animals', label: 'Animals' },
  { id: 'stars', label: 'Stars' },
  { id: 'reminders', label: 'Reminders' },
];

export function PersonalizeDrawer({
  isOpen,
  content,
  onChangeContent,
  onResetAll,
  onClose,
}: PersonalizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('letter');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareUrl(window.location.href, content);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: update URL query directly so user can copy from address bar
      window.history.replaceState(null, '', shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalize-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#040712]/70 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl h-full bg-[#0d132b] border-l border-[#b8a5e3]/25 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-[#b8a5e3]/18">
          <div>
            <h2
              id="personalize-title"
              className="font-serif text-2xl text-[#f6efe6]"
            >
              Personalize Messages
            </h2>
            <p className="text-xs text-[#d7dce8]/75 mt-0.5">
              Changes save automatically and can be shared via a public link.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close personalize panel"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#b8a5e3]/25 text-[#d7dce8] hover:text-[#f6efe6] hover:border-[#e3b5c8]/50 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Message sections"
          className="flex items-center gap-1 px-6 py-3 border-b border-[#b8a5e3]/15 overflow-x-auto"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#b8a5e3]/25 text-[#f6efe6] border border-[#e3b5c8]/40'
                    : 'text-[#d7dce8]/70 hover:text-[#f6efe6] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Fields */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {activeTab === 'letter' && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="drawer-salutation"
                  className="block text-xs text-[#e3b5c8] mb-1.5"
                >
                  Salutation
                </label>
                <input
                  id="drawer-salutation"
                  type="text"
                  value={content.letter.salutation}
                  onChange={(e) =>
                    onChangeContent({
                      ...content,
                      letter: { ...content.letter, salutation: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-2.5 text-sm text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                />
              </div>
              <div>
                <label
                  htmlFor="drawer-letter-body"
                  className="block text-xs text-[#e3b5c8] mb-1.5"
                >
                  Birthday Letter Body
                </label>
                <textarea
                  id="drawer-letter-body"
                  rows={8}
                  value={content.letter.body}
                  onChange={(e) =>
                    onChangeContent({
                      ...content,
                      letter: { ...content.letter, body: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-3 text-sm leading-relaxed text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="drawer-closing"
                    className="block text-xs text-[#e3b5c8] mb-1.5"
                  >
                    Closing Line
                  </label>
                  <input
                    id="drawer-closing"
                    type="text"
                    value={content.letter.closing}
                    onChange={(e) =>
                      onChangeContent({
                        ...content,
                        letter: { ...content.letter, closing: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-2.5 text-sm text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="drawer-signature"
                    className="block text-xs text-[#e3b5c8] mb-1.5"
                  >
                    Signature
                  </label>
                  <input
                    id="drawer-signature"
                    type="text"
                    value={content.letter.signature}
                    onChange={(e) =>
                      onChangeContent({
                        ...content,
                        letter: { ...content.letter, signature: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-2.5 text-sm text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'qualities' && (
            <div className="space-y-4">
              {content.qualities.map((q, idx) => (
                <div key={q.id}>
                  <label
                    htmlFor={`drawer-q-${q.id}`}
                    className="block text-xs text-[#e3b5c8] mb-1.5"
                  >
                    Quality {idx + 1}
                  </label>
                  <input
                    id={`drawer-q-${q.id}`}
                    type="text"
                    value={q.text}
                    onChange={(e) =>
                      onChangeContent({
                        ...content,
                        qualities: content.qualities.map((item) =>
                          item.id === q.id ? { ...item, text: e.target.value } : item,
                        ),
                      })
                    }
                    className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-2.5 text-sm text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'animals' && (
            <div className="space-y-4">
              {content.creatures.map((c) => (
                <div key={c.id}>
                  <label
                    htmlFor={`drawer-c-${c.id}`}
                    className="block text-xs text-[#e3b5c8] mb-1.5"
                  >
                    {c.name} · {c.category}
                  </label>
                  <textarea
                    id={`drawer-c-${c.id}`}
                    rows={2}
                    value={c.note}
                    onChange={(e) =>
                      onChangeContent({
                        ...content,
                        creatures: content.creatures.map((item) =>
                          item.id === c.id ? { ...item, note: e.target.value } : item,
                        ),
                      })
                    }
                    className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-2.5 text-sm text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'stars' && (
            <div className="space-y-4">
              {content.stars.map((s) => (
                <div key={s.id}>
                  <label
                    htmlFor={`drawer-s-${s.id}`}
                    className="block text-xs text-[#e3b5c8] mb-1.5"
                  >
                    {s.label}
                  </label>
                  <input
                    id={`drawer-s-${s.id}`}
                    type="text"
                    value={s.message}
                    onChange={(e) =>
                      onChangeContent({
                        ...content,
                        stars: content.stars.map((item) =>
                          item.id === s.id
                            ? { ...item, message: e.target.value }
                            : item,
                        ),
                      })
                    }
                    className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-2.5 text-sm text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reminders' && (
            <div className="space-y-4">
              {content.reminders.map((r, idx) => (
                <div key={r.id}>
                  <label
                    htmlFor={`drawer-r-${r.id}`}
                    className="block text-xs text-[#e3b5c8] mb-1.5"
                  >
                    Reminder {idx + 1}
                  </label>
                  <textarea
                    id={`drawer-r-${r.id}`}
                    rows={2}
                    value={r.text}
                    onChange={(e) =>
                      onChangeContent({
                        ...content,
                        reminders: content.reminders.map((item) =>
                          item.id === r.id ? { ...item, text: e.target.value } : item,
                        ),
                      })
                    }
                    className="w-full rounded-xl border border-[#b8a5e3]/25 bg-[#080c1c] px-4 py-2.5 text-sm text-[#f6efe6] focus:outline-none focus:border-[#e3b5c8]"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-[#b8a5e3]/18 bg-[#090e22] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onResetAll();
              onChangeContent(DEFAULT_UNIVERSE_CONTENT);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#b8a5e3]/25 text-xs text-[#d7dce8]/80 hover:text-[#f6efe6] hover:border-[#b8a5e3]/50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#e3b5c8] text-[#171124] text-xs font-semibold hover:bg-[#f6efe6] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Share Link Copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Shareable Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
