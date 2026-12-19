import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ThemeMode } from '../hooks/useTheme';
import LineSpiral from './LineSpiral';
import SpecularButton from './SpecularButton';
import StarBorder from './StarBorder';
import { ArrowDownMark } from './Icons';
import { EDITORIAL_EASE, MagneticWrap } from './MotionPrimitives';

interface HeroSectionProps {
  theme: ThemeMode;
}

const EMBERS = [
  { left: '22%', bottom: '18%', delay: '0s', size: 3 },
  { left: '74%', bottom: '24%', delay: '1.1s', size: 2.5 },
  { left: '36%', bottom: '12%', delay: '2.2s', size: 2 },
  { left: '64%', bottom: '15%', delay: '3.0s', size: 3 },
  { left: '48%', bottom: '20%', delay: '0.6s', size: 2 },
];

const PROFILE_STORAGE_KEY = 'apex-dev-profile-photo';

export const HeroSection: React.FC<HeroSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(() => {
    try {
      return localStorage.getItem(PROFILE_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (photoUrl) localStorage.setItem(PROFILE_STORAGE_KEY, photoUrl);
      else localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage quota errors
    }
  }, [photoUrl]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="home"
      className="relative min-h-[94vh] pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-[#070708]"
    >
      {/* Primary Animated Background: Interactive LineSpiral matching crimson/orange theme */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <LineSpiral
          colors={['#FFFFFF', '#FFB36B', '#FF6A00', '#FF3B30']}
          lines={5}
          layers={3}
          twist={1}
          speed={1}
          spin={0.2}
          thickness={1.18}
          streaks={0.82}
          depth={1.35}
          blur={0.06}
          glow={0.52}
          brightness={1.24}
          dpr={2}
          mouseInteraction={true}
          clickBurst={true}
        />
      </div>

      {/* Deep obsidian + warm crimson/orange cosmic readability scrim */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        aria-hidden="true"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 68% 64% at 74% 52%, rgba(255, 59, 48, 0.16) 0%, transparent 60%), radial-gradient(ellipse 52% 48% at 22% 52%, rgba(7, 7, 8, 0.56) 0%, rgba(7, 7, 8, 0.2) 60%, rgba(7, 7, 8, 0.44) 100%), linear-gradient(to bottom, rgba(7, 7, 8, 0.4) 0%, transparent 22%, transparent 78%, #070708 100%)'
            : 'radial-gradient(ellipse 68% 64% at 74% 52%, rgba(255, 106, 0, 0.16) 0%, transparent 60%), radial-gradient(ellipse 56% 52% at 22% 52%, rgba(7, 7, 8, 0.62) 0%, rgba(7, 7, 8, 0.24) 60%, rgba(7, 7, 8, 0.48) 100%), linear-gradient(to bottom, rgba(7, 7, 8, 0.4) 0%, transparent 22%, transparent 80%, rgba(7, 7, 8, 0.88) 100%)',
        }}
      />

      {/* Top technical meta strip */}
      <div className="container-editorial relative z-10 flex items-center justify-between gap-4 font-mono-meta text-[11px] tracking-[0.14em] uppercase text-[#a8adb9]">
        <span className="flex items-center gap-2.5">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#FF3B30] shadow-[0_0_8px_#FF3B30]"
            aria-hidden="true"
          />
          <span>APEX DEV · STUDENT PORTFOLIO</span>
        </span>
        <span className="hidden sm:inline text-[#92929A]">
          REAL-TIME / THREE.JS / 2026
        </span>
      </div>

      {/* Main Headline + Levitation Profile Silhouette Centerpiece */}
      <div className="container-editorial relative z-10 my-auto py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-display font-semibold text-[#F5F5F5] leading-[0.94] tracking-[-0.045em] text-[clamp(2.8rem,7.6vw,6.2rem)] uppercase"
            >
              <span className="block">
                Hey, I&apos;m{' '}
                <span className="text-gradient-fire">Apex Dev</span>.
              </span>
              <span className="block text-[clamp(1.7rem,4.2vw,3.2rem)] mt-3.5 text-[#dedee3] font-medium">
                Designing Motion &amp; Worlds.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-[54ch] text-[15px] md:text-[17px] leading-[1.7] text-[#b8b8c0]"
            >
              I&apos;m a college student exploring web design, 3D motion, and
              creative coding. I love building sleek, futuristic digital projects
              and sharing what I learn with clubs and fellow students.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrap>
                <SpecularButton
                  size="sm"
                  radius={999}
                  tint="#FF3B30"
                  tintOpacity={0.22}
                  blur={10}
                  textColor="#F5F5F5"
                  lineColor="#FF9B54"
                  baseColor="#FF3B30"
                  intensity={1.1}
                  idleIntensity={0.45}
                  shineSize={12}
                  shineFade={36}
                  thickness={1.4}
                  glow={1.1}
                  followMouse
                  proximity={250}
                  className="font-mono-meta text-xs tracking-[0.1em] uppercase !px-6 !py-3.5"
                  onClick={() =>
                    document
                      .querySelector('#work')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  <span>Explore Projects</span>
                  <ArrowDownMark className="w-3.5 h-3.5" />
                </SpecularButton>
              </MagneticWrap>
              <MagneticWrap>
                <SpecularButton
                  size="sm"
                  radius={999}
                  tint="#ffffff"
                  tintOpacity={0.05}
                  blur={10}
                  textColor="#F5F5F5"
                  lineColor="#FF6A00"
                  baseColor="#525252"
                  intensity={1}
                  idleIntensity={0.35}
                  shineSize={10}
                  shineFade={34}
                  thickness={1.2}
                  glow={1}
                  followMouse
                  proximity={250}
                  className="font-mono-meta text-xs tracking-[0.1em] uppercase !px-6 !py-3.5"
                  onClick={() =>
                    document
                      .querySelector('#contact')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  <span>Say Hello</span>
                </SpecularButton>
              </MagneticWrap>
            </motion.div>
          </div>

          {/* Floating Levitation Profile Centerpiece — No Rectangular Border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative py-6"
            style={{ perspective: '1000px' }}
          >
            {/* Soft cosmic atmospheric halo behind silhouette */}
            <div
              className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,59,48,0.34) 0%, rgba(255,106,0,0.18) 45%, transparent 74%)',
              }}
            />

            {/* Floating ember particles rising around the figure */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {EMBERS.map((e, i) => (
                <span
                  key={i}
                  className="animate-ember absolute rounded-full"
                  style={{
                    left: e.left,
                    bottom: e.bottom,
                    width: e.size,
                    height: e.size,
                    background:
                      i % 2 === 0
                        ? 'radial-gradient(circle, #FF9B54, #FF3B30)'
                        : '#FF6A00',
                    boxShadow: '0 0 10px rgba(255, 106, 0, 0.85)',
                    animationDelay: e.delay,
                  }}
                />
              ))}
            </div>

            {/* Levitating Profile Photo or Glowing Silhouette */}
            <div className="relative z-10 animate-levitate flex flex-col items-center">
              <div
                className="relative w-60 h-72 sm:w-72 sm:h-80 flex items-end justify-center"
                style={{
                  filter:
                    'drop-shadow(0 0 10px rgba(255,59,48,0.65)) drop-shadow(0 0 28px rgba(255,106,0,0.35))',
                }}
              >
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Profile picture"
                    className="w-full h-full object-cover object-top rounded-[44%_44%_36%_36%/32%_32%_24%_24%]"
                    style={{
                      border: '2px solid rgba(255, 106, 0, 0.72)',
                      maskImage:
                        'linear-gradient(to bottom, black 78%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, black 78%, transparent 100%)',
                    }}
                  />
                ) : (
                  <svg
                    viewBox="0 0 260 320"
                    className="w-full h-full overflow-visible"
                    fill="none"
                    role="img"
                    aria-label="Floating profile silhouette placeholder for Apex Dev"
                  >
                    <defs>
                      <linearGradient
                        id="silhouetteRim"
                        x1="20%"
                        y1="0%"
                        x2="80%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#FF9B54" />
                        <stop offset="48%" stopColor="#FF6A00" />
                        <stop offset="100%" stopColor="#FF3B30" />
                      </linearGradient>
                      <linearGradient
                        id="silhouetteFill"
                        x1="50%"
                        y1="0%"
                        x2="50%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#1b1315" stopOpacity="0.96" />
                        <stop offset="65%" stopColor="#0e0b0d" stopOpacity="0.98" />
                        <stop offset="100%" stopColor="#070708" stopOpacity="0.88" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M130 34c26 0 46 21 46 48 0 25-15 44-34 50 1 8 5 14 14 18 32 14 58 46 66 96 2 14-6 26-20 30-22 6-46 10-72 10s-50-4-72-10c-14-4-22-16-20-30 8-50 34-82 66-96 9-4 13-10 14-18-19-6-34-25-34-50 0-27 20-48 46-48Z"
                      fill="url(#silhouetteFill)"
                      stroke="url(#silhouetteRim)"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M130 42c21 0 38 17 38 40 0 18-10 34-24 41"
                      stroke="#FF9B54"
                      strokeOpacity="0.55"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                    <path
                      d="M66 244c9-40 28-64 52-76"
                      stroke="#FF3B30"
                      strokeOpacity="0.5"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
            </div>

            {/* Elliptical Glowing Energy Platform Beneath the Figure */}
            <div className="relative -mt-4 flex flex-col items-center pointer-events-none" aria-hidden="true">
              <div
                className="animate-platform-pulse w-52 sm:w-64 h-8 rounded-[100%]"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(255,155,84,0.45) 0%, rgba(255,59,48,0.28) 42%, transparent 72%)',
                  border: '1px solid rgba(255, 106, 0, 0.55)',
                  boxShadow:
                    '0 0 28px rgba(255, 59, 48, 0.48), inset 0 0 18px rgba(255, 155, 84, 0.35)',
                }}
              />
              <div
                className="w-36 sm:w-44 h-[2px] -mt-4 rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, #FF9B54, #FF3B30, transparent)',
                }}
              />
            </div>

            {/* Add / Change Profile Picture Control + Ambition */}
            <div className="relative z-10 mt-5 flex flex-col items-center text-center max-w-xs gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
                aria-label="Upload profile picture"
              />
              <div className="flex items-center gap-3">
                <StarBorder
                  color="#FF9B54"
                  trailColor="#FF3B30"
                  duration={4}
                  stars={1}
                  trailLength={0.32}
                  thickness={1}
                  radius={999}
                  glow={0.65}
                  hover="lap"
                  clickPulse
                  theme="dark"
                  backgroundColor="rgba(255, 59, 48, 0.1)"
                  borderColor="rgba(255, 106, 0, 0.45)"
                  textColor="#F5F5F5"
                  onClick={() => fileInputRef.current?.click()}
                  className="!px-4 !py-1.5 font-mono-meta text-[10px] tracking-[0.12em] uppercase"
                >
                  {photoUrl ? 'Change Photo' : '+ Add Profile Photo'}
                </StarBorder>
                {photoUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoUrl(null)}
                    className="font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#92929A] hover:text-[#FF9B54] transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
              <p className="text-[12.5px] leading-relaxed text-[#b8b8c0]">
                <span className="font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#FF9B54] mr-1.5">
                  Ambition:
                </span>
                To engineer fast, human-friendly digital products that blend
                clean code with memorable visual design.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom technical strip & scroll cue */}
      <div className="container-editorial relative z-10 flex items-center justify-between gap-4 pt-6 border-t border-white/10 font-mono-meta text-[11px] tracking-[0.12em] uppercase text-[#92929A]">
        <span>Focus: Modern Web &amp; Interactive 3D</span>
        <a
          href="#work"
          className="inline-flex items-center gap-2 hover:text-[#FF9B54] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDownMark className="w-3 h-3" />
        </a>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-border z-10" />
    </section>
  );
};
