import {useEffect, useState} from 'react';

interface CountdownSectionProps {
  onCelebrationChange: (celebrating: boolean) => void;
}

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

// Midnight January 1, 2027 Cairo time (UTC+02:00)
const TARGET_TIMESTAMP = new Date('2027-01-01T00:00:00+02:00').getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return {hours: 0, minutes: 0, seconds: 0, reached: true};
  }
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {hours, minutes, seconds, reached: false};
}

function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}

export function CountdownSection({onCelebrationChange}: CountdownSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const [previewCelebration, setPreviewCelebration] = useState(false);

  const isCelebrating = timeLeft.reached || previewCelebration;

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    onCelebrationChange(isCelebrating);
  }, [isCelebrating, onCelebrationChange]);

  const togglePreview = () => {
    setPreviewCelebration((prev) => !prev);
  };

  return (
    <section
      id="countdown"
      className="reveal-stagger relative mx-auto w-full max-w-[780px] px-4 py-14 text-center sm:px-8 sm:py-20"
      style={{'--r-delay': '0.28s'} as React.CSSProperties}
      aria-labelledby="countdown-heading"
    >
      {/* Hairline ornamental divider */}
      <div className="mb-10 flex items-center justify-center gap-4" aria-hidden="true">
        <span className="h-px w-16 bg-gradient-to-l from-[#dfb65c]/50 to-transparent sm:w-28" />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#dfb65c" opacity="0.85">
          <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
        </svg>
        <span className="h-px w-16 bg-gradient-to-r from-[#dfb65c]/50 to-transparent sm:w-28" />
      </div>

      {!isCelebrating ? (
        <div className="flex flex-col items-center">
          <p className="mb-3 text-sm text-[#e8cb7e]/85 sm:text-base">
            فاضل على أول سنة جديدة لينا بتوقيت القاهرة
          </p>
          <h2
            id="countdown-heading"
            className="mb-10 text-[clamp(1.9rem,6vw,2.75rem)] leading-[1.35] text-[#fcf3dc]"
            style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
          >
            مستنيين لحظتنا الحلوة
          </h2>

          {/* Clean open countdown digits with delicate vertical hairlines */}
          <div
            dir="ltr"
            className="grid w-full max-w-[520px] grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 rounded-2xl border border-[#dfb65c]/25 bg-[#121633]/55 px-4 py-8 backdrop-blur-md sm:gap-5 sm:rounded-3xl sm:px-10 sm:py-10"
            role="timer"
            aria-live="polite"
            aria-label={`${timeLeft.hours} ساعة و ${timeLeft.minutes} دقيقة و ${timeLeft.seconds} ثانية`}
          >
            <div className="flex flex-col items-center">
              <span className="tabular-nums text-[clamp(2.4rem,10vw,4rem)] font-bold leading-none text-[#f5df9c]">
                {padTwo(timeLeft.hours)}
              </span>
              <span className="mt-3 text-sm text-[#efe5d2]/80 sm:text-base">ساعة</span>
            </div>

            <span className="pb-6 text-2xl font-light text-[#dfb65c]/55 sm:text-4xl" aria-hidden="true">
              :
            </span>

            <div className="flex flex-col items-center">
              <span className="tabular-nums text-[clamp(2.4rem,10vw,4rem)] font-bold leading-none text-[#f5df9c]">
                {padTwo(timeLeft.minutes)}
              </span>
              <span className="mt-3 text-sm text-[#efe5d2]/80 sm:text-base">دقيقة</span>
            </div>

            <span className="pb-6 text-2xl font-light text-[#dfb65c]/55 sm:text-4xl" aria-hidden="true">
              :
            </span>

            <div className="flex flex-col items-center">
              <span className="tabular-nums text-[clamp(2.4rem,10vw,4rem)] font-bold leading-none text-[#f5df9c]">
                {padTwo(timeLeft.seconds)}
              </span>
              <span className="mt-3 text-sm text-[#efe5d2]/80 sm:text-base">ثانية</span>
            </div>
          </div>

          {/* Discreet helper to preview fireworks before midnight */}
          <button
            type="button"
            onClick={togglePreview}
            className="mt-6 min-h-[44px] cursor-pointer bg-transparent px-4 text-sm text-[#e8cb7e]/75 underline decoration-[#dfb65c]/40 underline-offset-4 transition-colors hover:text-[#f5df9c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5df9c] rounded-lg"
          >
            جرّبي لحظة الاحتفال
          </button>
        </div>
      ) : (
        <div className="phrase-reveal rounded-3xl border border-[#dfb65c]/40 bg-[#191233]/70 px-6 py-12 shadow-[0_18px_52px_rgba(223,182,92,0.12)] backdrop-blur-md sm:px-12 sm:py-16">
          <div className="mb-4 flex items-center justify-center gap-2 text-[#f5df9c]" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
            </svg>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#d95972">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" />
            </svg>
          </div>

          <h2
            id="countdown-heading"
            className="text-[clamp(2.2rem,8vw,3.5rem)] leading-[1.4] text-[#fcf3dc]"
            style={{fontFamily: 'var(--font-display)', textWrap: 'balance'}}
          >
            كل سنة وإنتي معايا يا سلمى
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-[#f0d99e] sm:text-xl">
            أول راس سنة لينا بعد شهرين.. والسنة الجاية خطيبتي إن شاء الله
          </p>

          {!timeLeft.reached && previewCelebration && (
            <button
              type="button"
              onClick={togglePreview}
              className="mt-7 min-h-[44px] cursor-pointer bg-transparent px-4 text-sm text-[#e8cb7e]/80 underline decoration-[#dfb65c]/40 underline-offset-4 transition-colors hover:text-[#f5df9c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5df9c] rounded-lg"
            >
              ارجعي للعداد
            </button>
          )}
        </div>
      )}
    </section>
  );
}
