import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { META, NEW_YEAR } from '../data/content';
import FireworksCanvas from './FireworksCanvas';

function getTimeLeft() {
  const target = new Date(META.targetDateIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    arrived: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function NewYear({ onUnlockVoice }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());
  const [previewCelebration, setPreviewCelebration] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const showCelebration = timeLeft.arrived || previewCelebration;

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      id="newyear"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-8"
    >
      {/* Golden Canvas Fireworks */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <FireworksCanvas
          active={showCelebration}
          intensity={showCelebration ? 'normal' : 'soft'}
        />
      </div>

      {/* Subtle warm radial burst */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8C78A]/10 blur-[120px] sm:h-[600px] sm:w-[600px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <p className="mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.36em] text-[#E8C78A]/85">
          <Sparkles className="h-3.5 w-3.5" />
          {NEW_YEAR.eyebrow}
          <Sparkles className="h-3.5 w-3.5" />
        </p>

        {!showCelebration ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="w-full"
          >
            <h2 className="font-editorial text-4xl font-medium italic text-[#FFE0EA] sm:text-6xl">
              {NEW_YEAR.countdownTitle}
            </h2>
            <p className="mt-3 text-sm text-[#FFE0EA]/70">
              January 1, 2027 • 00:00 Local Time
            </p>

            {/* Countdown Grid */}
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {units.map((u) => (
                <div
                  key={u.label}
                  className="glass-panel flex flex-col items-center rounded-2xl px-4 py-6"
                >
                  <span className="text-gold-gradient font-editorial text-5xl font-semibold tabular-nums sm:text-6xl">
                    {String(u.value).padStart(2, '0')}
                  </span>
                  <span className="mt-2 text-[10px] uppercase tracking-[0.28em] text-[#FFE0EA]/70">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPreviewCelebration(true)}
              className="mt-8 rounded-full border border-[#E8C78A]/35 px-5 py-2 text-[11px] uppercase tracking-[0.24em] text-[#E8C78A]/90 transition hover:border-[#FF6B9D]/70 hover:text-[#FFE0EA]"
            >
              Celebrate Midnight Now
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <h2 className="text-gold-gradient font-editorial text-5xl font-semibold tracking-wide sm:text-7xl">
              {NEW_YEAR.heading}
            </h2>

            <div className="mt-8 space-y-2.5">
              {NEW_YEAR.lines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.22, duration: 0.8 }}
                  className="font-editorial text-xl italic text-[#FFE0EA]/95 sm:text-3xl"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.9 }}
              className="glass-rose mx-auto mt-10 max-w-xl rounded-2xl px-6 py-6"
            >
              <p className="font-tamil text-lg font-medium text-[#E8C78A] sm:text-xl">
                {NEW_YEAR.tamilHeading}
              </p>
              <p className="font-tamil mt-3 text-sm text-[#FFE0EA]/88 sm:text-base">
                {NEW_YEAR.tamilBody}
              </p>
            </motion.div>

            {!timeLeft.arrived && previewCelebration && (
              <button
                type="button"
                onClick={() => setPreviewCelebration(false)}
                className="mt-6 text-xs uppercase tracking-[0.22em] text-[#E8C78A]/65 underline-offset-4 hover:text-[#E8C78A] hover:underline"
              >
                Back to live countdown
              </button>
            )}
          </motion.div>
        )}

        {/* Reveal Hidden Voice Surprise Chapter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-14"
        >
          <button
            type="button"
            onClick={onUnlockVoice}
            className="btn-glow inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#FFE0EA] sm:text-sm"
          >
            {NEW_YEAR.cta}
            <ArrowDown className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
