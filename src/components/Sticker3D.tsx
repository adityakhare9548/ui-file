import React, { useRef, useState } from 'react';
import { ASMonogram } from './Icons';

/** Interactive 3D die-cut holographic badge sticker tailored to the Apex Dev crimson/orange theme */
export const Sticker3D: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: -4, ry: 8 });
  const [sheen, setSheen] = useState({ x: 35, y: 30, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 26,
      ry: (px - 0.5) * 28,
    });
    setSheen({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setTilt({ rx: -4, ry: 8 });
    setSheen({ x: 35, y: 30, active: false });
  };

  return (
    <div
      className="relative flex items-center justify-center select-none py-4"
      style={{ perspective: '950px' }}
    >
      {/* Ambient warm floor glow */}
      <div
        className="absolute w-52 h-52 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(255,59,48,0.34) 0%, rgba(255,106,0,0.2) 50%, transparent 75%)',
        }}
      />

      {/* Interactive 3D Sticker Body */}
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative w-56 h-56 sm:w-64 sm:h-64 cursor-grab active:cursor-grabbing"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(-5deg)`,
          transition: sheen.active
            ? 'transform 0.08s ease-out'
            : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        role="img"
        aria-label="Interactive 3D holographic Apex Dev badge sticker"
      >
        {/* Die-cut sticker backing thickness layers */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            transform: 'translateZ(-10px)',
            background: 'linear-gradient(145deg, #2a0c0a, #0e0e11)',
            boxShadow: '0 26px 46px rgba(0, 0, 0, 0.65)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full"
          style={{
            transform: 'translateZ(-5px)',
            background: 'linear-gradient(145deg, #FF3B30, #FF6A00)',
            opacity: 0.9,
          }}
        />

        {/* Front glossy vinyl sticker face */}
        <div
          className="relative w-full h-full rounded-full overflow-hidden flex flex-col items-center justify-center text-center p-6"
          style={{
            background:
              'radial-gradient(circle at 30% 24%, #261414 0%, #110c0e 56%, #070708 100%)',
            border: '5px solid #F5F5F5',
            boxShadow:
              'inset 0 0 28px rgba(255, 59, 48, 0.25), 0 0 0 1px rgba(255, 155, 84, 0.5)',
          }}
        >
          {/* Rotating circular dashed track */}
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="stickerRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF9B54" />
                <stop offset="50%" stopColor="#FF6A00" />
                <stop offset="100%" stopColor="#FF3B30" />
              </linearGradient>
              <path
                id="stickerTextPath"
                d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
              />
            </defs>
            <circle
              cx="100"
              cy="100"
              r="88"
              fill="none"
              stroke="url(#stickerRing)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              opacity="0.7"
            />
            <text
              fill="#F5F5F5"
              fillOpacity="0.78"
              fontSize="9.5"
              fontFamily="'Fragment Mono', ui-monospace, monospace"
              letterSpacing="2.8"
            >
              <textPath href="#stickerTextPath" startOffset="2%">
                APEX DEV · EST. 2026 · BUILD · LEARN ·
              </textPath>
            </text>
          </svg>

          {/* Elevated center emblem */}
          <div
            className="relative z-10 flex flex-col items-center gap-2"
            style={{ transform: 'translateZ(18px)' }}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF3B30] via-[#FF6A00] to-[#FF9B54] p-[1.5px] shadow-[0_6px_18px_rgba(255,59,48,0.45)]">
              <div className="w-full h-full rounded-[10.5px] bg-[#0b0a0d] flex items-center justify-center">
                <ASMonogram className="w-7 h-7 text-[#F5F5F5]" />
              </div>
            </div>
            <span className="font-display text-lg font-semibold tracking-[0.14em] uppercase text-[#F5F5F5] leading-none mt-1">
              APEX <span className="text-gradient-fire">DEV</span>
            </span>
            <span className="font-mono-meta text-[9px] tracking-[0.2em] uppercase text-[#FF9B54]">
              OPEN TO COLLAB
            </span>
          </div>

          {/* Cursor-reactive holographic foil sheen */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: sheen.active ? 0.65 : 0.28,
              background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(255, 238, 210, 0.72) 0%, rgba(255, 155, 84, 0.34) 24%, rgba(255, 59, 48, 0.22) 48%, transparent 72%)`,
              mixBlendMode: 'screen',
            }}
          />

          {/* Diagonal vinyl gloss band */}
          <div
            className="absolute -inset-8 pointer-events-none"
            style={{
              background:
                'linear-gradient(125deg, transparent 36%, rgba(255,255,255,0.16) 46%, rgba(255,255,255,0.03) 54%, transparent 62%)',
              transform: `translateX(${(sheen.x - 50) * 0.35}px)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
