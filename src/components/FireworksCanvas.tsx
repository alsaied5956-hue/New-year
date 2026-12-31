import {useEffect, useRef} from 'react';

interface FireworksCanvasProps {
  active: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const PALETTE = ['#f5df9c', '#dfb65c', '#e77a8e', '#fcf5e6', '#c59bf0', '#f0a782'];

export function FireworksCanvas({active}: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];
    let rafId = 0;
    let lastLaunch = 0;

    const explode = (x: number, y: number, baseColor: string) => {
      const count = 42 + Math.floor(Math.random() * 24);
      const secondary = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 3.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 54 + Math.random() * 34,
          color: i % 3 === 0 ? secondary : baseColor,
          size: 1.5 + Math.random() * 1.8,
          gravity: 0.042,
        });
      }
    };

    const launchRocket = () => {
      const margin = width * 0.12;
      rockets.push({
        x: margin + Math.random() * (width - margin * 2),
        y: height + 10,
        vy: -(8.5 + Math.random() * 3.4),
        targetY: height * (0.14 + Math.random() * 0.34),
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    };

    // Launch two immediately so celebration feels alive at once
    launchRocket();
    window.setTimeout(() => launchRocket(), 260);
    window.setTimeout(() => launchRocket(), 560);

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastLaunch > 1100 + Math.random() * 650) {
        launchRocket();
        if (Math.random() > 0.62) launchRocket();
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.985;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.2) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + s.gravity;
        s.life += 1;

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        if (alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * alpha + 0.4, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden="true"
    />
  );
}
