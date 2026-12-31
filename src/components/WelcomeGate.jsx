import { motion } from 'framer-motion';
import { Heart, Music, Sparkles } from 'lucide-react';
import { useHeartBurst } from './HeartBurstContext';

export default function WelcomeGate({ onContinue }) {
  const { triggerEasterEgg } = useHeartBurst();

  const handleClick = (e) => {
    triggerEasterEgg(e, null, 12);
    onContinue();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-[#10060D]/92 px-5 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
    >
      {/* Soft ambient rose halo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B9D]/18 blur-[120px] sm:h-[500px] sm:w-[500px]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass-rose relative z-10 w-full max-w-lg rounded-3xl border border-[#E8C78A]/40 px-7 py-10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.7)] sm:px-11 sm:py-12"
      >
        {/* Glowing Heart */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#FF6B9D]/45 bg-[#5C102D]/55 shadow-[0_0_32px_rgba(255,107,157,0.4)]"
        >
          <Heart className="h-7 w-7 fill-[#FF6B9D] text-[#FF6B9D]" />
        </motion.div>

        <p className="mb-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.34em] text-[#E8C78A]/85">
          <Sparkles className="h-3 w-3 text-[#E8C78A]" />
          For Monika Sri • 2027
          <Sparkles className="h-3 w-3 text-[#E8C78A]" />
        </p>

        <h2 className="font-editorial text-2xl font-medium italic leading-relaxed text-[#FFE0EA] sm:text-4xl">
          “un kadhalanim oru china wish ah explore pana ready ah ?”
        </h2>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs tracking-wide text-[#E8C78A]/80">
          <Music className="h-3.5 w-3.5" />
          Sound will turn on softly as we begin
        </p>

        <button
          type="button"
          onClick={handleClick}
          className="btn-glow mt-8 inline-flex items-center gap-2 rounded-full px-9 py-4 text-sm font-medium tracking-[0.16em] text-[#FFE0EA] sm:text-base"
        >
          Us &amp; Continue ❤️
        </button>
      </motion.div>
    </motion.div>
  );
}
