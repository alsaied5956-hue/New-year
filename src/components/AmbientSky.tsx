import {useMemo} from 'react';

interface StarSpec {
  id: number;
  left: number;
  top: number;
  size: number;
  dur: number;
  delay: number;
  gold: boolean;
}

interface PetalSpec {
  id: number;
  left: number;
  dur: number;
  delay: number;
  sway: number;
  size: number;
  opacity: number;
  kind: 'petal' | 'heart';
  rotMid: number;
  rotEnd: number;
  color: string;
}

function seeded(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function AmbientSky() {
  const stars = useMemo<StarSpec[]>(() => {
    return Array.from({length: 54}, (_, i) => ({
      id: i,
      left: seeded(i + 1) * 100,
      top: seeded(i + 101) * 100,
      size: 1.2 + seeded(i + 201) * 2.4,
      dur: 3.2 + seeded(i + 301) * 4.2,
      delay: seeded(i + 401) * 5,
      gold: seeded(i + 501) > 0.62,
    }));
  }, []);

  const particles = useMemo<PetalSpec[]>(() => {
    const colors = ['#c9586e', '#d97086', '#dfb65c', '#a93a54', '#e8a4b2'];
    return Array.from({length: 16}, (_, i) => {
      const isHeart = i % 3 === 0;
      return {
        id: i,
        left: 3 + seeded(i + 601) * 94,
        dur: 13 + seeded(i + 701) * 11,
        delay: seeded(i + 801) * -18,
        sway: (seeded(i + 901) > 0.5 ? 1 : -1) * (18 + seeded(i + 1001) * 34),
        size: isHeart ? 11 + seeded(i + 1101) * 8 : 11 + seeded(i + 1101) * 9,
        opacity: isHeart ? 0.34 + seeded(i + 1201) * 0.25 : 0.28 + seeded(i + 1201) * 0.24,
        kind: isHeart ? 'heart' : 'petal',
        rotMid: 70 + seeded(i + 1301) * 110,
        rotEnd: 210 + seeded(i + 1401) * 180,
        color: colors[i % colors.length],
      };
    });
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {stars.map((s) => (
        <span
          key={s.id}
          className="sky-star absolute rounded-full"
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.gold ? '#f5df9c' : '#efe7dc',
              boxShadow: s.gold
                ? '0 0 6px rgba(245, 223, 156, 0.55)'
                : '0 0 5px rgba(239, 231, 220, 0.35)',
              '--s-dur': `${s.dur}s`,
              '--s-delay': `${s.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {particles.map((p) => (
        <span
          key={p.id}
          className="ambient-particle absolute top-0"
          style={
            {
              left: `${p.left}%`,
              '--p-dur': `${p.dur}s`,
              '--p-delay': `${p.delay}s`,
              '--p-sway': `${p.sway}px`,
              '--p-opacity': `${p.opacity}`,
              '--p-rot-mid': `${p.rotMid}deg`,
              '--p-rot-end': `${p.rotEnd}deg`,
            } as React.CSSProperties
          }
        >
          {p.kind === 'heart' ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill={p.color}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg
              width={p.size}
              height={p.size * 1.25}
              viewBox="0 0 20 26"
              fill={p.color}
            >
              <path d="M10 1C15 5 19 11 17.5 18.5C16.5 22.8 13.5 25 10 25C6.5 25 3.5 22.8 2.5 18.5C1 11 5 5 10 1Z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
