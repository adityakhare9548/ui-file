import React from 'react';
import { WorkStudy } from '../data/portfolio';

/** Realistic interactive-looking previews for the 3 student projects */
export const WorkArtwork: React.FC<{ id: WorkStudy['id'] }> = ({ id }) => {
  switch (id) {
    case 'study-planner':
      return (
        <div className="w-full h-full bg-[#0e1017] text-[#F3F1EC] p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-sm bg-[#FF3B30]" />
              <span className="font-mono-meta text-[10px] tracking-[0.12em] uppercase text-white/85">
                Study Planner
              </span>
            </div>
            <span className="text-[10px] text-white/45">Week 11</span>
          </div>

          <div className="grid grid-cols-5 gap-1.5 my-3">
            {[
              { d: 'M', n: '16', a: false },
              { d: 'T', n: '17', a: false },
              { d: 'W', n: '18', a: true },
              { d: 'T', n: '19', a: false },
              { d: 'F', n: '20', a: false },
            ].map((day) => (
              <div
                key={day.n}
                className={`py-2 px-1 text-center border rounded-[2px] ${
                  day.a
                    ? 'border-[#FF6A00]/70 bg-[#FF3B30]/15'
                    : 'border-white/[0.08] bg-white/[0.02]'
                }`}
              >
                <div className="text-[9px] text-white/45">{day.d}</div>
                <div className="font-display text-xs font-medium mt-0.5">{day.n}</div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 text-[11px]">
            {[
              { t: 'Review DS&A lecture notes', done: true },
              { t: 'Finish JS async worksheet', done: false },
              { t: 'Draft club poster layout', done: false },
            ].map((task) => (
              <div key={task.t} className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-[2px] border shrink-0 ${
                    task.done ? 'bg-[#FF3B30] border-[#FF3B30]' : 'border-white/25'
                  }`}
                />
                <span
                  className={`truncate ${
                    task.done ? 'line-through text-white/40' : 'text-white/85'
                  }`}
                >
                  {task.t}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2.5 mt-2 border-t border-white/[0.07]">
            <div className="flex justify-between text-[10px] text-white/50 mb-1">
              <span>Daily Progress</span>
              <span className="text-white/85">33%</span>
            </div>
            <div className="h-1 bg-white/[0.08] rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-[#FF6A00]" />
            </div>
          </div>
        </div>
      );

    case 'weather-dashboard':
      return (
        <div className="relative w-full h-full bg-[#0d1118] text-[#F3F1EC] p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 88% 15%, rgba(255, 106, 0, 0.2), transparent 70%)',
            }}
          />
          <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <div>
              <div className="font-mono-meta text-[9px] uppercase tracking-[0.12em] text-white/45">
                Campus Weather
              </div>
              <div className="font-display text-xs font-medium mt-0.5">Pune, India</div>
            </div>
            <span className="text-[10px] px-2 py-0.5 border border-white/15 text-white/75 rounded-[2px]">
              Clear
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between my-3">
            <div>
              <div className="font-display text-4xl font-medium leading-none tracking-tight">
                26°<span className="text-base text-white/45 align-top ml-0.5">C</span>
              </div>
              <div className="text-[10px] text-white/50 mt-1.5">
                High 28° · Low 19°
              </div>
            </div>
            <div className="text-right text-[10px] space-y-1 text-white/70">
              <div>Humidity 58%</div>
              <div>Wind 14 km/h</div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-5 gap-1.5 items-end h-12 pt-2 border-t border-white/[0.08]">
            {[
              { t: '9a', h: '48%', active: false },
              { t: '12p', h: '76%', active: false },
              { t: '3p', h: '94%', active: true },
              { t: '6p', h: '60%', active: false },
              { t: '9p', h: '38%', active: false },
            ].map((slot) => (
              <div key={slot.t} className="flex flex-col items-center gap-1 h-full justify-end">
                <div className="w-full max-w-[20px] h-7 bg-white/[0.06] rounded-[1px] flex items-end overflow-hidden">
                  <div
                    className={`w-full ${slot.active ? 'bg-[#FF9B54]' : 'bg-white/30'}`}
                    style={{ height: slot.h }}
                  />
                </div>
                <span className="text-[8px] text-white/45">{slot.t}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'finance-tracker':
      return (
        <div className="w-full h-full bg-[#0e0f13] text-[#F3F1EC] p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <span className="font-mono-meta text-[10px] tracking-[0.12em] uppercase text-white/85">
              Student Budget
            </span>
            <span className="text-[10px] text-white/45">Dec 2025</span>
          </div>

          <div className="my-2.5">
            <div className="text-[9px] uppercase tracking-[0.14em] text-white/45">
              Remaining
            </div>
            <div className="font-display text-3xl font-medium tracking-tight mt-0.5">
              ₹3,900
            </div>
            <div className="h-1 w-full bg-white/[0.08] rounded-full overflow-hidden mt-2">
              <div className="h-full w-[67%] bg-gradient-to-r from-[#FF3B30] via-[#FF6A00] to-[#FF9B54]" />
            </div>
          </div>

          <div className="space-y-1.5 text-[10px]">
            {[
              { cat: 'Food & Cafes', amt: '₹3,420' },
              { cat: 'Books & Notes', amt: '₹1,950' },
              { cat: 'Transit Pass', amt: '₹1,680' },
            ].map((row) => (
              <div key={row.cat} className="flex items-center justify-between text-white/75">
                <span>{row.cat}</span>
                <span className="font-medium text-white/95">{row.amt}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 items-end h-7 pt-2 border-t border-white/[0.07]">
            {[42, 65, 38, 86, 58, 52, 74].map((v, i) => (
              <div key={i} className="h-full bg-white/[0.05] flex items-end">
                <div
                  className={`w-full ${i === 3 ? 'bg-[#FF3B30]' : 'bg-white/30'}`}
                  style={{ height: `${v}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      );
  }
};
