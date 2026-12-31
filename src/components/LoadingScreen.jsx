import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#10060D] px-6 text-center"
    >
      <motion.div
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-7 rounded-full border border-[#E8C78A]/25 bg-[#2A0715]/70 p-6 shadow-[0_0_55px_rgba(255,107,157,0.3)]"
      >
        <Heart className="h-9 w-9 fill-[#FF6B9D] text-[#FF6B9D]" />
      </motion.div>

      <p className="font-editorial text-xs uppercase tracking-[0.42em] text-[#E8C78A]/80">
        Preparing a little world
      </p>
      <h1 className="font-editorial mt-3 text-3xl font-medium italic tracking-wide text-[#FFE0EA] sm:text-4xl">
        For Monika Sri
      </h1>

      <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-[#FFE0EA]/12">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#E8C78A] to-transparent"
        />
      </div>
    </motion.div>
  );
}
