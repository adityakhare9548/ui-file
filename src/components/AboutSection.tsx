import React from 'react';
import { CAPABILITIES, TOOLS_OF_INTEREST } from '../data/portfolio';
import { ThreeDPaper } from '../shaders/3d-paper/ThreeDPaper';
import { EditorialReveal } from './MotionPrimitives';
import StarBorder from './StarBorder';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 md:py-24 border-b border-border">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Exact Registered ThreeUI ThreeDPaper (variant="original") */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <div className="section-label mb-4">03 / ABOUT</div>
              <StarBorder
                as="div"
                color="#FF9B54"
                trailColor="#FF3B30"
                duration={6}
                stars={2}
                trailLength={0.24}
                thickness={1}
                radius={8}
                glow={0.55}
                hover="brighten"
                clickPulse={false}
                theme="dark"
                backgroundColor="#08080a"
                borderColor="var(--border)"
                className="shader-frame !p-0 !block w-full h-[420px] sm:h-[490px] lg:h-[540px] overflow-hidden"
              >
                <ThreeDPaper variant="original" />
              </StarBorder>
              <div className="mt-3 flex items-center justify-between font-mono-meta text-[10px] tracking-[0.12em] uppercase text-subtle">
                <span>ThreeUI 3D Paper · Interactive</span>
                <span>India</span>
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Bio + Capabilities + Tools of Interest */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <EditorialReveal delay={0.08}>
              <h2 className="font-display font-medium text-ink tracking-[-0.035em] leading-[1.0] text-[clamp(2.1rem,4.6vw,3.6rem)] uppercase">
                Curious by Nature.
                <br />
                Creative by Design<span className="text-accent">.</span>
              </h2>
              <p className="mt-5 max-w-[58ch] text-[15px] md:text-[16px] leading-[1.72] text-muted">
                I&apos;m a student exploring 3D design, motion graphics, visual
                storytelling, and digital experimentation. I learn by building—
                turning rough ideas into kinetic studies, studying how light
                shapes form, and continuously sharpening creative problem-solving.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.14}>
              <div className="pt-6 border-t border-border">
                <div className="section-label text-[10px] mb-4">Capabilities</div>
                <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2.5 text-[13.5px] text-ink/90">
                  {CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="pt-6 border-t border-border">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <span className="section-label text-[10px]">
                    Software &amp; Tools of Interest
                  </span>
                  <span className="font-mono-meta text-[10px] text-subtle">
                    Editable placeholders
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TOOLS_OF_INTEREST.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 border border-border font-mono-meta text-[11px] tracking-[0.06em] text-muted hover:text-ink hover:border-border-strong transition-colors rounded-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
