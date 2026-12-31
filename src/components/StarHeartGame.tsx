import {useState} from 'react';

interface StarPoint {
  id: number;
  x: number;
  y: number;
  phrase: string;
}

const HEART_STARS: StarPoint[] = [
  {id: 1, x: 180, y: 102, phrase: 'من أول يوم شوفتك فيه، وقلبي عرف طريقه.'},
  {id: 2, x: 232, y: 54, phrase: 'شهرين بس، بس حاسس إني أعرفك من سنين.'},
  {id: 3, x: 294, y: 86, phrase: 'صوتك هو أهدى حاجة بسمعها في الدنيا.'},
  {id: 4, x: 296, y: 152, phrase: 'ضحكتك بتحوّل أي يوم عادي ليوم عيد.'},
  {id: 5, x: 248, y: 214, phrase: 'جنبك بحس إني مطمئن ومش محتاج حاجة تانية.'},
  {id: 6, x: 180, y: 278, phrase: 'حلمي تبقي بيتي، وفي يوم من الأيام أم رحيم.'},
  {id: 7, x: 112, y: 214, phrase: 'وعد مني السنة الجاية تكوني خطيبتي إن شاء الله.'},
  {id: 8, x: 64, y: 152, phrase: 'هحارب على قد ما أقدر عشان تبقي من نصيبي.'},
  {id: 9, x: 66, y: 86, phrase: 'مهما الدنيا تتغير، مكانك في قلبي ثابت.'},
  {id: 10, x: 128, y: 54, phrase: 'وأخيرًا.. كل قلبي اتجمع فيكي إنتي.'},
];

// Smooth closed heart SVG path matching the 10 constellation vertices
const HEART_FILL_PATH =
  'M 180 102 C 202 58, 250 38, 286 72 C 322 108, 308 164, 260 212 C 228 244, 198 266, 180 282 C 162 266, 132 244, 100 212 C 52 164, 38 108, 74 72 C 110 38, 158 58, 180 102 Z';

function toArabicDigits(n: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(n).replace(/\d/g, (d) => digits[Number(d)]);
}

function starPolygon(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function StarHeartGame() {
  const [litCount, setLitCount] = useState(0);
  const completed = litCount === HEART_STARS.length;
  const activeStar = completed ? null : HEART_STARS[litCount];
  const lastPhrase = litCount > 0 ? HEART_STARS[litCount - 1].phrase : null;

  const handleStarTap = (index: number) => {
    if (index !== litCount) return;
    setLitCount((prev) => prev + 1);
  };

  const handleReset = () => {
    setLitCount(0);
  };

  // Build segments between consecutive tapped stars, plus closing edge after star 10
  const segments: Array<{x1: number; y1: number; x2: number; y2: number; key: string}> = [];
  for (let i = 0; i < litCount - 1; i++) {
    segments.push({
      x1: HEART_STARS[i].x,
      y1: HEART_STARS[i].y,
      x2: HEART_STARS[i + 1].x,
      y2: HEART_STARS[i + 1].y,
      key: `seg-${i}`,
    });
  }
  if (completed) {
    const last = HEART_STARS[HEART_STARS.length - 1];
    const first = HEART_STARS[0];
    segments.push({
      x1: last.x,
      y1: last.y,
      x2: first.x,
      y2: first.y,
      key: 'seg-close',
    });
  }

  return (
    <section
      id="stars-game"
      className="reveal-stagger relative mx-auto w-full max-w-[760px] px-4 pt-10 pb-20 text-center sm:px-8 sm:pt-14 sm:pb-28"
      style={{'--r-delay': '0.45s'} as React.CSSProperties}
      aria-labelledby="stars-heading"
    >
      {/* Hairline divider */}
      <div className="mb-10 flex items-center justify-center gap-4" aria-hidden="true">
        <span className="h-px w-16 bg-gradient-to-l from-[#dfb65c]/50 to-transparent sm:w-28" />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#d95972" opacity="0.85">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <span className="h-px w-16 bg-gradient-to-r from-[#dfb65c]/50 to-transparent sm:w-28" />
      </div>

      <h2
        id="stars-heading"
        className="text-[clamp(2rem,7vw,2.9rem)] leading-[1.35] text-[#fcf3dc]"
        style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
      >
        ارسمي قلبنا بالنجوم
      </h2>

      <p className="mt-3 text-base text-[#efe5d2]/80 sm:text-lg">
        {completed ? 'اكتمل القلب..' : 'دوسي على النجمة المنوّرة بالترتيب'}
      </p>

      {/* Unboxed quiet numeric progress */}
      <p className="mt-2 text-sm text-[#e8cb7e]/85 tabular-nums">
        {toArabicDigits(litCount)} / {toArabicDigits(HEART_STARS.length)}
      </p>

      {/* Interactive Constellation Stage */}
      <div className="mx-auto mt-6 w-full max-w-[400px] rounded-3xl border border-[#dfb65c]/22 bg-[#0c1029]/55 px-2 py-4 backdrop-blur-sm sm:max-w-[440px] sm:p-6">
        <svg
          viewBox="0 0 360 320"
          className="mx-auto block h-auto w-full select-none overflow-visible"
          role="group"
          aria-label="لعبة توصيل عشر نجوم على شكل قلب"
        >
          <defs>
            <radialGradient id="heartFillGrad" cx="50%" cy="44%" r="58%">
              <stop offset="0%" stopColor="#e86e89" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#a62b46" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#5e1530" stopOpacity="0.65" />
            </radialGradient>
            <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#dfb65c" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#dfb65c" stopOpacity="0" />
            </radialGradient>
            <filter id="goldGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle dotted guide silhouette */}
          <path
            d={HEART_FILL_PATH}
            fill="none"
            stroke="#dfb65c"
            strokeOpacity={completed ? 0 : 0.14}
            strokeWidth="1.2"
            strokeDasharray="3 6"
            className="transition-opacity duration-700"
          />

          {/* Filled luminous heart once all 10 stars are connected */}
          {completed && (
            <path
              d={HEART_FILL_PATH}
              fill="url(#heartFillGrad)"
              stroke="#f5df9c"
              strokeWidth="1.8"
              strokeOpacity="0.85"
              className="heart-fill-reveal"
              filter="url(#goldGlow)"
            />
          )}

          {/* Drawn golden constellation lines */}
          {segments.map((seg) => (
            <line
              key={seg.key}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke="#f5df9c"
              strokeWidth="2.2"
              strokeLinecap="round"
              pathLength={1}
              className="constellation-line"
              filter="url(#goldGlow)"
            />
          ))}

          {/* Heart completion message centered inside the glowing heart */}
          {completed && (
            <text
              x="180"
              y="166"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#fff8eb"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '30px',
                filter: 'drop-shadow(0 2px 10px rgba(40, 8, 20, 0.7))',
              }}
              className="phrase-reveal"
            >
              بحبك يا أم رحيم
            </text>
          )}

          {/* 10 clickable constellation stars */}
          {HEART_STARS.map((star, idx) => {
            const isLit = idx < litCount;
            const isNext = !completed && idx === litCount;
            return (
              <g
                key={star.id}
                onClick={() => handleStarTap(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleStarTap(idx);
                  }
                }}
                role="button"
                tabIndex={isNext ? 0 : -1}
                aria-label={
                  isNext
                    ? `النجمة رقم ${star.id} — دوسي عليها`
                    : isLit
                      ? `النجمة رقم ${star.id} منوّرة`
                      : `النجمة رقم ${star.id}`
                }
                style={{
                  cursor: isNext ? 'pointer' : 'default',
                  outline: 'none',
                }}
              >
                {/* Generous 48px+ touch target around each star */}
                <circle cx={star.x} cy={star.y} r="28" fill="transparent" />

                {/* Active glowing halo */}
                {isNext && (
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r="24"
                    fill="url(#starGlow)"
                    className="star-halo-active"
                  />
                )}

                {/* Star shape */}
                <polygon
                  points={starPolygon(star.x, star.y, isNext ? 13 : isLit ? 10 : 8, isNext ? 5.6 : isLit ? 4.4 : 3.4)}
                  fill={isNext ? '#fff5d4' : isLit ? '#f5df9c' : '#8c80a6'}
                  fillOpacity={isNext ? 1 : isLit ? 0.96 : 0.42}
                  stroke={isNext ? '#dfb65c' : isLit ? '#f5df9c' : '#c9c0dc'}
                  strokeWidth={isNext ? 1.2 : 0.6}
                  strokeOpacity={isNext ? 0.9 : 0.4}
                  filter={isNext || isLit ? 'url(#goldGlow)' : undefined}
                  className="transition-all duration-300"
                />

                {/* Quiet number under the active next star so sequence is effortless */}
                {isNext && (
                  <text
                    x={star.x}
                    y={star.y + 24}
                    textAnchor="middle"
                    fill="#f5df9c"
                    fontSize="12"
                    style={{fontFamily: 'var(--font-body)'}}
                  >
                    {toArabicDigits(star.id)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Revealed love phrase area */}
      <div className="mx-auto mt-7 flex min-h-[82px] max-w-[520px] flex-col items-center justify-center px-3">
        {completed ? (
          <div key="final" className="phrase-reveal flex flex-col items-center">
            <p className="text-xl leading-[1.85] text-[#f5df9c] sm:text-2xl">
              &ldquo;{HEART_STARS[HEART_STARS.length - 1].phrase}&rdquo;
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 min-h-[44px] cursor-pointer bg-transparent px-4 text-sm text-[#e8cb7e]/80 underline decoration-[#dfb65c]/45 underline-offset-4 transition-colors hover:text-[#f5df9c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5df9c] rounded-lg"
            >
              ارسميه تاني
            </button>
          </div>
        ) : lastPhrase ? (
          <p
            key={litCount}
            className="phrase-reveal text-xl leading-[1.85] text-[#fcf3dc] sm:text-2xl"
          >
            &ldquo;{lastPhrase}&rdquo;
          </p>
        ) : (
          <p className="text-base text-[#efe5d2]/65 sm:text-lg">
            {activeStar ? `ابدئي بالنجمة رقم ${toArabicDigits(activeStar.id)} المنوّرة` : ''}
          </p>
        )}
      </div>
    </section>
  );
}
