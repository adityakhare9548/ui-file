import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { createTopDockController } from '../shaders/animated-top-dock/topDockController';
import { ArrowUpRightMark, ASMonogram, CloseMark, MoonMark, SunMark } from './Icons';
import SpecularButton from './SpecularButton';
import StarBorder from './StarBorder';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ICONS: Record<(typeof NAV_ITEMS)[number]['id'], React.ReactNode> = {
  home: (
    <>
      <path d="M2.5 7.2 8 2.6l5.5 4.6" />
      <path d="M4.2 6.4v6.7h7.6V6.4" />
    </>
  ),
  work: (
    <>
      <rect x="2" y="3" width="12" height="10" rx="1.4" />
      <path d="M2 6.2h12M5 4.6h.01M7 4.6h.01" />
    </>
  ),
  about: (
    <>
      <circle cx="8" cy="5.6" r="2.5" />
      <path d="M3.2 13.4c0-2.5 2.2-4.1 4.8-4.1s4.8 1.6 4.8 4.1" />
    </>
  ),
  process: (
    <>
      <circle cx="3.2" cy="8" r="1.4" />
      <circle cx="12.6" cy="4" r="1.4" />
      <circle cx="12.6" cy="12" r="1.4" />
      <path d="M4.6 7.4 11.2 4.6M4.6 8.6l6.6 2.8" />
    </>
  ),
  contact: (
    <>
      <rect x="2" y="3.2" width="12" height="9.6" rx="1.4" />
      <path d="m2.5 4.2 5.5 4.2 5.5-4.2" />
    </>
  ),
};

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const dockRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Main Header Control Deck powered by exact ThreeUI topDockController physics
  useEffect(() => {
    const nav = dockRef.current;
    if (!nav) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    return createTopDockController(nav, () => ({
      proximity: 122,
      spring: 0.19,
      damping: 0.7,
      widthGrowth: 17,
      heightGrowth: 16,
      drop: 3.5,
      axis: 'x',
      distribute: false,
      lockTrack: true,
    }));
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean) as Element[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const onHero = !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-400 ${
          scrolled ? 'border-b border-border backdrop-blur-md' : 'border-b border-transparent'
        }`}
        style={{ backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent' }}
      >
        <div className="container-editorial h-[78px] flex items-center justify-between gap-4">
          {/* Left: Minimal Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="Apex Dev — Back to top"
          >
            <ASMonogram
              className={`w-7 h-7 transition-transform duration-300 group-hover:scale-105 ${
                onHero ? 'text-[#F3F1EC]' : 'text-ink'
              }`}
            />
            <span
              className={`font-display text-[13px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                onHero ? 'text-[#F3F1EC]' : 'text-ink'
              }`}
            >
              APEX <span className="text-gradient-fire">DEV</span>
            </span>
          </a>

          {/* Center: Command Bar Control Deck wrapped in StarBorder + exact ThreeUI topDockController */}
          <StarBorder
            as="div"
            color="#FF6A00"
            trailColor="#FF3B30"
            duration={5}
            stars={1}
            trailLength={0.28}
            thickness={1}
            radius={14}
            glow={0.55}
            hover="lap"
            clickPulse={false}
            theme={onHero || theme === 'dark' ? 'dark' : 'light'}
            backgroundColor={
              onHero ? 'rgba(11, 13, 18, 0.72)' : theme === 'dark' ? 'rgba(16, 16, 19, 0.85)' : 'rgba(255, 255, 255, 0.85)'
            }
            borderColor={onHero ? 'rgba(255, 255, 255, 0.12)' : undefined}
            className="hidden lg:inline-flex !p-1.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          >
            <nav
              ref={dockRef}
              aria-label="Primary control deck"
              data-dock-state="idle"
              data-dock-max="0.00"
              className="inline-flex items-center gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    data-dock-item
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono-meta text-[11px] tracking-[0.06em] whitespace-nowrap transition-colors will-change-transform ${
                      isActive
                        ? onHero
                          ? 'bg-white/[0.12] text-[#F3F1EC] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                          : 'bg-accent/15 text-ink'
                        : onHero
                        ? 'text-[#b2b7c4] hover:text-[#F3F1EC] hover:bg-white/[0.06]'
                        : 'text-muted hover:text-ink hover:bg-ink/[0.05]'
                    }`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-[#FF3B30]' : 'opacity-80'
                      }`}
                      aria-hidden="true"
                    >
                      {NAV_ICONS[item.id]}
                    </svg>
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </StarBorder>

          {/* Right: Theme Toggle + Connect CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-colors ${
                onHero
                  ? 'border-white/20 text-[#F3F1EC] hover:border-white/45'
                  : 'border-border text-ink hover:border-border-strong'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -25, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 25, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="flex items-center justify-center"
                >
                  {theme === 'dark' ? <SunMark /> : <MoonMark />}
                </motion.span>
              </AnimatePresence>
            </button>

            <div className="hidden sm:inline-flex">
              <SpecularButton
                size="sm"
                radius={8}
                tint="#FF3B30"
                tintOpacity={0.2}
                blur={8}
                textColor={onHero || theme === 'dark' ? '#F5F5F5' : '#111113'}
                lineColor="#FF9B54"
                baseColor="#FF3B30"
                intensity={1}
                idleIntensity={0.4}
                shineSize={10}
                shineFade={32}
                thickness={1.2}
                glow={1}
                followMouse
                proximity={220}
                className="font-mono-meta text-[11px] tracking-[0.08em] uppercase !px-4 !py-2"
                onClick={() =>
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span>Connect</span>
                <ArrowUpRightMark className="w-3.5 h-3.5" />
              </SpecularButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 border rounded-lg transition-colors ${
                onHero
                  ? 'border-white/25 text-[#F3F1EC]'
                  : 'border-border text-ink hover:border-border-strong'
              }`}
            >
              <span className="w-4 h-[1.4px] bg-current" />
              <span className="w-4 h-[1.4px] bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 lg:hidden bg-bg flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="container-editorial h-[78px] flex items-center justify-between border-b border-border">
              <span className="font-display text-sm font-semibold tracking-[0.16em] uppercase text-ink">
                APEX <span className="text-accent">DEV</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 flex items-center justify-center border border-border rounded-lg text-ink"
              >
                <CloseMark />
              </button>
            </div>

            <nav className="container-editorial flex-1 flex flex-col justify-center gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  className="py-4 border-b border-border flex items-baseline justify-between group"
                >
                  <span className="font-display text-3xl font-medium tracking-tight text-ink group-hover:text-accent transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono-meta text-xs text-subtle">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="container-editorial py-6 border-t border-border flex items-center justify-between text-xs text-muted font-mono-meta">
              <span>APEX DEV · 2026</span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="uppercase tracking-[0.1em] text-ink underline underline-offset-4"
              >
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
