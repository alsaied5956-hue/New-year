import {useMemo, useRef, useState} from 'react';

interface EnvelopeSplashProps {
  onOpenComplete: () => void;
  onYes?: () => void;
}

interface BurstHeart {
  id: number;
  left: number;
  bx: number;
  br: number;
  dur: number;
  delay: number;
  size: number;
  color: string;
}

const NO_TEASE_LINES = [
  'الزرار ده بيهرب منك!',
  'فكّري تاني كده..',
  'مش هتطوليه يا سلمى',
  'خلاص دوسي «آه» بقى',
  'مفيش مفر مني!',
];

function seeded(seed: number): number {
  const x = Math.sin(seed * 7919 + 104729) * 233280;
  return x - Math.floor(x);
}

export function EnvelopeSplash({onOpenComplete, onYes}: EnvelopeSplashProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [noMoves, setNoMoves] = useState(0);
  const [noPos, setNoPos] = useState<{x: number; y: number} | null>(null);
  const areaRef = useRef<HTMLDivElement | null>(null);

  const burstHearts = useMemo<BurstHeart[]>(() => {
    const palette = ['#c23352', '#e05a77', '#dfb65c', '#f5df9c', '#a62b46', '#f2a4b4'];
    return Array.from({length: 34}, (_, i) => ({
      id: i,
      left: 6 + seeded(i + 11) * 88,
      bx: (seeded(i + 73) - 0.5) * 140,
      br: (seeded(i + 131) - 0.5) * 80,
      dur: 2.0 + seeded(i + 193) * 1.6,
      delay: seeded(i + 257) * 0.65,
      size: 16 + seeded(i + 311) * 20,
      color: palette[i % palette.length],
    }));
  }, []);

  const handleYes = () => {
    if (isOpen) return;
    onYes?.();
    setIsOpen(true);
    window.setTimeout(() => {
      setIsFading(true);
    }, 1550);
    window.setTimeout(() => {
      onOpenComplete();
    }, 2150);
  };

  const lastDodgeRef = useRef(0);

  const dodgeNo = () => {
    if (isOpen) return;
    const now = Date.now();
    if (now - lastDodgeRef.current < 160) return;
    lastDodgeRef.current = now;

    const area = areaRef.current;
    if (!area) return;

    const btnWidth = 96;
    const btnHeight = 48;
    const padding = 8;
    const maxX = Math.max(0, area.clientWidth - btnWidth - padding * 2);
    const maxY = Math.max(0, area.clientHeight - btnHeight - padding * 2);

    // Avoid overlapping the stationary "آه" button (right-aligned top row)
    const yesRight = area.clientWidth * 0.82;
    const yesLeft = yesRight - 108;
    const yesBottom = 64;

    let nextX = padding + Math.random() * maxX;
    let nextY = padding + Math.random() * maxY;
    let tries = 0;
    while (tries < 14) {
      const overlapsYes =
        nextX + btnWidth > yesLeft && nextX < yesRight && nextY < yesBottom;
      const tooClose =
        noPos && maxX > 40 && Math.hypot(nextX - noPos.x, nextY - noPos.y) < 85;
      if (!overlapsYes && !tooClose) break;
      nextX = padding + Math.random() * maxX;
      nextY = padding + Math.random() * maxY;
      tries += 1;
    }

    setNoPos({x: nextX, y: nextY});
    setNoMoves((prev) => prev + 1);
  };

  const teaseText =
    noMoves > 0 ? NO_TEASE_LINES[(noMoves - 1) % NO_TEASE_LINES.length] : null;

  return (
    <section
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center px-5 py-8 text-center transition-opacity duration-700 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="شاشة البداية"
    >
      {/* Joyful falling hearts overlay triggered on Yes */}
      {isOpen && (
        <div
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {burstHearts.map((h) => (
            <span
              key={h.id}
              className="burst-heart absolute top-0"
              style={
                {
                  left: `${h.left}%`,
                  '--bx': `${h.bx}px`,
                  '--br': `${h.br}deg`,
                  '--bdur': `${h.dur}s`,
                  '--bdelay': `${h.delay}s`,
                } as React.CSSProperties
              }
            >
              <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill={h.color}>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
          ))}
        </div>
      )}

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        {/* Date lockup with exact LTR format */}
        <div
          dir="ltr"
          className="mb-4 flex items-center gap-3 text-sm tracking-[0.22em] text-[#e8cb7e] sm:text-base"
        >
          <span className="h-px w-8 bg-gradient-to-l from-[#dfb65c]/70 to-transparent" />
          <span className="font-[var(--font-body)] whitespace-nowrap">1 . January . 2027</span>
          <span className="h-px w-8 bg-gradient-to-r from-[#dfb65c]/70 to-transparent" />
        </div>

        {/* Calligraphic greeting */}
        <h1
          className="mb-7 text-[clamp(2.3rem,8.5vw,3.75rem)] leading-[1.3] text-[#fcf3dc] sm:mb-9"
          style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
        >
          يا أم رحيم..
        </h1>

        {/* Tactile sealed envelope preview that opens when she answers "آه" */}
        <div
          className={`envelope-stage envelope-float relative w-[min(82vw,310px)] ${
            isOpen ? 'is-open' : ''
          }`}
          aria-hidden="true"
        >
          <div className="relative aspect-[1.48/1] w-full">
            <div className="absolute -inset-6 rounded-full bg-[#dfb65c]/10 blur-2xl" />

            <div
              className="absolute inset-0 overflow-hidden rounded-xl border border-[#dfb65c]/45 shadow-[0_26px_60px_rgba(3,5,16,0.72)]"
              style={{
                background: 'linear-gradient(160deg, #ead8b5 0%, #d8be8f 100%)',
              }}
            />

            <div
              className={`envelope-letter-peek absolute inset-x-[7%] bottom-[12%] top-[10%] z-10 flex flex-col items-center justify-start rounded-lg border border-[#c9a24b]/55 px-4 pt-5 text-center shadow-lg ${
                isOpen ? 'is-open' : ''
              }`}
              style={{
                background: 'linear-gradient(180deg, #fcf5e6 0%, #f1e1bf 100%)',
              }}
            >
              <span
                className="text-xl text-[#7a1c32] sm:text-2xl"
                style={{fontFamily: 'var(--font-display)'}}
              >
                إلى سلمى
              </span>
              <span className="mt-1 h-px w-14 bg-[#c9a24b]/60" />
              <span className="mt-2 text-xs text-[#594132] sm:text-sm">
                كل سنة وإنتي نور عيني
              </span>
            </div>

            <svg
              viewBox="0 0 340 230"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="envLeft" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f5e9cf" />
                  <stop offset="100%" stopColor="#e2cca0" />
                </linearGradient>
                <linearGradient id="envRight" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f2e4c7" />
                  <stop offset="100%" stopColor="#d9bf8e" />
                </linearGradient>
                <linearGradient id="envBottom" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#efe0be" />
                  <stop offset="100%" stopColor="#e6d2aa" />
                </linearGradient>
              </defs>
              <polygon points="0,0 175,120 0,230" fill="url(#envLeft)" />
              <polygon points="340,0 165,120 340,230" fill="url(#envRight)" />
              <polygon points="0,230 170,104 340,230" fill="url(#envBottom)" />
              <polyline
                points="0,230 170,104 340,230"
                fill="none"
                stroke="#c9a24b"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </svg>

            <div className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[58%] ${isOpen ? 'is-open' : ''}`}>
              <svg
                viewBox="0 0 340 134"
                className="h-full w-full drop-shadow-[0_6px_12px_rgba(34,20,10,0.22)]"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbf3e1" />
                    <stop offset="100%" stopColor="#e3c994" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,4 170,126 340,4 340,0 0,0"
                  fill="url(#envFlap)"
                  stroke="#c9a24b"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <div
              className={`wax-seal-btn absolute left-1/2 top-[53%] z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#f5df9c]/80 sm:h-16 sm:w-16 ${
                isOpen ? 'is-breaking' : ''
              }`}
              style={{
                background:
                  'radial-gradient(circle at 32% 28%, #c93b59 0%, #9b223d 62%, #681326 100%)',
              }}
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="#fcebd2"
                className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Playful "بتحبيني؟" gate with runaway "لأ" button */}
        <div
          className={`mt-8 flex w-full flex-col items-center transition-opacity duration-500 ${
            isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <p
            className="mb-4 text-[clamp(1.75rem,6vw,2.35rem)] leading-[1.3] text-[#f5df9c]"
            style={{fontFamily: 'var(--font-display)'}}
          >
            بتحبيني؟
          </p>

          <div
            ref={areaRef}
            className="relative h-[132px] w-full max-w-[330px] sm:h-[142px]"
          >
            {/* Stationary "آه" button centered clearly */}
            <button
              type="button"
              onClick={handleYes}
              className="absolute right-[18%] top-2 z-20 flex h-12 min-w-[104px] cursor-pointer items-center justify-center rounded-full border border-[#f5df9c]/75 px-6 text-lg font-bold text-[#fff8eb] shadow-[0_10px_28px_rgba(166,43,70,0.45)] transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5df9c]"
              style={{
                background: 'linear-gradient(135deg, #c93b59 0%, #8e1e38 100%)',
              }}
            >
              آه
            </button>

            {/* Runaway "لأ" button that escapes whenever pressed or tapped */}
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                dodgeNo();
              }}
              onClick={(e) => {
                e.preventDefault();
                dodgeNo();
              }}
              aria-label="لأ (الزرار بيهرب)"
              className="z-10 flex h-12 min-w-[96px] cursor-pointer items-center justify-center rounded-full border border-[#dfb65c]/40 bg-[#141738]/85 px-6 text-lg text-[#e8cb7e] backdrop-blur-sm transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb65c]"
              style={
                noPos
                  ? {
                      position: 'absolute',
                      left: `${noPos.x}px`,
                      top: `${noPos.y}px`,
                    }
                  : {
                      position: 'absolute',
                      left: '18%',
                      top: '8px',
                    }
              }
            >
              لأ
            </button>
          </div>

          <p className="min-h-[26px] text-sm text-[#e8cb7e]/85 sm:text-base" aria-live="polite">
            {teaseText ?? 'جاوبي بصراحة عشان الظرف يتفتح'}
          </p>
        </div>
      </div>
    </section>
  );
}
