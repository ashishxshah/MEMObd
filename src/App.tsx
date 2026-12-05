import { useEffect, useState } from 'react';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { LoadingCurtain } from './components/LoadingCurtain';
import { OpeningUniverse } from './components/OpeningUniverse';
import { TopNav } from './components/TopNav';
import { QualitiesSection } from './components/QualitiesSection';
import { AnimalKingdomSection } from './components/AnimalKingdomSection';
import { ConstellationSection } from './components/ConstellationSection';
import { AppreciationSection } from './components/AppreciationSection';
import { BirthdayLetterSection } from './components/BirthdayLetterSection';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { PersonalizeDrawer } from './components/PersonalizeDrawer';
import { DEFAULT_UNIVERSE_CONTENT, type UniverseContent } from './utils/universeData';
import {
  loadSavedOverrides,
  mergeUniverseOverrides,
  persistOverrides,
} from './utils/shareState';

function isAutostartEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [autostart] = useState<boolean>(() => isAutostartEnabled());
  const [isLoading, setIsLoading] = useState<boolean>(() => !isAutostartEnabled());
  const [hasEntered, setHasEntered] = useState<boolean>(() => isAutostartEnabled());
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);

  const [content, setContent] = useState<UniverseContent>(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    const overrides = loadSavedOverrides(search);
    return mergeUniverseOverrides(DEFAULT_UNIVERSE_CONTENT, overrides);
  });

  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 750);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  const handleUpdateContent = (next: UniverseContent) => {
    setContent(next);
    persistOverrides(next);
  };

  const handleEnterUniverse = () => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayOpening = () => {
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      id="top"
      data-universe-state={isLoading ? 'loading' : hasEntered ? 'entered' : 'opening'}
      className="relative min-h-screen bg-[#080c1c] text-[#f6efe6] overflow-x-hidden"
    >
      <StarfieldCanvas />

      <LoadingCurtain visible={isLoading} />

      {!hasEntered ? (
        <main>
          <OpeningUniverse
            openingLead={content.openingLead}
            openingDate={content.openingDate}
            enterButtonLabel={content.enterButtonLabel}
            onEnter={handleEnterUniverse}
          />
        </main>
      ) : (
        <div className={autostart ? 'relative z-10' : 'relative z-10 animate-fade-up'}>
          <TopNav onOpenPersonalize={() => setIsPersonalizeOpen(true)} />

          <main>
            <QualitiesSection
              heading={content.qualitiesHeading}
              intro={content.qualitiesIntro}
              qualities={content.qualities}
            />

            <AnimalKingdomSection
              heading={content.gardenHeading}
              intro={content.gardenIntro}
              creatures={content.creatures}
            />

            <ConstellationSection
              heading={content.constellationHeading}
              quote={content.constellationQuote}
              constellations={content.constellations}
              stars={content.stars}
            />

            <AppreciationSection
              heading={content.appreciationHeading}
              intro={content.appreciationIntro}
              reminders={content.reminders}
            />

            <BirthdayLetterSection
              heading={content.letterHeading}
              subheading={content.letterSubheading}
              letter={content.letter}
              onUpdateLetter={(nextLetter) =>
                handleUpdateContent({ ...content, letter: nextLetter })
              }
            />

            <FinalSurpriseSection
              headline={content.finalHeadline}
              body={content.finalBody}
              closing={content.finalClosing}
              onReplayOpening={handleReplayOpening}
            />
          </main>

          <PersonalizeDrawer
            isOpen={isPersonalizeOpen}
            content={content}
            onChangeContent={handleUpdateContent}
            onResetAll={() => {
              handleUpdateContent(DEFAULT_UNIVERSE_CONTENT);
              if (window.location.search.includes('u=')) {
                const url = new URL(window.location.href);
                url.searchParams.delete('u');
                window.history.replaceState(null, '', url.toString());
              }
            }}
            onClose={() => setIsPersonalizeOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
