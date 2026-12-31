import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Heart, Maximize2, Sparkles, X } from 'lucide-react';
import { HER_BEAUTY } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function HerBeauty({ onNext }) {
  const [selectedDetail, setSelectedDetail] = useState(HER_BEAUTY.details[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { triggerEasterEgg } = useHeartBurst();

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  return (
    <section
      id="beauty"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      {/* Soft rose-gold ambient halo behind her portrait */}
      <div
        className="pointer-events-none absolute left-1/4 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B9D]/14 blur-[120px] sm:h-[520px] sm:w-[520px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-16 right-1/4 h-[280px] w-[280px] rounded-full bg-[#E8C78A]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.34em] text-[#E8C78A]/85">
            <Sparkles className="h-3.5 w-3.5 text-[#E8C78A]" />
            {HER_BEAUTY.eyebrow}
            <Sparkles className="h-3.5 w-3.5 text-[#E8C78A]" />
          </p>
          <h2 className="font-tamil text-3xl font-semibold leading-snug text-[#FFE0EA] sm:text-5xl">
            {HER_BEAUTY.heading}
          </h2>
          <p className="font-tamil mt-3 text-sm text-[#E8C78A]/90 sm:text-base">
            {HER_BEAUTY.subtitle}
          </p>
        </motion.div>

        {/* Two-column heirloom portrait & Tamil poetry layout */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Dedicated Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              {/* Outer champagne-gold decorative glow frame */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-[#E8C78A]/25 bg-gradient-to-br from-[#FF6B9D]/10 via-transparent to-[#E8C78A]/10"
                aria-hidden="true"
              />

              <figure
                onDoubleClick={(e) =>
                  triggerEasterEgg(e, HER_BEAUTY.photoSecret, 12)
                }
                className="glass-rose relative overflow-hidden rounded-[1.6rem] border border-[#E8C78A]/45 p-3 shadow-[0_28px_80px_rgba(0,0,0,0.62)] sm:p-3.5"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.15rem] bg-[#1e0814]">
                  <img
                    src={HER_BEAUTY.imageSrc}
                    alt="Monika Sri in a rose-pink silk saree"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />

                  {/* Subtle bottom gradient vignette */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#10060D]/80 via-[#10060D]/20 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Caption overlay on portrait */}
                  <div className="pointer-events-none absolute bottom-4 left-4 right-14">
                    <p className="font-handwritten text-2xl text-[#FFE0EA] drop-shadow">
                      Monika Sri
                    </p>
                    <p className="font-tamil text-[11px] text-[#E8C78A]/95">
                      இளஞ்சிவப்பு அழகி
                    </p>
                  </div>

                  {/* Full-screen expand button */}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="View portrait full screen"
                    className="absolute bottom-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#FFE0EA]/35 bg-[#10060D]/65 text-[#FFE0EA] backdrop-blur-sm transition hover:scale-105 hover:border-[#E8C78A]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Heart tap bar beneath photo */}
                <figcaption className="flex items-center justify-between px-2 pb-1 pt-3.5">
                  <span className="font-tamil text-xs text-[#FFE0EA]/75">
                    {HER_BEAUTY.photoNote}
                  </span>
                  <button
                    type="button"
                    onClick={(e) =>
                      triggerEasterEgg(e, HER_BEAUTY.photoSecret, 12)
                    }
                    aria-label="Tap heart for a secret note"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FF6B9D]/35 bg-[#5C102D]/45 text-[#FF6B9D] transition hover:scale-110 hover:border-[#E8C78A]"
                  >
                    <Heart className="h-4 w-4 fill-[#FF6B9D]" />
                  </button>
                </figcaption>
              </figure>
            </div>
          </motion.div>

          {/* Right: Poetic Tamil Appreciation */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            {/* Opening Tamil Poem */}
            <div className="glass-panel rounded-3xl px-6 py-7 sm:px-8 sm:py-8">
              <p className="font-tamil whitespace-pre-line text-base leading-[2] text-[#FFE0EA]/95 sm:text-lg">
                {HER_BEAUTY.openingPoem}
              </p>
            </div>

            {/* Interactive Traditional Beauty Details */}
            <div>
              <p className="font-tamil mb-3 text-xs tracking-wide text-[#E8C78A]/85">
                இந்தப் புகைப்படத்தில் என்னைக் கவர்ந்த அழகுகள் (தொட்டுப் பாருங்கள்):
              </p>
              <div className="flex flex-wrap gap-2.5">
                {HER_BEAUTY.details.map((item) => {
                  const isActive = selectedDetail.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => {
                        setSelectedDetail(item);
                        triggerEasterEgg(e, null, 5);
                      }}
                      className={`font-tamil rounded-full border px-4 py-2 text-xs transition-all duration-300 sm:text-[13px] ${
                        isActive
                          ? 'border-[#E8C78A]/80 bg-gradient-to-r from-[#5C102D] to-[#FF6B9D]/45 text-[#FFE0EA] shadow-[0_0_20px_rgba(255,107,157,0.3)]'
                          : 'border-[#E8C78A]/25 bg-[#2A0715]/55 text-[#FFE0EA]/78 hover:border-[#FF6B9D]/60 hover:text-[#FFE0EA]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Active detail spotlight card */}
              <div className="mt-4 min-h-[124px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDetail.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-rose rounded-2xl border-[#FF6B9D]/35 px-6 py-5"
                  >
                    <p className="font-tamil text-xs font-medium text-[#E8C78A]">
                      {selectedDetail.label}
                    </p>
                    <p className="font-tamil mt-2 text-sm leading-[1.95] text-[#FFE0EA]/95 sm:text-base">
                      “{selectedDetail.verse}”
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Closing heartfelt Tamil tribute */}
            <div className="rounded-3xl border border-[#E8C78A]/22 bg-[#2A0715]/48 px-6 py-6 sm:px-8">
              <p className="font-tamil whitespace-pre-line text-sm leading-[2] text-[#FFE0EA]/90 sm:text-base">
                {HER_BEAUTY.closingPoem}
              </p>
              <p className="font-handwritten mt-4 text-right text-2xl text-[#E8C78A]">
                {HER_BEAUTY.signature}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Continue button */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={onNext}
            className="glass-rose inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] transition hover:border-[#E8C78A]/70 hover:text-[#E8C78A]"
          >
            Follow the Stars
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Full-Screen Portrait Lightbox */}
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
            aria-label="Monika Sri Portrait"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen portrait"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C78A]/35 bg-[#2A0715]/80 text-[#FFE0EA] transition hover:border-[#FF6B9D]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center"
            >
              <img
                src={HER_BEAUTY.imageSrc}
                alt="Monika Sri in a rose-pink silk saree"
                className="max-h-[78vh] w-auto rounded-2xl border border-[#E8C78A]/35 object-contain shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
              />
              <p className="font-tamil mt-4 text-center text-sm text-[#E8C78A] sm:text-base">
                {HER_BEAUTY.heading} — Monika Sri ❤️
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
