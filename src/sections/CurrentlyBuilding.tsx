import React from 'react';
import { Activity, Flame } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const CurrentlyBuilding: React.FC = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          
          {/* Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-slate-800/80 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-mono font-semibold">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>LIVE STATUS DASHBOARD</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-100">
                Currently <span className="text-gradient-cyan">Building</span>
              </h2>
            </div>

            <span className="text-xs font-mono text-slate-400 bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 flex items-center space-x-2">
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              <span className="text-slate-200 font-semibold">"Always experimenting. Always building."</span>
            </span>
          </div>

          {/* 4 Active Focus Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PORTFOLIO_DATA.currentlyBuilding.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800/80 hover:border-cyan-500/40 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                  <span className="font-bold">FOCUS 0{idx + 1}</span>
                  <Activity className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-12 transition-transform" />
                </div>
                <h3 className="font-heading font-bold text-slate-100 text-base group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
