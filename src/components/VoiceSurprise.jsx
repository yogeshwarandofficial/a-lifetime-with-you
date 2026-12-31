import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  Headphones,
  Heart,
  Mic,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { VOICE_SURPRISE } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function VoiceSurprise({ onUnlockFinale, onVoicePlayChange }) {
  const [revealed, setRevealed] = useState(false);
  const [audioStatus, setAudioStatus] = useState('loading'); // loading | ready | missing
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasEnded, setHasEnded] = useState(false);
  const [cacheBust, setCacheBust] = useState(0);

  const audioRef = useRef(null);
  const { triggerEasterEgg } = useHeartBurst();

  const waveformBars = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        height: 22 + Math.round(Math.abs(Math.sin(i * 0.62)) * 62),
        dur: `${(0.75 + (i % 5) * 0.14).toFixed(2)}s`,
        delay: `${((i % 7) * 0.08).toFixed(2)}s`,
      })),
    []
  );

  const audioSrc =
    cacheBust > 0
      ? `${VOICE_SURPRISE.audioPath}?v=${cacheBust}`
      : VOICE_SURPRISE.audioPath;

  useEffect(() => {
    if (!revealed) return;
    let cancelled = false;
    setAudioStatus('loading');
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setHasEnded(false);

    // Pre-check that the file actually exists and is audio (avoids SPA HTML fallback confusion)
    fetch(audioSrc, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || ct.includes('text/html')) {
          setAudioStatus('missing');
          return;
        }
        const el = audioRef.current;
        if (el) el.load();
      })
      .catch(() => {
        if (!cancelled) setAudioStatus('missing');
      });

    return () => {
      cancelled = true;
    };
  }, [revealed, cacheBust, audioSrc]);

  useEffect(() => {
    return () => {
      onVoicePlayChange?.(false);
    };
  }, [onVoicePlayChange]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || audioStatus !== 'ready') return;

    try {
      if (isPlaying) {
        el.pause();
        setIsPlaying(false);
        onVoicePlayChange?.(false);
      } else {
        if (hasEnded) {
          el.currentTime = 0;
          setHasEnded(false);
        }
        onVoicePlayChange?.(true);
        await el.play();
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
      onVoicePlayChange?.(false);
    }
  };

  const handleSeek = (e) => {
    const el = audioRef.current;
    if (!el || !duration) return;
    const nextTime = Number(e.target.value);
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
    if (nextTime < duration) setHasEnded(false);
  };

  const handleReplay = async () => {
    const el = audioRef.current;
    if (!el || audioStatus !== 'ready') return;
    el.currentTime = 0;
    setCurrentTime(0);
    setHasEnded(false);
    try {
      onVoicePlayChange?.(true);
      await el.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      onVoicePlayChange?.(false);
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="voice"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B9D]/10 blur-[120px] sm:h-[520px] sm:w-[520px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="voice-curtain"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8C78A]/30 bg-[#2A0715]/60 px-4 py-1.5 text-[10px] uppercase tracking-[0.32em] text-[#E8C78A]">
                <Headphones className="h-3.5 w-3.5" />
                {VOICE_SURPRISE.curtainEyebrow}
              </span>

              <h2 className="font-editorial text-4xl font-medium italic text-[#FFE0EA] sm:text-6xl">
                {VOICE_SURPRISE.curtainHeading}
              </h2>

              <p className="font-editorial mt-4 max-w-md text-xl italic text-[#E8C78A]/90 sm:text-2xl">
                {VOICE_SURPRISE.curtainSubtitle}
              </p>

              <button
                type="button"
                onClick={(e) => {
                  triggerEasterEgg(e, null, 9);
                  setRevealed(true);
                }}
                className="btn-glow mt-10 inline-flex items-center gap-2.5 rounded-full px-9 py-4 text-sm font-medium tracking-[0.16em] text-[#FFE0EA]"
              >
                <Mic className="h-4 w-4 text-[#E8C78A]" />
                {VOICE_SURPRISE.curtainCta}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="voice-player"
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="mb-3 text-[11px] uppercase tracking-[0.34em] text-[#E8C78A]/85">
                Chapter Ten • My Voice
              </p>
              <h2 className="font-editorial text-3xl font-medium italic text-[#FFE0EA] sm:text-5xl">
                {VOICE_SURPRISE.heading}
              </h2>
              <p className="mt-3 text-sm text-[#FFE0EA]/70">{VOICE_SURPRISE.subnote}</p>

              {/* Real HTML5 Audio Element (never autoplays, no synthetic voice) */}
              <audio
                ref={audioRef}
                src={audioStatus === 'missing' ? undefined : audioSrc}
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const d = e.currentTarget.duration;
                  if (Number.isFinite(d) && d > 0) setDuration(d);
                  setAudioStatus('ready');
                }}
                onCanPlay={() => setAudioStatus('ready')}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onEnded={() => {
                  setIsPlaying(false);
                  setHasEnded(true);
                  onVoicePlayChange?.(false);
                }}
                onPause={() => {
                  setIsPlaying(false);
                  onVoicePlayChange?.(false);
                }}
                onPlay={() => {
                  setIsPlaying(true);
                  onVoicePlayChange?.(true);
                }}
                onError={() => {
                  setAudioStatus('missing');
                  setIsPlaying(false);
                  onVoicePlayChange?.(false);
                }}
              />

              {/* Player Card */}
              <div className="glass-panel mt-10 w-full rounded-3xl p-6 sm:p-9">
                {audioStatus === 'missing' ? (
                  <div className="flex flex-col items-center py-4 text-center">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8C78A]/35 bg-[#5C102D]/45">
                      <Mic className="h-7 w-7 text-[#E8C78A]" />
                    </div>
                    <h3 className="font-editorial text-2xl italic text-[#FFE0EA]">
                      Your Voice Recording Will Live Here
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FFE0EA]/75">
                      No synthetic voice is ever used. Add your real MP3 recording at the exact
                      path below, and this player will come alive automatically:
                    </p>
                    <code className="mt-4 rounded-xl border border-[#E8C78A]/30 bg-[#10060D]/80 px-4 py-2 text-xs text-[#E8C78A]">
                      public/assets/audio/golu-golu-message.mp3.m4a
                    </code>
                    <button
                      type="button"
                      onClick={() => setCacheBust((n) => n + 1)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E8C78A]/35 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#FFE0EA]/85 transition hover:border-[#FF6B9D] hover:text-[#FFE0EA]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Check for recording
                    </button>
                  </div>
                ) : (
                  <div>
                    {/* Animated Waveform */}
                    <div
                      className="mb-7 flex h-20 items-end justify-center gap-1 sm:gap-1.5"
                      aria-hidden="true"
                    >
                      {waveformBars.map((bar, idx) => {
                        const isPassed = (idx / waveformBars.length) * 100 <= progressPct;
                        return (
                          <span
                            key={bar.id}
                            className={`w-1.5 rounded-full transition-colors duration-300 ${
                              isPlaying ? 'animate-wave-bar' : ''
                            } ${
                              isPassed
                                ? 'bg-gradient-to-t from-[#FF6B9D] to-[#E8C78A] shadow-[0_0_8px_rgba(255,107,157,0.55)]'
                                : 'bg-[#FFE0EA]/20'
                            }`}
                            style={{
                              height: `${bar.height}%`,
                              transform: isPlaying ? undefined : 'scaleY(0.42)',
                              '--bar-dur': bar.dur,
                              '--bar-delay': bar.delay,
                            }}
                          />
                        );
                      })}
                    </div>

                    {/* Seek Bar */}
                    <div className="mb-2">
                      <input
                        type="range"
                        min={0}
                        max={duration || 100}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        disabled={audioStatus !== 'ready'}
                        aria-label="Seek voice message"
                        className="romantic-range"
                        style={{
                          background: `linear-gradient(to right, #FF6B9D 0%, #E8C78A ${progressPct}%, rgba(255,224,234,0.16) ${progressPct}%)`,
                        }}
                      />
                    </div>

                    <div className="mb-7 flex items-center justify-between text-xs tabular-nums text-[#FFE0EA]/65">
                      <span>{formatTime(currentTime)}</span>
                      <span>
                        {audioStatus === 'loading' ? 'Loading recording...' : formatTime(duration)}
                      </span>
                    </div>

                    {/* Mobile-friendly Controls */}
                    <div className="flex items-center justify-center gap-5">
                      <button
                        type="button"
                        onClick={handleReplay}
                        disabled={audioStatus !== 'ready'}
                        aria-label="Replay recording"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8C78A]/30 bg-[#2A0715]/70 text-[#FFE0EA]/85 transition hover:border-[#FF6B9D] hover:text-[#FFE0EA] disabled:opacity-40"
                      >
                        <RotateCcw className="h-5 w-5" />
                      </button>

                      <button
                        type="button"
                        onClick={togglePlay}
                        disabled={audioStatus !== 'ready'}
                        aria-label={isPlaying ? 'Pause voice message' : 'Play voice message'}
                        className="btn-glow flex h-16 w-16 items-center justify-center rounded-full text-[#FFE0EA] disabled:opacity-45 sm:h-[72px] sm:w-[72px]"
                      >
                        {isPlaying ? (
                          <Pause className="h-7 w-7 fill-[#FFE0EA]" />
                        ) : (
                          <Play className="ml-1 h-7 w-7 fill-[#FFE0EA]" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) =>
                          triggerEasterEgg(
                            e,
                            'Every word in that recording comes straight from the heart.',
                            9
                          )
                        }
                        aria-label="Send love"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8C78A]/30 bg-[#2A0715]/70 text-[#FF6B9D] transition hover:border-[#FF6B9D] hover:scale-105"
                      >
                        <Heart className="h-5 w-5 fill-[#FF6B9D]" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Post-playback reveal */}
                <AnimatePresence>
                  {hasEnded && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 border-t border-[#E8C78A]/20 pt-6 text-center"
                    >
                      <p className="font-editorial text-2xl italic text-[#FFE0EA]">
                        {VOICE_SURPRISE.afterTitle}
                      </p>
                      <p className="font-tamil mt-2 text-base text-[#E8C78A]">
                        {VOICE_SURPRISE.afterTamil}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Continue to Final Revelation */}
              <button
                type="button"
                onClick={onUnlockFinale}
                className="btn-glow mt-12 inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs uppercase tracking-[0.24em] text-[#FFE0EA] sm:text-sm"
              >
                {VOICE_SURPRISE.continueCta}
                <ArrowDown className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
