import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CHAPTERS, META } from './data/content';
import { HeartBurstProvider } from './components/HeartBurstContext';
import AmbientBackdrop from './components/AmbientBackdrop';
import LoadingScreen from './components/LoadingScreen';
import WelcomeGate from './components/WelcomeGate';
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
  const [entered, setEntered] = useState(false);
  const [activeId, setActiveId] = useState('intro');
  // Chapters 0..8 are open for gentle exploration; Voice (9) & Finale (10) unlock progressively
  const [unlockedIndex, setUnlockedIndex] = useState(8);
  const [finaleGlow, setFinaleGlow] = useState(false);
  const [pendingScrollId, setPendingScrollId] = useState(null);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const [bgmMuted, setBgmMuted] = useState(false);
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const bgmRef = useRef(null);

  const tryStartBgm = useCallback(async () => {
    const el = bgmRef.current;
    if (!el || bgmMuted || isVoicePlaying) return false;
    el.volume = 0.45;
    try {
      await el.play();
      setBgmPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [bgmMuted, isVoicePlaying]);

  // Attempt immediate autoplay on mount; if browser blocks it, start on first user gesture
  useEffect(() => {
    tryStartBgm();

    const onFirstGesture = async () => {
      const ok = await tryStartBgm();
      if (ok) {
        window.removeEventListener('pointerdown', onFirstGesture);
        window.removeEventListener('keydown', onFirstGesture);
        window.removeEventListener('touchstart', onFirstGesture);
      }
    };

    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
    };
  }, [tryStartBgm]);

  // Pause BGM while voice message plays; resume BGM otherwise
  useEffect(() => {
    const el = bgmRef.current;
    if (!el) return;

    if (isVoicePlaying || bgmMuted) {
      el.pause();
      setBgmPlaying(false);
    } else {
      el.volume = 0.45;
      el.play()
        .then(() => setBgmPlaying(true))
        .catch(() => setBgmPlaying(false));
    }
  }, [isVoicePlaying, bgmMuted]);

  const handleWelcomeContinue = useCallback(() => {
    setEntered(true);
    setBgmMuted(false);
    const el = bgmRef.current;
    if (el) {
      el.muted = false;
      el.volume = 0.45;
      el.play()
        .then(() => setBgmPlaying(true))
        .catch(() => setBgmPlaying(false));
    }
  }, []);

  const toggleBgm = useCallback(() => {
    setBgmMuted((prev) => !prev);
  }, []);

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
      <AnimatePresence>
        {!loading && !entered && <WelcomeGate onContinue={handleWelcomeContinue} />}
      </AnimatePresence>

      <audio
        ref={bgmRef}
        src={encodeURI(META.bgmPath)}
        loop
        preload="auto"
      />

      <div className="relative min-h-screen w-full overflow-x-clip">
        <AmbientBackdrop
          dim={activeId === 'finale' && !finaleGlow}
          warmGlow={activeId === 'finale' && finaleGlow}
        />

        <ChapterNav
          activeId={activeId}
          unlockedIndex={unlockedIndex}
          onJump={scrollToSection}
          bgmMuted={bgmMuted}
          bgmPlaying={bgmPlaying}
          isVoicePlaying={isVoicePlaying}
          onToggleBgm={toggleBgm}
        />

        <main className="relative z-10 w-full">
          <Intro
            onEnter={() => {
              tryStartBgm();
              scrollToSection('letter');
            }}
          />
          <LoveLetter onNext={() => scrollToSection('memories')} />
          <Memories onNext={() => scrollToSection('beauty')} />
          <HerBeauty onNext={() => scrollToSection('constellation')} />
          <Constellation onNext={() => scrollToSection('reasons')} />
          <Reasons onNext={() => scrollToSection('secrets')} />
          <SecretLetters onNext={() => scrollToSection('promises')} />
          <Promises onNext={() => scrollToSection('newyear')} />
          <NewYear onUnlockVoice={() => unlockAndGo(9, 'voice')} />

          {voiceUnlocked && (
            <VoiceSurprise
              onUnlockFinale={() => unlockAndGo(10, 'finale')}
              onVoicePlayChange={setIsVoicePlaying}
            />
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
