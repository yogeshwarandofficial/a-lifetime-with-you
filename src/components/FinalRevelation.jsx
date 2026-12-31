import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Heart, Pause, Play, RotateCcw } from 'lucide-react';
import { FINAL_REVELATION } from '../data/content';
import FireworksCanvas from './FireworksCanvas';
import { useHeartBurst } from './HeartBurstContext';

export default function FinalRevelation({ onGlowChange, active }) {
  const timeline = useMemo(
    () => [
      ...FINAL_REVELATION.introSequence.map((item) => ({ ...item, phase: 'dark' })),
      ...FINAL_REVELATION.glowSequence.map((item) => ({ ...item, phase: 'glow' })),
      ...FINAL_REVELATION.finalePre.map((text, idx) => ({
        text,
        pause: idx === 2 ? 3600 : 2800,
        style: 'pre',
        phase: 'climax',
      })),
      { text: '__CLIMAX__', pause: 0, phase: 'finale' },
    ],
    []
  );

  const [started, setStarted] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { triggerEasterEgg } = useHeartBurst();

  const current = timeline[stepIndex];
  const isFinale = current.phase === 'finale';
  const showRoseGlow = started && (current.phase === 'glow' || current.phase === 'climax' || isFinale);

  useEffect(() => {
    onGlowChange?.(showRoseGlow);
  }, [showRoseGlow, onGlowChange]);

  useEffect(() => {
    if (!active || !started || paused || isFinale) return;
    const timer = setTimeout(() => {
      setStepIndex((i) => Math.min(i + 1, timeline.length - 1));
    }, current.pause);
    return () => clearTimeout(timer);
  }, [active, started, paused, isFinale, current.pause, timeline.length]);

  const advance = () => {
    if (!started) {
      setStarted(true);
      return;
    }
    if (!isFinale) {
      setStepIndex((i) => Math.min(i + 1, timeline.length - 1));
    }
  };

  const restart = () => {
    setStepIndex(0);
    setPaused(false);
    setStarted(true);
  };

  return (
    <section
      id="finale"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-8"
    >
      {/* Golden Fireworks during Finale */}
      {isFinale && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <FireworksCanvas active={isFinale} intensity="normal" />
        </div>
      )}

      {/* Soft cinematic rose glow blooming behind the heart */}
      <motion.div
        animate={{
          opacity: isFinale ? 1 : showRoseGlow ? 0.65 : 0.14,
          scale: isFinale ? 1.2 : showRoseGlow ? 1 : 0.72,
        }}
        transition={{ duration: 2.4, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,157,0.38)_0%,rgba(92,16,45,0.22)_46%,transparent_72%)] blur-[70px] sm:h-[620px] sm:w-[620px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
        {/* Central glowing heart */}
        <motion.button
          type="button"
          onClick={(e) =>
            triggerEasterEgg(
              e,
              'Not just another year — a whole lifetime, side by side. ❤️',
              14
            )
          }
          animate={{
            scale: isFinale ? [1, 1.12, 1] : [1, 1.06, 1],
          }}
          transition={{ duration: isFinale ? 2.4 : 3.4, repeat: Infinity, ease: 'easeInOut' }}
          aria-label="Glowing heart — tap to release floating hearts"
          className="mb-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#FF6B9D]/45 bg-[#2A0715]/60 shadow-[0_0_55px_rgba(255,107,157,0.45)] backdrop-blur-sm sm:h-24 sm:w-24"
        >
          <Heart className="h-9 w-9 fill-[#FF6B9D] text-[#FF6B9D] drop-shadow-[0_0_16px_#FF6B9D] sm:h-11 sm:w-11" />
        </motion.button>

        {!started ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center"
          >
            <p className="text-[11px] uppercase tracking-[0.38em] text-[#E8C78A]/80">
              Chapter Eleven • Final Revelation
            </p>
            <h2 className="font-editorial mt-4 text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
              Take a breath, Monika Sri.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FFE0EA]/70">
              This is the truest thing in my heart. Let the words unfold slowly.
            </p>
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="btn-glow mt-10 rounded-full px-9 py-4 text-sm font-medium tracking-[0.18em] text-[#FFE0EA]"
            >
              Begin the Final Scene
            </button>
          </motion.div>
        ) : !isFinale ? (
          <div className="flex min-h-[260px] w-full flex-col items-center justify-center sm:min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={stepIndex}
                initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className={
                  current.style === 'hero'
                    ? 'font-editorial text-5xl font-medium italic text-[#FFE0EA] sm:text-7xl'
                    : current.style === 'caps-gold'
                      ? 'text-gold-gradient font-editorial text-3xl font-semibold tracking-wide sm:text-5xl'
                      : current.style === 'caps-soft'
                        ? 'font-editorial text-2xl font-medium tracking-[0.08em] text-[#FF9EC2] sm:text-4xl'
                        : current.style === 'pre'
                          ? 'font-editorial text-2xl font-semibold tracking-[0.06em] text-[#FFE0EA] sm:text-4xl'
                          : current.style === 'italic'
                            ? 'font-editorial max-w-2xl text-2xl italic leading-relaxed text-[#E8C78A] sm:text-4xl'
                            : 'font-editorial max-w-2xl text-2xl font-normal leading-relaxed text-[#FFE0EA]/95 sm:text-4xl'
                }
              >
                {current.text}
              </motion.p>
            </AnimatePresence>

            {/* Discreet playback controls */}
            <div className="mt-14 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume narration' : 'Pause narration'}
                className="glass-panel flex h-10 w-10 items-center justify-center rounded-full text-[#FFE0EA]/80 transition hover:border-[#E8C78A]/60"
              >
                {paused ? <Play className="ml-0.5 h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={advance}
                className="glass-panel inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[#FFE0EA]/80 transition hover:border-[#FF6B9D]/60"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setStepIndex(timeline.length - 1)}
                className="px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-[#E8C78A]/55 transition hover:text-[#E8C78A]"
              >
                Skip to end
              </button>
            </div>

            {/* Subtle progress indicator */}
            <div className="mt-6 h-[2px] w-44 overflow-hidden rounded-full bg-[#FFE0EA]/12">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#E8C78A] transition-all duration-700"
                style={{ width: `${((stepIndex + 1) / timeline.length) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            {/* Large unforgettable climax typography */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 1 }}
              className="font-editorial text-2xl tracking-[0.28em] text-[#E8C78A] uppercase sm:text-4xl"
            >
              {FINAL_REVELATION.climaxLine1}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.75, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-rose-gradient font-editorial mt-4 text-4xl font-semibold leading-tight tracking-wide sm:text-6xl md:text-7xl"
            >
              {FINAL_REVELATION.climaxLine2}
            </motion.h2>

            {/* Tamil emotional closing */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1.2 }}
              className="glass-rose mt-10 max-w-2xl rounded-3xl px-6 py-7 sm:px-10 sm:py-8"
            >
              <p className="font-tamil whitespace-pre-line text-sm text-[#FFE0EA]/92 sm:text-base">
                {FINAL_REVELATION.tamilClosing}
              </p>
            </motion.div>

            {/* Final Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.3, duration: 1.2 }}
              className="mt-10 space-y-1 text-center"
            >
              <p className="font-handwritten whitespace-pre-line text-2xl leading-relaxed text-[#E8C78A] sm:text-3xl">
                {FINAL_REVELATION.finalSignature}
              </p>
              <p className="pt-5 text-xs italic tracking-wide text-[#FFE0EA]/55">
                {FINAL_REVELATION.whisper}
              </p>
            </motion.div>

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
              onClick={restart}
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#E8C78A]/30 px-5 py-2 text-[11px] uppercase tracking-[0.24em] text-[#E8C78A]/85 transition hover:border-[#FF6B9D] hover:text-[#FFE0EA]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Final Scene
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
