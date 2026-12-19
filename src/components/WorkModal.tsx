import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WorkStudy } from '../data/portfolio';
import { ArrowUpRightMark, CloseMark } from './Icons';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { WorkArtwork } from './WorkArtwork';

interface WorkModalProps {
  study: WorkStudy | null;
  onClose: () => void;
}

export const WorkModal: React.FC<WorkModalProps> = ({ study, onClose }) => {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="work-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="study-modal-title"
        >
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-bg border border-border-strong rounded-sm text-ink"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-bg border-b border-border">
              <div className="flex items-center gap-2.5 font-mono-meta text-[11px] tracking-[0.14em] uppercase text-muted">
                <span className="text-accent">{study.number}</span>
                <span>/</span>
                <span>{study.category}</span>
                <span className="hidden sm:inline">· {study.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Back to projects"
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-border font-mono-meta text-[11px] uppercase tracking-[0.12em] text-muted hover:text-ink hover:border-border-strong transition-colors rounded-sm"
              >
                <span className="hidden sm:inline">Back</span>
                <CloseMark className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="border-b border-border aspect-[16/9]">
              <WorkArtwork id={study.id} />
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-8 space-y-5">
                <div>
                  <h2
                    id="study-modal-title"
                    className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink"
                  >
                    {study.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.72] text-muted">
                    {study.overview}
                  </p>
                </div>

                <div>
                  <div className="section-label text-[10px] mb-2">
                    Creative Objective
                  </div>
                  <p className="text-[14px] leading-relaxed text-ink/85">
                    {study.objective}
                  </p>
                </div>

                <div>
                  <div className="section-label text-[10px] mb-2.5">
                    Process Notes
                  </div>
                  <ul className="space-y-2 text-[14px] text-ink/85">
                    {study.processNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="md:col-span-4 md:border-l md:border-border md:pl-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <div className="section-label text-[10px] mb-2.5">
                      Tools &amp; Focus
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {study.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 border border-border font-mono-meta text-[11px] text-ink/85 rounded-sm"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-[12px] text-subtle leading-relaxed">
                    Note: This entry is an experimental demonstration study, not a
                    completed client commission.
                  </div>
                </div>

                <a
                  href={study.sampleUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-ink text-bg font-mono-meta text-[11px] uppercase tracking-[0.1em] rounded-sm hover:bg-accent hover:text-white transition-colors"
                >
                  <span>Repository Link</span>
                  <ArrowUpRightMark className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
