import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { FOOTER_SECRET } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function Footer() {
  const [open, setOpen] = useState(false);
  const { triggerEasterEgg } = useHeartBurst();

  return (
    <footer className="relative z-10 border-t border-[#E8C78A]/12 px-6 py-12 text-center">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
        <button
          type="button"
          onClick={(e) => {
            setOpen((v) => !v);
            triggerEasterEgg(e, null, 8);
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E8C78A]/20 px-4 py-1.5 text-[11px] tracking-[0.22em] text-[#E8C78A]/75 transition hover:border-[#FF6B9D]/55 hover:text-[#FFE0EA]"
        >
          <Sparkles className="h-3 w-3" />
          {FOOTER_SECRET.secretTrigger}
        </button>

        <AnimatePresence>
          {open && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="glass-rose mt-2 max-w-md rounded-2xl px-5 py-4 font-editorial text-base italic leading-relaxed text-[#FFE0EA]"
            >
              “{FOOTER_SECRET.secretMessage}”
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-2 flex items-center gap-1.5 text-xs tracking-[0.18em] text-[#FFE0EA]/45">
          <Heart className="h-3 w-3 fill-[#FF6B9D]/70 text-[#FF6B9D]/70" />
          {FOOTER_SECRET.hint}
        </p>
      </div>
    </footer>
  );
}
