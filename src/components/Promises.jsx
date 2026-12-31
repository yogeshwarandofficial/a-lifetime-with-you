import { motion } from 'framer-motion';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';
import { PROMISES } from '../data/content';

export default function Promises({ onNext }) {
  return (
    <section
      id="promises"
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
          {PROMISES.eyebrow}
        </p>
        <h2 className="font-editorial text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
          {PROMISES.heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#FFE0EA]/70 sm:text-base">
          {PROMISES.subtitle}
        </p>
      </motion.div>

      <div className="mx-auto mt-12 w-full max-w-3xl">
        <div className="glass-panel relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10 sm:py-11">
          {/* Vertical golden thread */}
          <div
            className="pointer-events-none absolute bottom-10 left-10 top-10 hidden w-px bg-gradient-to-b from-transparent via-[#E8C78A]/40 to-transparent sm:block"
            aria-hidden="true"
          />

          <ul className="space-y-5">
            {PROMISES.items.map((promise, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex items-center gap-4 sm:gap-5"
              >
                <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8C78A]/45 bg-[#2A0715] text-[#E8C78A] shadow-[0_0_18px_rgba(232,199,138,0.2)] transition group-hover:border-[#FF6B9D] group-hover:text-[#FF6B9D]">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                </span>
                <span className="font-editorial text-xl font-medium text-[#FFE0EA] transition group-hover:text-[#fff1f6] sm:text-2xl">
                  {promise}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* Tamil promise verse */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="mt-10 rounded-2xl border border-[#FF6B9D]/25 bg-[#5C102D]/28 px-6 py-5 text-center"
          >
            <Sparkles className="mx-auto mb-2.5 h-4 w-4 text-[#E8C78A]" />
            <p className="font-tamil whitespace-pre-line text-sm text-[#FFE0EA]/90 sm:text-base">
              {PROMISES.tamil}
            </p>
          </motion.div>
        </div>
      </div>

      <button
        type="button"
        onClick={onNext}
        className="glass-rose mt-12 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] transition hover:border-[#E8C78A]/70 hover:text-[#E8C78A]"
      >
        Step Into 2027
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
