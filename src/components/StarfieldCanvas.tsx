import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  hue: 'cream' | 'lavender' | 'pink' | 'silver';
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

const STAR_COLORS: Record<Star['hue'], string> = {
  cream: '246, 239, 230',
  lavender: '198, 182, 238',
  pink: '234, 192, 210',
  silver: '215, 220, 232',
};

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const hues: Star['hue'][] = ['cream', 'silver', 'lavender', 'pink'];
    const starCount = Math.min(140, Math.max(70, Math.floor((width * height) / 11500)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() < 0.14 ? 1.8 + Math.random() * 0.9 : 0.7 + Math.random() * 1.1,
      baseAlpha: 0.25 + Math.random() * 0.6,
      speed: 0.5 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      hue: hues[i % hues.length],
    }));

    const fireflyCount = Math.min(18, Math.max(8, Math.floor(width / 95)));
    const fireflies: Firefly[] = Array.from({ length: fireflyCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.08 - Math.random() * 0.18,
      r: 1.5 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = prefersReducedMotion
          ? s.baseAlpha
          : s.baseAlpha * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(${STAR_COLORS[s.hue]}, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.75 && twinkle > 0.62) {
          ctx.strokeStyle = `rgba(${STAR_COLORS[s.hue]}, ${(twinkle * 0.35).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 2.2, s.y);
          ctx.lineTo(s.x + s.r * 2.2, s.y);
          ctx.moveTo(s.x, s.y - s.r * 2.2);
          ctx.lineTo(s.x, s.y + s.r * 2.2);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        for (const f of fireflies) {
          f.x += f.vx + Math.sin(t * 0.6 + f.phase) * 0.12;
          f.y += f.vy;
          if (f.y < -12) f.y = height + 12;
          if (f.x < -12) f.x = width + 12;
          if (f.x > width + 12) f.x = -12;

          const glow = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.9 + f.phase));
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 4.5);
          grad.addColorStop(0, `rgba(246, 224, 185, ${glow.toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(227, 181, 200, ${(glow * 0.35).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(246, 224, 185, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    drawFrame(0);
    if (prefersReducedMotion) {
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    let rafId = 0;
    const loop = (now: number) => {
      drawFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
