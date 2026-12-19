import React from 'react';
import { ArrowUpMark, ASMonogram } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="py-10">
      <div className="container-editorial flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <ASMonogram className="w-6 h-6 text-ink" />
          <span className="font-display text-xs font-semibold tracking-[0.16em] uppercase text-ink">
            APEX <span className="text-accent">DEV</span>
          </span>
          <span className="text-subtle font-mono-meta text-[11px]">
            © 2026 · India
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="self-start sm:self-auto inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-muted hover:text-accent transition-colors group"
        >
          <span>Back to top</span>
          <ArrowUpMark className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
};
