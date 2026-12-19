import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { ArrowUpRightMark, CheckMark, CopyMark } from './Icons';
import SpecularButton from './SpecularButton';
import StarBorder from './StarBorder';
import { Sticker3D } from './Sticker3D';
import { EDITORIAL_EASE, EditorialReveal, MagneticWrap } from './MotionPrimitives';

type CopyStatus = 'idle' | 'copied' | 'error';

interface ContactSectionProps {
  theme: ThemeMode;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ theme }) => {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const isLight = theme === 'light';

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_EMAIL;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('Copy failed');
      }
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2800);
    } catch {
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 3200);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-24 border-b border-border overflow-hidden"
    >
      <div className="container-editorial flex flex-col gap-12">
        {/* Top Row: Clean Contact Headline & Email CTA + 3D Holographic Sticker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="section-label mb-4">05 / CONTACT</div>
              <h2 className="font-display font-medium text-ink tracking-[-0.04em] leading-[0.98] text-[clamp(2.3rem,5.2vw,4.2rem)] uppercase">
                Have an idea?
                <br />
                Let&apos;s make it move
                <span className="text-gradient-fire">.</span>
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-muted max-w-[48ch]">
                Open to conversations about web projects, creative technology,
                and student club collaborations.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-display text-lg sm:text-xl text-ink hover:text-accent transition-colors underline decoration-border-strong underline-offset-8 hover:decoration-accent"
                >
                  {CONTACT_EMAIL}
                </a>

                <MagneticWrap strength={0.16}>
                  <SpecularButton
                    size="sm"
                    radius={4}
                    tint="#ffffff"
                    tintOpacity={0.05}
                    blur={8}
                    textColor="var(--ink)"
                    lineColor="#FF6A00"
                    baseColor="#525252"
                    intensity={1}
                    idleIntensity={0.35}
                    shineSize={10}
                    shineFade={34}
                    thickness={1.2}
                    glow={0.9}
                    followMouse
                    proximity={220}
                    onClick={handleCopyEmail}
                    className="font-mono-meta text-[11px] uppercase tracking-[0.12em] !px-4 !py-2.5"
                    aria-live="polite"
                  >
                    {status === 'copied' ? (
                      <>
                        <CheckMark className="w-3.5 h-3.5 text-accent" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyMark className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </SpecularButton>
                </MagneticWrap>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <EditorialReveal delay={0.14}>
              <Sticker3D />
            </EditorialReveal>
          </div>
        </div>

        {/* Bottom Row: Cleanly Spaced Social Links (No Overlap) */}
        <EditorialReveal delay={0.14}>
          <div className="pt-8 border-t border-border">
            <div className="section-label text-[10px] mb-4">
              Connect Elsewhere
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SOCIAL_LINKS.map((link) => (
                <StarBorder
                  key={link.label}
                  as="a"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  color="#FF6A00"
                  trailColor="#FF3B30"
                  duration={4.5}
                  stars={1}
                  trailLength={0.3}
                  thickness={1}
                  radius={10}
                  glow={0.5}
                  hover="lap"
                  clickPulse
                  theme={isLight ? 'light' : 'dark'}
                  backgroundColor="var(--surface)"
                  textColor="var(--ink)"
                  borderColor="var(--border)"
                  className="group !px-5 !py-4 !w-full !flex !items-center !justify-between hover:text-accent transition-colors"
                >
                  <span className="font-display text-lg font-normal tracking-[-0.015em]">
                    {link.label}
                  </span>
                  <ArrowUpRightMark className="w-4 h-4 text-subtle group-hover:text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </StarBorder>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>

      <AnimatePresence>
        {status !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-surface-elevated border border-border-strong font-mono-meta text-xs text-ink flex items-center gap-2.5 rounded-sm shadow-lg"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                status === 'copied' ? 'bg-accent' : 'bg-amber-500'
              }`}
            />
            <span>
              {status === 'copied'
                ? 'Email copied to clipboard.'
                : 'Copy unavailable — select email manually.'}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
