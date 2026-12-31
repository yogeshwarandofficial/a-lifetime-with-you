import { useMemo } from 'react';

function seeded(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function AmbientBackdrop({ dim = false, warmGlow = false }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 58 }, (_, i) => ({
        id: i,
        left: `${(seeded(i + 1) * 100).toFixed(2)}%`,
        top: `${(seeded(i + 101) * 100).toFixed(2)}%`,
        size: seeded(i + 201) > 0.8 ? 3 : seeded(i + 301) > 0.45 ? 2 : 1.3,
        dur: `${(3.2 + seeded(i + 401) * 4.5).toFixed(2)}s`,
        delay: `${(seeded(i + 501) * 5).toFixed(2)}s`,
        color: seeded(i + 601) > 0.72 ? '#E8C78A' : '#FFE0EA',
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(seeded(i + 701) * 100).toFixed(2)}%`,
        size: 10 + Math.round(seeded(i + 801) * 12),
        dur: `${(16 + seeded(i + 901) * 14).toFixed(1)}s`,
        delay: `${(-seeded(i + 1001) * 22).toFixed(1)}s`,
        drift: `${Math.round((seeded(i + 1101) - 0.5) * 160)}px`,
        rot: `${Math.round(180 + seeded(i + 1201) * 320)}deg`,
        opacity: (0.28 + seeded(i + 1301) * 0.32).toFixed(2),
        tint: i % 3 === 0 ? '#FF6B9D' : i % 3 === 1 ? '#b0285a' : '#d64579',
      })),
    []
  );

  const motes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(seeded(i + 1401) * 100).toFixed(2)}%`,
        top: `${(20 + seeded(i + 1501) * 78).toFixed(2)}%`,
        size: 2 + seeded(i + 1601) * 3,
        dx: `${Math.round((seeded(i + 1701) - 0.5) * 65)}px`,
        dur: `${(9 + seeded(i + 1801) * 9).toFixed(1)}s`,
        delay: `${(seeded(i + 1901) * 8).toFixed(1)}s`,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Base cinematic radial gradients */}
      <div
        className="absolute inset-0 transition-opacity duration-[1800ms]"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(92,16,45,0.42) 0%, rgba(42,7,21,0.22) 45%, rgba(16,6,13,0) 75%), radial-gradient(ellipse 70% 50% at 85% 88%, rgba(92,16,45,0.28) 0%, transparent 70%), radial-gradient(ellipse 65% 45% at 12% 72%, rgba(255,107,157,0.09) 0%, transparent 72%)',
          opacity: dim ? 0.18 : 1,
        }}
      />

      {/* Extra rose glow during the final revelation */}
      <div
        className="absolute inset-0 transition-opacity duration-[2200ms]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,107,157,0.24) 0%, rgba(92,16,45,0.22) 38%, transparent 72%)',
          opacity: warmGlow ? 1 : 0,
        }}
      />

      {/* Twinkling starfield */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="animate-twinkle absolute rounded-full"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            boxShadow: `0 0 ${s.size * 3}px ${s.color}`,
            '--star-dur': s.dur,
            '--star-delay': s.delay,
            '--star-min': '0.12',
            '--star-max': dim ? '0.45' : '0.88',
          }}
        />
      ))}

      {/* Golden floating dust motes */}
      {!dim &&
        motes.map((m) => (
          <span
            key={m.id}
            className="animate-drift absolute rounded-full bg-[#E8C78A]"
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              boxShadow: '0 0 10px rgba(232,199,138,0.75)',
              '--dx': m.dx,
              '--part-dur': m.dur,
              '--part-delay': m.delay,
            }}
          />
        ))}

      {/* Floating SVG rose petals */}
      {!dim &&
        petals.map((p) => (
          <svg
            key={p.id}
            viewBox="0 0 32 32"
            className="animate-petal absolute top-0"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--petal-dur': p.dur,
              '--petal-delay': p.delay,
              '--petal-drift': p.drift,
              '--petal-rot': p.rot,
              '--petal-opacity': p.opacity,
              filter: 'drop-shadow(0 0 8px rgba(255,107,157,0.35))',
            }}
          >
            <path
              d="M16 3C9 8 4 14 7 22c2 5 7 7 9 7s7-2 9-7c3-8-2-14-9-19Z"
              fill={p.tint}
              fillOpacity="0.82"
            />
          </svg>
        ))}

      {/* Subtle cinema grain */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
}
