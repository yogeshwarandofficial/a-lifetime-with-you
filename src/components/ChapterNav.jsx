import { Heart, Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS } from '../data/content';
import { useHeartBurst } from './HeartBurstContext';

export default function ChapterNav({
  activeId,
  unlockedIndex,
  onJump,
  bgmMuted,
  bgmPlaying,
  isVoicePlaying,
  onToggleBgm,
}) {
  const { triggerEasterEgg } = useHeartBurst();

  // Only show chapters up to unlockedIndex (keeps Voice Surprise & Final Revelation hidden until reached)
  const visibleChapters = CHAPTERS.filter((ch, idx) => !ch.secret || idx <= unlockedIndex);

  return (
    <>
      {/* Minimal top film bar */}
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-7">
        <button
          type="button"
          onClick={(e) =>
            triggerEasterEgg(
              e,
              'Every chapter of this story leads back to one wish: a lifetime with you. ❤️'
            )
          }
          className="pointer-events-auto glass-panel flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E8C78A]/90 transition hover:border-[#FF6B9D]/50"
          aria-label="A Lifetime With You — click for a floating heart"
        >
          <Heart className="h-3.5 w-3.5 fill-[#FF6B9D] text-[#FF6B9D]" />
          <span className="hidden sm:inline">A Lifetime With You</span>
          <span className="sm:hidden">Monik Sri</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleBgm}
            aria-label={bgmMuted ? 'Unmute background music' : 'Mute background music'}
            title={
              isVoicePlaying
                ? 'Background music paused for voice message'
                : bgmMuted
                  ? 'Play background music'
                  : 'Mute background music'
            }
            className="glass-panel flex h-8 w-8 items-center justify-center rounded-full text-[#E8C78A]/90 transition hover:border-[#FF6B9D]/60 hover:text-[#FFE0EA]"
          >
            {bgmMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className={`h-3.5 w-3.5 ${bgmPlaying ? 'animate-pulse' : ''}`} />
            )}
          </button>

          <div className="glass-panel rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.2em] text-[#FFE0EA]/80">
            {CHAPTERS.find((c) => c.id === activeId)?.number ?? '01'} /{' '}
            {String(visibleChapters.length).padStart(2, '0')}
          </div>
        </div>
      </header>

      {/* Right-side floating dot navigation on tablet/desktop */}
      <nav
        aria-label="Story chapters"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 md:flex lg:right-5"
      >
        {visibleChapters.map((chapter) => {
          const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
          const isUnlocked = idx <= unlockedIndex;
          const isActive = activeId === chapter.id;

          return (
            <button
              key={chapter.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => onJump(chapter.id)}
              title={isUnlocked ? `${chapter.number}. ${chapter.label}` : 'Continue the story to unlock'}
              aria-label={`Go to ${chapter.label}`}
              className="group relative flex h-5 w-5 items-center justify-center disabled:cursor-default"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#FF6B9D] shadow-[0_0_12px_#FF6B9D]'
                    : isUnlocked
                      ? 'h-1.5 w-1.5 bg-[#E8C78A]/65 group-hover:scale-125 group-hover:bg-[#FFE0EA]'
                      : 'h-1 w-1 bg-[#FFE0EA]/20'
                }`}
              />
              {isUnlocked && (
                <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-[#E8C78A]/25 bg-[#1a0813]/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#FFE0EA] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {chapter.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
