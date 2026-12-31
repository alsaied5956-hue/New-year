import {Music, Pause} from 'lucide-react';
import {type RefObject, useEffect, useRef, useState} from 'react';

const SONG_SRC =
  '/assets/aistudio/F_ma243ZbGFKhuLFHVxwjoUjLyG1Fe5cquivcWsb6D9Se86uh25qwRgyttUKIZ8EXYfLl-cU-FOphRN4m-VqdYFfpqCoitHv46i0Sff3WvDwbRAI-o63lyX6IgFs_ec8ef5b2.mp3';

interface MusicToggleProps {
  audioRef?: RefObject<HTMLAudioElement | null>;
}

export function MusicToggle({audioRef: externalAudioRef}: MusicToggleProps) {
  const internalAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioRef = externalAudioRef ?? internalAudioRef;
  const [isPlaying, setIsPlaying] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 4200);
    return () => window.clearTimeout(t);
  }, [notice]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      setNotice(null);
    } catch {
      setIsPlaying(false);
      setNotice('تعذّر تشغيل الأغنية، جرّبي تضغطي تاني');
    }
  };

  return (
    <div
      className="fixed left-4 top-4 z-50 flex flex-col items-start gap-2 sm:left-6 sm:top-6"
      style={{paddingTop: 'env(safe-area-inset-top)', paddingLeft: 'env(safe-area-inset-left)'}}
    >
      <audio
        ref={audioRef}
        src={SONG_SRC}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? 'إيقاف الأغنية' : 'تشغيل الأغنية'}
        aria-pressed={isPlaying}
        className="flex h-12 min-w-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#dfb65c]/45 bg-[#121633]/80 px-3.5 text-[#f5df9c] shadow-[0_8px_24px_rgba(4,6,18,0.48)] backdrop-blur-md transition-all duration-200 hover:border-[#f5df9c]/80 hover:bg-[#1d1c45]/90 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5df9c]"
      >
        {isPlaying ? (
          <>
            <span className="flex h-4 items-end gap-[2px]" aria-hidden="true">
              <span className="eq-bar h-3 w-[2.5px] rounded-full bg-[#f5df9c]" style={{animationDelay: '0s'}} />
              <span className="eq-bar h-4 w-[2.5px] rounded-full bg-[#f5df9c]" style={{animationDelay: '0.22s'}} />
              <span className="eq-bar h-2.5 w-[2.5px] rounded-full bg-[#f5df9c]" style={{animationDelay: '0.4s'}} />
            </span>
            <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
          </>
        ) : (
          <>
            <Music className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="text-xs whitespace-nowrap sm:text-sm">الأغنية</span>
          </>
        )}
      </button>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="phrase-reveal max-w-[230px] rounded-xl border border-[#dfb65c]/35 bg-[#141432]/92 px-3.5 py-2.5 text-right text-xs leading-relaxed text-[#f7efe0] shadow-lg backdrop-blur-md"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
