import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Heart, Lock, MailOpen, X } from 'lucide-react';
import { SECRET_LETTERS } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function SecretLetters({ onNext }) {
  const [openedIds, setOpenedIds] = useState([]);
  const [activeLetter, setActiveLetter] = useState(null);
  const { triggerEasterEgg } = useHeartBurst();

  const openEnvelope = (e, letter) => {
    setActiveLetter(letter);
    if (!openedIds.includes(letter.id)) {
      setOpenedIds((prev) => [...prev, letter.id]);
    }
    triggerEasterEgg(e, null, 9);
  };

  return (
    <section
      id="secrets"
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
          {SECRET_LETTERS.eyebrow}
        </p>
        <h2 className="font-editorial text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
          {SECRET_LETTERS.heading}
        </h2>
        <p className="mt-3 text-sm text-[#FFE0EA]/70 sm:text-base">
          {SECRET_LETTERS.subtitle}
        </p>
      </motion.div>

      {/* Three Locked Romantic Envelopes */}
      <div className="mx-auto mt-12 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
        {SECRET_LETTERS.letters.map((letter, idx) => {
          const isOpened = openedIds.includes(letter.id);
          return (
            <motion.button
              key={letter.id}
              type="button"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.12, duration: 0.7 }}
              whileHover={{ y: -6 }}
              onClick={(e) => openEnvelope(e, letter)}
              className="group relative flex flex-col items-center rounded-2xl border border-[#E8C78A]/30 bg-gradient-to-b from-[#490c24]/85 to-[#210612]/92 p-7 text-center shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition hover:border-[#FF6B9D]/65 hover:shadow-[0_24px_65px_rgba(255,107,157,0.18)]"
            >
              {/* Wax / Lock badge */}
              <div
                className={`mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isOpened
                    ? 'border-[#E8C78A]/70 bg-[#FF6B9D]/25 text-[#E8C78A]'
                    : 'border-[#E8C78A]/65 bg-gradient-to-br from-[#8c1841] to-[#4a0920] text-[#FFE0EA] shadow-[0_0_24px_rgba(255,107,157,0.3)] group-hover:scale-105'
                }`}
              >
                {isOpened ? (
                  <MailOpen className="h-7 w-7" />
                ) : (
                  <Lock className="h-6 w-6" />
                )}
              </div>

              <span className="text-[10px] uppercase tracking-[0.32em] text-[#E8C78A]/85">
                {letter.tag}
              </span>

              <h3 className="font-editorial mt-3 text-2xl font-medium italic leading-snug text-[#FFE0EA]">
                “{letter.prompt}”
              </h3>

              <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#E8C78A]/25 px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[#FFE0EA]/75 transition group-hover:border-[#E8C78A]/60 group-hover:text-[#E8C78A]">
                <Heart className="h-3 w-3 fill-[#FF6B9D] text-[#FF6B9D]" />
                {isOpened ? 'Read Again' : 'Break the Seal'}
              </span>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onNext}
        className="glass-rose mt-12 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] transition hover:border-[#E8C78A]/70 hover:text-[#E8C78A]"
      >
        My Promises for 2027
        <ArrowDown className="h-3.5 w-3.5" />
      </button>

      {/* Revealed Secret Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0a0308]/88 p-5 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeLetter.prompt}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="letter-paper relative w-full max-w-lg rounded-2xl px-7 py-9 text-center text-[#381020] sm:px-10 sm:py-11"
            >
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close secret letter"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#5C102D]/20 text-[#5C102D] transition hover:bg-[#5C102D]/10"
              >
                <X className="h-4 w-4" />
              </button>

              <Heart className="mx-auto mb-3 h-6 w-6 fill-[#a31d4c] text-[#a31d4c]" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#7a1e41]/75">
                {activeLetter.tag} • {activeLetter.prompt}
              </p>

              <p
                className={`mt-6 text-2xl leading-relaxed text-[#450e23] sm:text-3xl ${
                  activeLetter.hasTamil ? 'font-tamil font-medium' : 'font-handwritten'
                }`}
              >
                {activeLetter.body}
              </p>

              <div className="mx-auto my-6 h-px w-20 bg-[#5C102D]/20" />

              <p className="font-handwritten text-xl text-[#7a1236] sm:text-2xl">
                {activeLetter.sign}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
