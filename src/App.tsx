import {Download} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {AmbientSky} from './components/AmbientSky';
import {CountdownSection} from './components/CountdownSection';
import {EnvelopeSplash} from './components/EnvelopeSplash';
import {FireworksCanvas} from './components/FireworksCanvas';
import {LetterSection} from './components/LetterSection';
import {MusicToggle} from './components/MusicToggle';
import {StarHeartGame} from './components/StarHeartGame';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleYes = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.paused) {
      audio.play().catch(() => {
        // Fallback: user can start manually with the music button
      });
    }
  }, []);

  const handleOpenComplete = useCallback(() => {
    setOpened(true);
  }, []);

  const handleCelebrationChange = useCallback((active: boolean) => {
    setCelebrating(active);
  }, []);

  // Ensure smooth scroll starts at top once envelope opens
  useEffect(() => {
    if (opened) {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, [opened]);

  return (
    <div className="night-sky-bg relative min-h-screen w-full overflow-x-hidden">
      {/* Ambient twinkling night stars & falling rose petals / hearts */}
      <AmbientSky />

      {/* Fireworks canvas when midnight arrives (or previewed) */}
      <FireworksCanvas active={opened && celebrating} />

      {/* Floating song toggle (auto-starts when user clicks "آه") */}
      <MusicToggle audioRef={audioRef} />

      {/* Section 1: Splash envelope cover — hides rest of site until answered "آه" */}
      {!opened && <EnvelopeSplash onYes={handleYes} onOpenComplete={handleOpenComplete} />}

      {/* Sections 2, 3, 4 revealed only after the envelope opens */}
      {opened && (
        <main className="relative z-10 flex min-h-screen flex-col items-center">
          {/* Subtle top header space for fixed music button */}
          <div className="h-14 w-full sm:h-12" aria-hidden="true" />

          {/* Section 2: Warm heirloom parchment letter */}
          <LetterSection />

          {/* Section 3: Live Cairo midnight countdown + fireworks */}
          <CountdownSection onCelebrationChange={handleCelebrationChange} />

          {/* Section 4: 10-star heart constellation interactive game */}
          <StarHeartGame />

          {/* Quiet intimate footer + single-file HTML download */}
          <footer className="relative z-10 mt-auto flex w-full flex-col items-center gap-3 border-t border-[#dfb65c]/15 px-6 py-10 text-center">
            <p className="text-sm text-[#efe5d2]/70">
              من السيد إلى سلمى (أم رحيم) · راس سنة ٢٠٢٧
            </p>
            <a
              href="./salma-2027.html"
              download="salma-2027.html"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-xs text-[#e8cb7e]/75 underline decoration-[#dfb65c]/35 underline-offset-4 transition-colors hover:text-[#f5df9c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5df9c]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>تحميل الهدية كملف HTML واحد (بدون سيرفر)</span>
            </a>
          </footer>
        </main>
      )}
    </div>
  );
}
