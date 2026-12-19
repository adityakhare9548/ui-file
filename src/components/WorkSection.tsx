import React, { useMemo, useState } from 'react';
import { WORK_STUDIES, WorkStudy } from '../data/portfolio';
import { ArrowUpRightMark } from './Icons';
import { EditorialReveal } from './MotionPrimitives';
import { WorkArtwork } from './WorkArtwork';
import StarBorder from './StarBorder';

interface WorkSectionProps {
  onSelectStudy: (study: WorkStudy) => void;
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web App' },
  { id: 'react', label: 'React & API' },
  { id: 'ui', label: 'UI & Data' },
] as const;

type FilterId = (typeof FILTER_OPTIONS)[number]['id'];

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectStudy }) => {
  const [filter, setFilter] = useState<FilterId>('all');

  const visibleStudies = useMemo(
    () =>
      filter === 'all'
        ? WORK_STUDIES
        : WORK_STUDIES.filter((s) => s.filterKey === filter),
    [filter]
  );

  return (
    <section id="work" className="relative py-20 md:py-24 border-b border-border">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <EditorialReveal>
            <div className="section-label mb-3">01 / STUDENT PROJECTS</div>
            <h2 className="font-display font-medium text-ink tracking-[-0.035em] leading-[1.02] text-[clamp(2rem,4.4vw,3.5rem)] uppercase">
              Things I&apos;ve Built<span className="text-accent">.</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.08}>
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(opt.id)}
                    className={`px-3.5 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.1em] rounded-sm border transition-colors ${
                      active
                        ? 'bg-accent border-accent text-white'
                        : 'border-border text-muted hover:text-ink hover:border-border-strong'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </EditorialReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleStudies.map((study, idx) => (
            <EditorialReveal key={study.id} delay={idx * 0.05}>
              <StarBorder
                as="article"
                color="#FF6A00"
                trailColor="#FF3B30"
                duration={5.5}
                stars={1}
                trailLength={0.28}
                thickness={1}
                radius={8}
                glow={0.55}
                hover="lap"
                clickPulse
                theme="dark"
                backgroundColor="var(--surface)"
                textColor="var(--ink)"
                borderColor="var(--border)"
                className="group !p-0 !block h-full w-full !flex !flex-col !items-stretch !justify-start overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  aria-label={`Open ${study.title} details`}
                  className="relative block w-full aspect-[16/10] overflow-hidden border-b border-border text-left"
                >
                  <div className="w-full h-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]">
                    <WorkArtwork id={study.id} />
                  </div>
                </button>

                <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <div className="flex items-center gap-2 font-mono-meta text-[10px] tracking-[0.14em] uppercase text-subtle">
                      <span className="text-accent">{study.number}</span>
                      <span>/</span>
                      <span>{study.category}</span>
                      <span>· {study.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-ink">
                      <button
                        type="button"
                        onClick={() => onSelectStudy(study)}
                        className="hover:text-accent transition-colors text-left"
                      >
                        {study.title}
                      </button>
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                      {study.shortDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    className="self-start inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.1em] text-ink hover:text-accent transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRightMark className="w-3.5 h-3.5" />
                  </button>
                </div>
              </StarBorder>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
