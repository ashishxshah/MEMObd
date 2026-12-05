import type { ReminderItem } from '../utils/universeData';
import { Reveal } from './Reveal';

interface AppreciationSectionProps {
  heading: string;
  intro: string;
  reminders: ReminderItem[];
}

export function AppreciationSection({
  heading,
  intro,
  reminders,
}: AppreciationSectionProps) {
  return (
    <section
      id="reminders"
      aria-labelledby="reminders-heading"
      className="relative z-10 max-w-5xl mx-auto px-6 py-24 sm:py-32"
    >
      <div className="max-w-2xl mx-auto text-center mb-16">
        <p className="text-xs tracking-[0.22em] uppercase text-[#e3b5c8]/85 mb-4">
          04 · A Little Appreciation
        </p>
        <h2
          id="reminders-heading"
          className="font-serif text-3xl sm:text-5xl text-[#f6efe6] leading-tight"
        >
          {heading}
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#d7dce8]/85 leading-relaxed">
          {intro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {reminders.map((item, idx) => (
          <Reveal key={item.id} delayMs={idx * 60}>
            <article className="pt-6 border-t border-[#b8a5e3]/22">
              <div className="flex items-start gap-4">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 mt-1.5 text-[#e3b5c8] shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1Z"
                    fill="currentColor"
                  />
                </svg>
                <p className="font-serif text-xl sm:text-2xl text-[#f6efe6] leading-relaxed">
                  {item.text}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
