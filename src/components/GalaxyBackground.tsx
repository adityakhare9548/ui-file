import React, { useEffect, useRef } from 'react';
import { ThemeMode } from '../hooks/useTheme';

interface GalaxyBackgroundProps {
  theme: ThemeMode;
}

/** Lightweight, GPU-friendly cosmic starfield & faint crimson/orange nebula layer */
export const GalaxyBackground: React.FC<GalaxyBackgroundProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const isDark = theme === 'dark';

    let width = 0;
    let height = 0;
    let raf = 0;
    let scrollY = window.scrollY;

    interface Star {
      x: number;
      y: number;
      r: number;
      alpha: number;
      speed: number;
      tint: string;
      twinkleOffset: number;
    }

    interface ShootingStar {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      len: number;
    }

    const tints = isDark
      ? ['255,255,255', '255,155,84', '255,90,60']
      : ['120,40,30', '200,80,30', '80,80,95'];

    let stars: Star[] = [];
    const shooters: ShootingStar[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(130, Math.max(55, Math.floor((width * height) / 14500)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.14 ? 1.55 : Math.random() * 1.05 + 0.3,
        alpha: Math.random() * 0.6 + 0.3,
        speed: Math.random() * 0.22 + 0.04,
        tint: tints[Math.floor(Math.random() * tints.length)],
        twinkleOffset: Math.random() * Math.PI * 2,
      }));
    };

    const spawnShooter = () => {
      if (reduceMotion || shooters.length >= 1) return;
      shooters.push({
        x: Math.random() * width * 0.85,
        y: Math.random() * height * 0.35,
        vx: 4.6 + Math.random() * 2.4,
        vy: 1.9 + Math.random() * 1.2,
        life: 0,
        maxLife: 65 + Math.random() * 35,
        len: 95 + Math.random() * 60,
      });
    };

    let tick = 0;
    const draw = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Draw multi-depth parallax stars
      for (const s of stars) {
        const py = ((s.y - scrollY * s.speed * 0.45) % height + height) % height;
        const twinkle = reduceMotion
          ? 1
          : 0.72 + Math.sin(tick * 1.3 + s.twinkleOffset) * 0.28;
        const a = s.alpha * twinkle * (isDark ? 1 : 0.32);

        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.tint},${a.toFixed(3)})`;
        ctx.fill();
      }

      // Occasional delicate shooting stars
      if (!reduceMotion && Math.random() < 0.0045) spawnShooter();

      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life += 1;
        const progress = sh.life / sh.maxLife;
        const fade = Math.sin(progress * Math.PI);
        if (progress >= 1 || sh.x > width + 120 || sh.y > height + 120) {
          shooters.splice(i, 1);
          continue;
        }
        const grad = ctx.createLinearGradient(
          sh.x,
          sh.y,
          sh.x - sh.len,
          sh.y - sh.len * (sh.vy / sh.vx)
        );
        grad.addColorStop(0, `rgba(255,155,84,${(fade * (isDark ? 0.65 : 0.25)).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(255,59,48,${(fade * (isDark ? 0.28 : 0.1)).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255,59,48,0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.len, sh.y - sh.len * (sh.vy / sh.vx));
        ctx.stroke();
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [theme]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle faint crimson / burnt-orange nebula clouds */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: theme === 'dark' ? 1 : 0.35,
          background:
            'radial-gradient(ellipse 56% 48% at 78% 20%, rgba(255, 59, 48, 0.2) 0%, transparent 70%), radial-gradient(ellipse 50% 42% at 14% 60%, rgba(255, 106, 0, 0.15) 0%, transparent 68%), radial-gradient(ellipse 46% 38% at 62% 88%, rgba(255, 179, 107, 0.11) 0%, transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
