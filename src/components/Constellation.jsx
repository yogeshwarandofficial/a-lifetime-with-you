import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Sparkles, Star } from 'lucide-react';
import { CONSTELLATION } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function Constellation({ onNext }) {
  const [discovered, setDiscovered] = useState([]);
  const [activeStar, setActiveStar] = useState(null);
  const [foundSecret, setFoundSecret] = useState(false);
  const { triggerEasterEgg } = useHeartBurst();

  const handleStarClick = (e, star) => {
    setActiveStar(star);
    if (!discovered.includes(star.id)) {
      setDiscovered((prev) => [...prev, star.id]);
    }
    triggerEasterEgg(e, null, 8);
  };

  const handleHiddenStar = (e) => {
    setFoundSecret(true);
    triggerEasterEgg(e, CONSTELLATION.hiddenStar.message, 12);
  };

  const allFound = discovered.length === CONSTELLATION.stars.length;

  return (
    <section
      id="constellation"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="mb-3 text-[11px] uppercase tracking-[0.34em] text-[#E8C78A]/80">
          {CONSTELLATION.eyebrow}
        </p>
        <h2 className="font-editorial text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
          {CONSTELLATION.heading}
        </h2>
        <p className="mt-3 text-sm text-[#FFE0EA]/70 sm:text-base">
          {CONSTELLATION.subtitle}
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E8C78A]/25 bg-[#2A0715]/55 px-4 py-1.5 text-xs tracking-[0.2em] text-[#E8C78A]">
          <Sparkles className="h-3.5 w-3.5" />
          {discovered.length} / {CONSTELLATION.stars.length} Stars Discovered
        </div>
      </motion.div>

      {/* Interactive Sky Stage */}
      <div className="glass-panel relative mx-auto mt-10 aspect-[16/11] w-full max-w-4xl overflow-hidden rounded-3xl sm:aspect-[16/9]">
        {/* Deep nebula backdrop inside frame */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,107,157,0.16),transparent_48%),radial-gradient(circle_at_75%_65%,rgba(232,199,138,0.12),transparent_45%),linear-gradient(180deg,rgba(16,6,13,0.9),rgba(32,6,18,0.88))]"
          aria-hidden="true"
        />

        {/* SVG Constellation lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {CONSTELLATION.connections.map(([aIdx, bIdx], i) => {
            const a = CONSTELLATION.stars[aIdx];
            const b = CONSTELLATION.stars[bIdx];
            const lit = discovered.includes(a.id) && discovered.includes(b.id);
            return (
              <motion.line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={lit ? '#E8C78A' : 'rgba(255,224,234,0.2)'}
                strokeWidth={lit ? '0.35' : '0.18'}
                strokeDasharray={lit ? 'none' : '1.2 1.2'}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: lit ? 0.9 : 0.4 }}
                transition={{ duration: 0.6 }}
              />
            );
          })}
        </svg>

        {/* Secret hidden 8th star Easter egg */}
        <button
          type="button"
          onClick={handleHiddenStar}
          aria-label="Tiny twinkling secret star"
          style={{
            left: `${CONSTELLATION.hiddenStar.x}%`,
            top: `${CONSTELLATION.hiddenStar.y}%`,
          }}
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2 p-3 opacity-45 transition hover:scale-150 hover:opacity-100"
        >
          <span
            className={`block h-1.5 w-1.5 rounded-full ${
              foundSecret
                ? 'bg-[#FF6B9D] shadow-[0_0_16px_#FF6B9D]'
                : 'bg-[#E8C78A] shadow-[0_0_8px_#E8C78A]'
            }`}
          />
        </button>

        {/* Seven Main Glowing Stars */}
        {CONSTELLATION.stars.map((star) => {
          const isFound = discovered.includes(star.id);
          const isActive = activeStar?.id === star.id;

          return (
            <motion.button
              key={star.id}
              type="button"
              onClick={(e) => handleStarClick(e, star)}
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
              whileHover={{ scale: 1.25 }}
              whileTap={{ scale: 0.92 }}
              aria-label={`Reveal message from ${star.label}`}
              className="group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center p-2 focus-visible:outline-[#E8C78A]"
            >
              {/* Halo pulse */}
              <motion.span
                animate={{ scale: isActive ? [1, 1.8, 1] : [1, 1.45, 1], opacity: [0.55, 0.15, 0.55] }}
                transition={{ duration: 2.6 + star.id * 0.25, repeat: Infinity }}
                className={`absolute h-10 w-10 rounded-full sm:h-12 sm:w-12 ${
                  isFound ? 'bg-[#FF6B9D]/30' : 'bg-[#E8C78A]/22'
                }`}
              />

              {/* Star core */}
              <span
                className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 sm:h-9 sm:w-9 ${
                  isActive
                    ? 'border-[#FFE0EA] bg-[#FF6B9D] shadow-[0_0_28px_#FF6B9D]'
                    : isFound
                      ? 'border-[#E8C78A]/85 bg-[#5C102D]/85 shadow-[0_0_20px_rgba(232,199,138,0.55)]'
                      : 'border-[#E8C78A]/65 bg-[#2A0715]/80 shadow-[0_0_18px_rgba(232,199,138,0.35)]'
                }`}
              >
                <Star
                  className={`h-4 w-4 ${
                    isActive
                      ? 'fill-[#FFE0EA] text-[#FFE0EA]'
                      : isFound
                        ? 'fill-[#E8C78A] text-[#E8C78A]'
                        : 'text-[#FFE0EA]'
                  }`}
                />
              </span>

              <span className="mt-1.5 hidden text-[9px] uppercase tracking-[0.22em] text-[#FFE0EA]/70 sm:block">
                {star.id}
              </span>
            </motion.button>
          );
        })}

        {/* Active Message Overlay Bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-30 flex justify-center sm:inset-x-6 sm:bottom-5">
          <AnimatePresence mode="wait">
            {activeStar ? (
              <motion.div
                key={activeStar.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto glass-rose w-full max-w-xl rounded-2xl px-5 py-4 text-center"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#E8C78A]">
                  {activeStar.label}
                </p>
                <p
                  className={`mt-1.5 text-lg font-medium text-[#FFE0EA] sm:text-xl ${
                    activeStar.isTamil ? 'font-tamil' : 'font-editorial italic'
                  }`}
                >
                  “{activeStar.message}”
                </p>
                <p className="mt-1.5 text-xs text-[#FFE0EA]/68">{activeStar.note}</p>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.72 }}
                exit={{ opacity: 0 }}
                className="rounded-full bg-[#10060D]/70 px-4 py-2 text-xs tracking-[0.14em] text-[#FFE0EA]/75 backdrop-blur-sm"
              >
                Tap any glowing star above ✨
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Completion whisper */}
      <AnimatePresence>
        {allFound && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-editorial mt-7 max-w-lg text-center text-lg italic text-[#E8C78A]"
          >
            {CONSTELLATION.completeMessage}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onNext}
        className="glass-rose mt-10 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] transition hover:border-[#E8C78A]/70 hover:text-[#E8C78A]"
      >
        10 Reasons You're Special
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
