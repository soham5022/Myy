import React from 'react';
import { Calendar, GraduationCap, MapPin, CheckCircle, Clock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const Journey: React.FC = () => {
  return (
    <section id="journey" className="py-20 relative bg-slate-950/40 border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-2">
          <span>05 /</span>
          <span className="uppercase tracking-widest">TIMELINE & EDUCATION</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-100 tracking-tight mb-12">
          My Engineering <span className="text-gradient-cyan">Journey</span>
        </h2>

        {/* Main Grid: Left Timeline, Right Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column — Interactive Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 uppercase tracking-wider mb-6">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>DEVELOPMENT CHRONOLOGY</span>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-800 space-y-10">
              {PORTFOLIO_DATA.timeline.map((entry, idx) => (
                <div key={idx} className="relative group">
                  {/* Bullet Node */}
                  <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 ${
                    entry.current
                      ? 'bg-cyan-400 border-slate-950 shadow-[0_0_12px_rgba(6,182,212,0.8)] animate-pulse'
                      : 'bg-slate-900 border-cyan-500/50 group-hover:border-cyan-400'
                  }`} />

                  <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-all backdrop-blur-md space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
                        {entry.period}
                      </span>
                      {entry.current && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                          CURRENT STATUS
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-heading font-bold text-slate-100">
                      {entry.title}
                    </h3>

                    <p className="text-xs text-slate-400 font-mono">
                      {entry.organization}
                    </p>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {entry.description}
                    </p>

                    <ul className="space-y-1.5 pt-2 border-t border-slate-800/60">
                      {entry.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start space-x-2 text-xs text-slate-400">
                          <CheckCircle className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column — Education Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 uppercase tracking-wider mb-6">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>ACADEMIC FOUNDATION</span>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-950 text-indigo-300 border border-indigo-500/20 font-semibold">
                  BACHELOR OF TECHNOLOGY
                </span>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-slate-100">
                  {PORTFOLIO_DATA.personal.education.degree}
                </h3>
                <p className="text-sm font-medium text-indigo-300 mt-1">
                  {PORTFOLIO_DATA.personal.education.institution}
                </p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-800 text-xs font-mono text-slate-300">
                <div className="flex items-center space-x-2.5">
                  <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{PORTFOLIO_DATA.personal.education.year}</span>
                </div>

                <div className="flex items-center space-x-2.5">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{PORTFOLIO_DATA.personal.education.location}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-2">
                <strong className="text-slate-200 font-mono block">Academic Focus:</strong>
                <p>
                  Artificial Intelligence, Machine Learning Algorithms, Data Structures, Database Systems, Computer Networks, and Object-Oriented Software Engineering.
                </p>
              </div>

              <div className="pt-2 text-center">
                <span className="text-[11px] font-mono text-cyan-400">
                  Seeking Internships & Student Developer Roles
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
