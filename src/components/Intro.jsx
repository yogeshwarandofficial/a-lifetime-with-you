import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart, Sparkles } from 'lucide-react';
import { INTRO, META } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function Intro({ onEnter }) {
  const [step, setStep] = useState(0);
  const { triggerEasterEgg } = useHeartBurst();

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 500),
      setTimeout(() => setStep(2), 2000),
      setTimeout(() => setStep(3), 3700),
      setTimeout(() => setStep(4), 5100),
      setTimeout(() => setStep(5), 6200),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section
      id="intro"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 py-24 text-center"
    >
      {/* Subtle central halo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B9D]/10 blur-[110px] sm:h-[520px] sm:w-[520px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.38em] text-[#E8C78A]/85 sm:text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#E8C78A]" />
          {META.occasion} • For {META.girlfriend}
          <Sparkles className="h-3.5 w-3.5 text-[#E8C78A]" />
        </motion.p>

        {/* Interactive glowing heart */}
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => triggerEasterEgg(e, INTRO.heartEasterEgg, 12)}
          aria-label="Tap the glowing heart"
          className="animate-heart-pulse group mb-9 flex h-20 w-20 items-center justify-center rounded-full border border-[#FF6B9D]/35 bg-[#5C102D]/35 backdrop-blur-sm transition hover:border-[#E8C78A]/70 sm:h-24 sm:w-24"
        >
          <Heart className="h-9 w-9 fill-[#FF6B9D] text-[#FF6B9D] transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10" />
        </motion.button>

        {/* Staged cinematic lines */}
        <div className="min-h-[210px] space-y-5 sm:min-h-[225px]">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 18 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-4xl font-medium italic tracking-wide text-[#FFE0EA] sm:text-6xl"
          >
            {INTRO.lines[0]}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 16 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-xl font-normal leading-relaxed text-[#FFE0EA]/90 sm:text-2xl"
          >
            {INTRO.lines[1]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 16 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-xl italic text-[#E8C78A] sm:text-2xl"
          >
            {INTRO.lines[2]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: step >= 4 ? 1 : 0, y: step >= 4 ? 0 : 14 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-tamil mx-auto max-w-lg whitespace-pre-line pt-3 text-base text-[#FFE0EA]/85 sm:text-lg"
          >
            {INTRO.tamil}
          </motion.p>
        </div>

        {/* Glowing Enter button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: step >= 5 ? 1 : 0, y: step >= 5 ? 0 : 16 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={(e) => {
              triggerEasterEgg(e, null, 10);
              onEnter();
            }}
            className="btn-glow rounded-full px-8 py-4 text-sm font-medium tracking-[0.14em] text-[#FFE0EA] sm:px-10 sm:text-base"
          >
            {INTRO.cta}
          </button>

          {step < 5 && (
            <button
              type="button"
              onClick={() => setStep(5)}
              className="text-xs tracking-[0.2em] text-[#E8C78A]/60 underline-offset-4 hover:text-[#E8C78A]"
            >
              Show button
            </button>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: step >= 5 ? 0.65 : 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-10 flex items-center gap-1.5 text-[11px] tracking-[0.26em] text-[#FFE0EA]/60 uppercase"
        >
          <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#E8C78A]" />
          {META.title}
        </motion.p>
      </div>
    </section>
  );
}
