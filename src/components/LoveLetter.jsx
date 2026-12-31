import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';
import { LOVE_LETTER } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function LoveLetter({ onNext }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sealBroken, setSealBroken] = useState(false);
  const { triggerEasterEgg } = useHeartBurst();

  const handleOpen = (e) => {
    if (isOpen) return;
    setSealBroken(true);
    triggerEasterEgg(e, null, 12);
    setTimeout(() => {
      setIsOpen(true);
    }, 320);
  };

  return (
    <section
      id="letter"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-3xl text-center"
      >
        <p className="mb-3 text-[11px] uppercase tracking-[0.34em] text-[#E8C78A]/80">
          Chapter Two • Handwritten
        </p>
        <h2 className="font-editorial text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
          {LOVE_LETTER.heading}
        </h2>
        <p className="mt-3 text-sm text-[#FFE0EA]/65">
          {isOpen ? 'Read slowly, from my heart to yours.' : LOVE_LETTER.subhint}
        </p>
      </motion.div>

      {/* 3D Interactive Envelope */}
      <div className="perspective-1200 relative mx-auto mt-12 w-full max-w-xl">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={handleOpen}
              initial={{ opacity: 0, y: 28, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Open love letter from Golu Golu"
              className="group relative mx-auto block aspect-[16/10] w-full max-w-md cursor-pointer rounded-2xl text-left focus-visible:outline-[#E8C78A]"
            >
              {/* Envelope shadow glow */}
              <div
                className="absolute -inset-4 rounded-3xl bg-[#FF6B9D]/18 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Envelope body */}
              <div className="preserve-3d relative h-full w-full overflow-hidden rounded-2xl border border-[#E8C78A]/45 bg-gradient-to-br from-[#5C102D] via-[#3f0a1f] to-[#240612] shadow-[0_28px_70px_rgba(0,0,0,0.6)]">
                {/* Inner parchment peek */}
                <div className="absolute inset-x-6 bottom-5 top-10 rounded-t-lg border border-[#E8C78A]/20 bg-[#fff3ed]/10" />

                {/* Left & Right envelope folds */}
                <svg
                  viewBox="0 0 400 250"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <polygon points="0,0 205,132 0,250" fill="#4c0c24" opacity="0.88" />
                  <polygon points="400,0 195,132 400,250" fill="#440a20" opacity="0.92" />
                  <polygon points="0,250 200,118 400,250" fill="#320717" />
                  <line x1="0" y1="250" x2="200" y2="118" stroke="#E8C78A" strokeOpacity="0.22" />
                  <line x1="400" y1="250" x2="200" y2="118" stroke="#E8C78A" strokeOpacity="0.22" />
                </svg>

                {/* Animated Top Flap */}
                <motion.div
                  animate={{ rotateX: sealBroken ? -168 : 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute inset-x-0 top-0 z-20 h-[58%]"
                >
                  <svg
                    viewBox="0 0 400 145"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 400,0 200,140" fill="#6b1435" />
                    <polyline
                      points="0,0 200,140 400,0"
                      fill="none"
                      stroke="#E8C78A"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                  </svg>
                </motion.div>

                {/* Heart-shaped wax seal */}
                <motion.div
                  animate={
                    sealBroken
                      ? { scale: 0, opacity: 0, rotate: 20 }
                      : { scale: [1, 1.06, 1], opacity: 1 }
                  }
                  transition={
                    sealBroken
                      ? { duration: 0.35 }
                      : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="absolute left-1/2 top-[53%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E8C78A]/80 bg-gradient-to-br from-[#a31d4c] via-[#7a1236] to-[#4a0920] shadow-[0_10px_28px_rgba(0,0,0,0.6),0_0_24px_rgba(255,107,157,0.45)] sm:h-[72px] sm:w-[72px]"
                >
                  <Heart className="h-7 w-7 fill-[#FFE0EA] text-[#FFE0EA] drop-shadow-[0_0_8px_rgba(255,224,234,0.65)]" />
                </motion.div>

                {/* Bottom address stamp */}
                <div className="absolute bottom-4 left-0 right-0 z-10 text-center">
                  <p className="font-handwritten text-xl text-[#E8C78A] sm:text-2xl">
                    For Monika Sri
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#FFE0EA]/60">
                    Tap the wax seal
                  </p>
                </div>
              </div>
            </motion.button>
          ) : (
            <motion.article
              key="opened-letter"
              initial={{ opacity: 0, y: 45, rotateX: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="letter-paper relative mx-auto w-full rounded-2xl px-6 py-9 text-[#381020] sm:px-11 sm:py-12"
            >
              {/* Decorative corner flourish */}
              <div className="mb-6 flex items-center justify-between border-b border-[#5C102D]/15 pb-4">
                <span className="font-editorial text-xs uppercase tracking-[0.3em] text-[#7a1e41]/80">
                  Private Letter • New Year Eve
                </span>
                <button
                  type="button"
                  onClick={(e) =>
                    triggerEasterEgg(
                      e,
                      'Written slowly, rewritten twice, and meant with every bit of my heart.',
                      8
                    )
                  }
                  aria-label="Tap heart seal"
                  className="text-[#a31d4c] transition hover:scale-110"
                >
                  <Heart className="h-5 w-5 fill-[#a31d4c]" />
                </button>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.7 }}
                className="font-handwritten mb-6 text-3xl font-bold text-[#6c1334] sm:text-4xl"
              >
                {LOVE_LETTER.salutation}
              </motion.p>

              <div className="space-y-4 text-[17px] leading-relaxed text-[#3a1222] sm:text-[19px]">
                {LOVE_LETTER.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + idx * 0.16, duration: 0.75 }}
                    className="font-handwritten text-[22px] leading-[1.55] text-[#3a1222] sm:text-[25px]"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* Tamil closing */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + LOVE_LETTER.paragraphs.length * 0.16 + 0.15, duration: 0.9 }}
                className="mt-8 rounded-xl border border-[#7a1e41]/18 bg-[#7a1e41]/[0.06] px-5 py-4"
              >
                <p className="font-tamil whitespace-pre-line text-sm font-medium text-[#5c102d] sm:text-base">
                  {LOVE_LETTER.tamilClosing}
                </p>
              </motion.div>

              {/* Signature */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 + LOVE_LETTER.paragraphs.length * 0.16 + 0.45, duration: 0.9 }}
                className="mt-8 flex flex-col items-end gap-1"
              >
                <span className="text-xs uppercase tracking-[0.26em] text-[#7a1e41]/70">
                  Always yours,
                </span>
                <p className="font-handwritten text-3xl font-bold text-[#7a1236] sm:text-4xl">
                  {LOVE_LETTER.signature}
                </p>
              </motion.div>

              <div className="mt-8 flex items-center justify-between border-t border-[#5C102D]/12 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setSealBroken(false);
                  }}
                  className="text-xs uppercase tracking-[0.22em] text-[#7a1e41]/75 underline-offset-4 hover:text-[#5c102d] hover:underline"
                >
                  Fold Envelope
                </button>
                <Sparkles className="h-4 w-4 text-[#b3823d]" />
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      {/* Continue trigger */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.8 }}
        className="mt-14 text-center"
      >
        <button
          type="button"
          onClick={onNext}
          className="glass-rose inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] transition hover:border-[#E8C78A]/70 hover:text-[#E8C78A]"
        >
          {LOVE_LETTER.cta}
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </motion.div>
    </section>
  );
}
