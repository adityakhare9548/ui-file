import React from 'react';
import { PROCESS_STAGES } from '../data/portfolio';
import { ThemeMode } from '../hooks/useTheme';
import { EditorialReveal } from './MotionPrimitives';
import StarBorder from './StarBorder';
import Strands from './Strands';

interface ProcessSectionProps {
  theme: ThemeMode;
}

const FIRE_STRANDS_DARK = [
  '#FF3B30',
  '#FF6A00',
  '#FF9B54',
  '#FFF2E6',
  '#FF9B54',
  '#FF6A00',
  '#7A1612',
];

const FIRE_STRANDS_LIGHT = [
  '#C92A2A',
  '#E8590C',
  '#F76707',
  '#FFF4E6',
  '#E8590C',
  '#D9480F',
  '#5C0F0B',
];

export const ProcessSection: React.FC<ProcessSectionProps> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <section
      id="process"
      className="relative py-20 md:py-24 border-b border-border overflow-hidden"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-7">
            <EditorialReveal>
              <div className="section-label mb-3">04 / CREATIVE PROCESS</div>
              <h2 className="font-display font-medium text-ink tracking-[-0.035em] leading-[1.02] text-[clamp(2rem,4.4vw,3.5rem)] uppercase">
                How Ideas Take Form<span className="text-accent">.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted max-w-lg">
                A simple, iterative workflow that turns curiosity into clean,
                responsive projects. Move your cursor across or click the energy
                orb to stir the motion.
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] h-[280px] sm:h-[320px]">
              <Strands
                colors={isLight ? FIRE_STRANDS_LIGHT : FIRE_STRANDS_DARK}
                count={3}
                speed={1}
                energy={0.68}
                thickness={1.08}
                intensity={1.15}
                maxDevicePixelRatio={2}
                interactive
                clickPulse
                intro
                lightMode={isLight}
                glass
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STAGES.map((stage, idx) => (
            <EditorialReveal key={stage.number} delay={idx * 0.05}>
              <StarBorder
                as="div"
                color="#FF6A00"
                trailColor="#FF3B30"
                duration={5 + idx * 0.6}
                stars={1}
                trailLength={0.28}
                thickness={1}
                radius={10}
                glow={0.5}
                hover="lap"
                clickPulse
                theme={isLight ? 'light' : 'dark'}
                backgroundColor="var(--surface)"
                textColor="var(--ink)"
                borderColor="var(--border)"
                className="!p-6 !flex !flex-col !items-start !justify-start gap-3 h-full w-full text-left"
              >
                <span className="font-mono-meta text-xs tracking-[0.14em] text-accent">
                  {stage.number}
                </span>
                <h3 className="font-display text-lg font-medium tracking-[0.02em] text-ink">
                  {stage.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-muted">
                  {stage.description}
                </p>
              </StarBorder>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
