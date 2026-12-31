import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  X,
} from 'lucide-react';
import { MEMORIES, MEMORIES_META } from '../data/memories';
import { useHeartBurst } from './HeartBurstContext';

function MemoryImage({ memory, className = '', onStatus }) {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
  }, [memory.src]);

  const handleLoad = () => {
    setStatus('loaded');
    onStatus?.('loaded');
  };

  const handleError = () => {
    setStatus('missing');
    onStatus?.('missing');
  };

  return (
    <div className={`relative overflow-hidden bg-[#1e0814] ${className}`}>
      {/* Soft blurred ambient backdrop so portrait & landscape photos both look seamless */}
      {status === 'loaded' && (
        <img
          src={memory.src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl"
        />
      )}

      {status !== 'missing' && (
        <img
          src={memory.src}
          alt={memory.title}
          loading="lazy"
          onLoad={handleLoad}
          onError={handleError}
          className={`relative z-10 h-full w-full object-contain transition-opacity duration-700 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {status !== 'loaded' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#5C102D_0%,#2A0715_58%,#10060D_100%)] p-6 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#E8C78A]/35 bg-[#10060D]/55 shadow-[0_0_28px_rgba(255,107,157,0.2)]">
            <Camera className="h-6 w-6 text-[#E8C78A]" />
          </div>
          <p className="font-editorial text-xl italic text-[#FFE0EA]">
            {memory.title}
          </p>
          <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-[#FFE0EA]/65">
            Waiting for your real photograph
          </p>
          <code className="mt-3 rounded-full border border-[#E8C78A]/25 bg-[#10060D]/70 px-3 py-1 text-[10px] tracking-wider text-[#E8C78A]">
            {MEMORIES_META.folderHint}
            {memory.filename}
          </code>
        </div>
      )}
    </div>
  );
}

export default function Memories({ onNext }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [revealedSecrets, setRevealedSecrets] = useState({});
  const { triggerEasterEgg } = useHeartBurst();

  const current = MEMORIES[activeIndex];

  const prev = () => {
    setActiveIndex((idx) => (idx - 1 + MEMORIES.length) % MEMORIES.length);
  };

  const next = () => {
    setActiveIndex((idx) => (idx + 1) % MEMORIES.length);
  };

  const handleDoubleClick = (e, memory) => {
    setRevealedSecrets((s) => ({ ...s, [memory.id]: true }));
    triggerEasterEgg(e, memory.secretCaption, 11);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <section
      id="memories"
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
          {MEMORIES_META.eyebrow}
        </p>
        <h2 className="font-editorial text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
          {MEMORIES_META.heading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#FFE0EA]/70 sm:text-base">
          {MEMORIES_META.subtitle}
        </p>
      </motion.div>

      {/* Main Single-Photo Polaroid Showcase */}
      <div className="relative mx-auto mt-12 flex w-full max-w-3xl flex-col items-center">
        <div className="relative flex w-full items-center justify-center gap-3 sm:gap-7">
          {/* Prev button */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous memory"
            className="glass-panel flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#FFE0EA] transition hover:border-[#FF6B9D]/60 hover:text-[#E8C78A] sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Polaroid Frame */}
          <div className="relative w-full max-w-[340px] sm:max-w-[400px]">
            <div
              className="pointer-events-none absolute -inset-6 rounded-full bg-[#FF6B9D]/14 blur-3xl"
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={{ opacity: 0, x: 32, rotate: current.tilt + 2, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, rotate: current.tilt, scale: 1 }}
                exit={{ opacity: 0, x: -32, rotate: current.tilt - 2, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onDoubleClick={(e) => handleDoubleClick(e, current)}
                className="polaroid-frame relative select-none rounded-sm p-3.5 pb-6 sm:p-4 sm:pb-7"
              >
                {/* Tape accent */}
                <span
                  className="pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-[#E8C78A]/45 backdrop-blur-sm"
                  aria-hidden="true"
                />

                <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                  <MemoryImage memory={current} className="h-full w-full" />

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen photo view"
                    className="absolute bottom-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#FFE0EA]/35 bg-[#10060D]/65 text-[#FFE0EA] backdrop-blur-sm transition hover:scale-105 hover:border-[#E8C78A]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <figcaption className="mt-4 text-center text-[#3a1222]">
                  <p className="font-handwritten text-2xl leading-snug text-[#5C102D] sm:text-[26px]">
                    “{current.caption}”
                  </p>
                  <div className="mt-2 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#7a1e41]/70">
                    <span>{current.date}</span>
                    <Heart className="h-3 w-3 fill-[#FF6B9D] text-[#FF6B9D]" />
                    <span>
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(MEMORIES.length).padStart(2, '0')}
                    </span>
                  </div>

                  <AnimatePresence>
                    {revealedSecrets[current.id] && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-2.5 border-t border-[#5C102D]/12 pt-2 font-editorial text-sm italic text-[#7a1236]"
                      >
                        {current.secretCaption}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={next}
            aria-label="Next memory"
            className="glass-panel flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#FFE0EA] transition hover:border-[#FF6B9D]/60 hover:text-[#E8C78A] sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dot selectors */}
        <div className="mt-7 flex items-center gap-2.5">
          {MEMORIES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View memory ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-7 bg-[#FF6B9D] shadow-[0_0_12px_#FF6B9D]'
                  : 'w-2 bg-[#E8C78A]/35 hover:bg-[#E8C78A]/70'
              }`}
            />
          ))}
        </div>

        {/* Elegant Memory Timeline */}
        <div className="mt-14 w-full">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E8C78A]/45" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E8C78A]/85">
              Memory Timeline
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E8C78A]/45" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {MEMORIES.map((memory, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={memory.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    selected
                      ? 'glass-rose border-[#FF6B9D]/65 shadow-[0_0_26px_rgba(255,107,157,0.22)]'
                      : 'glass-panel border-[#E8C78A]/14 hover:border-[#E8C78A]/40'
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#E8C78A]">
                    {memory.date}
                  </p>
                  <p className="font-editorial mt-1 text-base font-medium text-[#FFE0EA]">
                    {memory.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#FFE0EA]/60">
                    {memory.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tamil Quote */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-tamil mx-auto mt-10 max-w-xl text-center text-sm text-[#FFE0EA]/85 sm:text-base"
        >
          “{MEMORIES_META.tamilQuote}”
        </motion.p>

        {/* Next chapter */}
        <button
          type="button"
          onClick={onNext}
          className="glass-rose mt-10 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] transition hover:border-[#E8C78A]/70 hover:text-[#E8C78A]"
        >
          A Portrait of Her Beauty
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0a0308]/92 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen photo"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C78A]/35 bg-[#2A0715]/80 text-[#FFE0EA] transition hover:border-[#FF6B9D]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-2xl flex-col items-center"
            >
              <div className="aspect-[4/5] max-h-[72vh] w-full overflow-hidden rounded-2xl border border-[#E8C78A]/30 shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
                <MemoryImage memory={current} className="h-full w-full" />
              </div>
              <p className="font-handwritten mt-4 text-center text-2xl text-[#FFE0EA] sm:text-3xl">
                “{current.caption}”
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.26em] text-[#E8C78A]/75">
                {current.date} • {current.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
