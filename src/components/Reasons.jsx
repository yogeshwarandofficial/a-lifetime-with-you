import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Heart, RotateCw } from 'lucide-react';
import { REASONS } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function Reasons({ onNext }) {
  const [flipped, setFlipped] = useState({});
  const { spawnHearts } = useHeartBurst();

  const toggleCard = (e, num) => {
    const willFlip = !flipped[num];
    setFlipped((prev) => ({ ...prev, [num]: willFlip }));
    if (willFlip) {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
    }
  };

  const revealAll = () => {
    const nextState = {};
    REASONS.items.forEach((item) => {
      nextState[item.number] = true;
    });
    setFlipped(nextState);
  };

  const count = Object.values(flipped).filter(Boolean).length;

  return (
    <section
      id="reasons"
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
          {REASONS.eyebrow}
        </p>
        <h2 className="font-editorial text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
          {REASONS.heading}
        </h2>
        <p className="mt-3 text-sm text-[#FFE0EA]/70 sm:text-base">
          {REASONS.subtitle}
        </p>

        <div className="mt-5 flex items-center justify-center gap-4 text-xs text-[#E8C78A]/85">
          <span className="tracking-[0.2em]">
            {count} / {REASONS.items.length} Revealed
          </span>
          {count < REASONS.items.length && (
            <button
              type="button"
              onClick={revealAll}
              className="rounded-full border border-[#E8C78A]/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#FFE0EA]/80 transition hover:border-[#FF6B9D]/60 hover:text-[#FFE0EA]"
            >
              Reveal All
            </button>
          )}
        </div>
      </motion.div>

      {/* 10 Interactive 3D Flip Cards */}
      <div className="mx-auto mt-12 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {REASONS.items.map((item, idx) => {
          const isFlipped = Boolean(flipped[item.number]);
          return (
            <motion.button
              key={item.number}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ delay: idx * 0.05, duration: 0.65 }}
              onClick={(e) => toggleCard(e, item.number)}
              aria-pressed={isFlipped}
              aria-label={`Reason ${item.number}: ${isFlipped ? item.title : 'Tap to flip'}`}
              className="perspective-1200 group h-52 w-full text-left sm:h-56"
            >
              <div
                className="preserve-3d relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                {/* Front Face */}
                <div className="backface-hidden glass-panel absolute inset-0 flex flex-col items-center justify-between rounded-2xl p-5 text-center transition group-hover:border-[#FF6B9D]/55">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#E8C78A]/75">
                    Reason
                  </span>
                  <div className="flex flex-col items-center">
                    <span className="text-gold-gradient font-editorial text-5xl font-semibold">
                      {item.number}
                    </span>
                    <Heart className="mt-2 h-4 w-4 text-[#FF6B9D]/75 transition-transform duration-300 group-hover:scale-125 group-hover:fill-[#FF6B9D]" />
                  </div>
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#FFE0EA]/55">
                    <RotateCw className="h-3 w-3" />
                    Tap to flip
                  </span>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 glass-rose absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-[#FF6B9D]/55 p-4 text-center">
                  <span className="mb-2 text-[10px] uppercase tracking-[0.28em] text-[#E8C78A]">
                    {item.number}
                  </span>
                  <h3 className="font-editorial text-xl font-medium italic leading-snug text-[#FFE0EA]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-[#FFE0EA]/78">
                    {item.detail}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onNext}
        className="glass-rose mt-12 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] transition hover:border-[#E8C78A]/70 hover:text-[#E8C78A]"
      >
        Open Three Secret Letters
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
