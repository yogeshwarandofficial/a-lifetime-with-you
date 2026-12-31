import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const HeartBurstContext = createContext(null);

export function HeartBurstProvider({ children }) {
  const [hearts, setHearts] = useState([]);
  const [toast, setToast] = useState(null);
  const idRef = useRef(0);
  const toastTimerRef = useRef(null);

  const spawnHearts = useCallback((x, y, count = 7) => {
    const originX = typeof x === 'number' ? x : window.innerWidth / 2;
    const originY = typeof y === 'number' ? y : window.innerHeight / 2;

    const batch = Array.from({ length: count }, (_, idx) => {
      idRef.current += 1;
      const angle = ((Math.PI * 2) / count) * idx + (Math.random() - 0.5) * 0.6;
      const spread = 28 + Math.random() * 68;
      return {
        id: idRef.current,
        x: originX,
        y: originY,
        dx: Math.cos(angle) * spread,
        dy: -(70 + Math.random() * 110),
        size: 12 + Math.random() * 14,
        rotate: (Math.random() - 0.5) * 44,
        color: idx % 3 === 0 ? '#E8C78A' : idx % 2 === 0 ? '#FF6B9D' : '#FFE0EA',
        delay: Math.random() * 0.1,
      };
    });

    setHearts((prev) => [...prev.slice(-28), ...batch]);

    setTimeout(() => {
      const ids = new Set(batch.map((h) => h.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 1600);
  }, []);

  const showToast = useCallback((message, duration = 4200) => {
    setToast({ id: Date.now(), message });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, duration);
  }, []);

  const triggerEasterEgg = useCallback(
    (event, message, count = 9) => {
      const rect = event?.currentTarget?.getBoundingClientRect?.();
      const x =
        event?.clientX && event.clientX > 0
          ? event.clientX
          : rect
            ? rect.left + rect.width / 2
            : window.innerWidth / 2;
      const y =
        event?.clientY && event.clientY > 0
          ? event.clientY
          : rect
            ? rect.top + rect.height / 2
            : window.innerHeight / 2;
      spawnHearts(x, y, count);
      if (message) showToast(message);
    },
    [spawnHearts, showToast]
  );

  return (
    <HeartBurstContext.Provider value={{ spawnHearts, showToast, triggerEasterEgg }}>
      {children}

      {/* Floating Heart Bursts */}
      <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{
                opacity: 1,
                x: heart.x - heart.size / 2,
                y: heart.y - heart.size / 2,
                scale: 0.4,
                rotate: 0,
              }}
              animate={{
                opacity: [1, 1, 0],
                x: heart.x - heart.size / 2 + heart.dx,
                y: heart.y - heart.size / 2 + heart.dy,
                scale: [0.4, 1.15, 0.85],
                rotate: heart.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.35, delay: heart.delay, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'fixed', top: 0, left: 0 }}
            >
              <Heart
                style={{
                  width: heart.size,
                  height: heart.size,
                  color: heart.color,
                  fill: heart.color,
                  filter: `drop-shadow(0 0 10px ${heart.color})`,
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Discreet Secret Easter Egg Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed bottom-6 left-1/2 z-[95] w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
          >
            <div className="glass-rose flex items-center gap-3 rounded-2xl px-4 py-3 text-center sm:px-5 sm:text-left">
              <Sparkles className="h-4 w-4 shrink-0 text-[#E8C78A]" />
              <p className="font-editorial text-sm italic leading-relaxed text-[#FFE0EA] sm:text-base">
                {toast.message}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </HeartBurstContext.Provider>
  );
}

export function useHeartBurst() {
  const ctx = useContext(HeartBurstContext);
  if (!ctx) throw new Error('useHeartBurst must be used inside HeartBurstProvider');
  return ctx;
}
