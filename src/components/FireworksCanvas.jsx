import { useEffect, useRef } from 'react';

const PALETTE = ['#E8C78A', '#FFE0EA', '#FF6B9D', '#f7d89c', '#ff9ec2'];

export default function FireworksCanvas({
  active = true,
  intensity = 'normal',
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const particles = [];
    const rockets = [];

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const burst = (x, y, color) => {
      const count = intensity === 'soft' ? 28 : 48;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (intensity === 'soft' ? 1.1 : 1.7) + Math.random() * 2.9;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.014,
          size: 1.4 + Math.random() * 2.2,
          color: Math.random() > 0.35 ? color : '#E8C78A',
        });
      }
    };

    const launch = () => {
      const x = width * (0.14 + Math.random() * 0.72);
      const targetY = height * (0.14 + Math.random() * 0.38);
      rockets.push({
        x,
        y: height + 10,
        targetY,
        vy: -(4.8 + Math.random() * 2.4),
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    };

    // Immediate opening blooms so the scene feels alive
    burst(width * 0.28, height * 0.28, '#E8C78A');
    burst(width * 0.72, height * 0.24, '#FF6B9D');

    let lastLaunch = performance.now();
    const interval = intensity === 'soft' ? 2200 : 1250;

    const tick = (now) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastLaunch > interval) {
        launch();
        if (intensity !== 'soft' && Math.random() > 0.52) launch();
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.y += r.vy;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY) {
          burst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.032;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [active, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
