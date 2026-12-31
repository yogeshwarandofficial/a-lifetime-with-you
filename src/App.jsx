import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CHAPTERS } from './data/content';
import { HeartBurstProvider } from './components/HeartBurstContext';
import AmbientBackdrop from './components/AmbientBackdrop';
import LoadingScreen from './components/LoadingScreen';
import ChapterNav from './components/ChapterNav';
import Intro from './components/Intro';
import LoveLetter from './components/LoveLetter';
import Memories from './components/Memories';
import HerBeauty from './components/HerBeauty';
import Constellation from './components/Constellation';
import Reasons from './components/Reasons';
import SecretLetters from './components/SecretLetters';
import Promises from './components/Promises';
import NewYear from './components/NewYear';
import VoiceSurprise from './components/VoiceSurprise';
import FinalRevelation from './components/FinalRevelation';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState('intro');
  // Chapters 0..8 are open for gentle exploration; Voice (9) & Finale (10) unlock progressively
  const [unlockedIndex, setUnlockedIndex] = useState(8);
  const [finaleGlow, setFinaleGlow] = useState(false);
  const [pendingScrollId, setPendingScrollId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = useCallback((id) => {
    setActiveId(id);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  useEffect(() => {
    if (!pendingScrollId) return;
    const el = document.getElementById(pendingScrollId);
    if (el) {
      setActiveId(pendingScrollId);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingScrollId(null);
    }
  }, [pendingScrollId, unlockedIndex]);

  const unlockAndGo = useCallback(
    (index, id) => {
      setUnlockedIndex((prev) => Math.max(prev, index));
      setPendingScrollId(id);
    },
    []
  );

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.35, 0.6] }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [unlockedIndex]);

  const voiceUnlocked = unlockedIndex >= 9;
  const finaleUnlocked = unlockedIndex >= 10;

  return (
    <HeartBurstProvider>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <div className="relative min-h-screen w-full overflow-x-clip">
        <AmbientBackdrop
          dim={activeId === 'finale' && !finaleGlow}
          warmGlow={activeId === 'finale' && finaleGlow}
        />

        <ChapterNav
          activeId={activeId}
          unlockedIndex={unlockedIndex}
          onJump={scrollToSection}
        />

        <main className="relative z-10 w-full">
          <Intro onEnter={() => scrollToSection('letter')} />
          <LoveLetter onNext={() => scrollToSection('memories')} />
          <Memories onNext={() => scrollToSection('beauty')} />
          <HerBeauty onNext={() => scrollToSection('constellation')} />
          <Constellation onNext={() => scrollToSection('reasons')} />
          <Reasons onNext={() => scrollToSection('secrets')} />
          <SecretLetters onNext={() => scrollToSection('promises')} />
          <Promises onNext={() => scrollToSection('newyear')} />
          <NewYear onUnlockVoice={() => unlockAndGo(9, 'voice')} />

          {voiceUnlocked && (
            <VoiceSurprise onUnlockFinale={() => unlockAndGo(10, 'finale')} />
          )}

          {finaleUnlocked && (
            <FinalRevelation
              active={activeId === 'finale'}
              onGlowChange={setFinaleGlow}
            />
          )}
        </main>

        <Footer />
      </div>
    </HeartBurstProvider>
  );
}
