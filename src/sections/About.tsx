import React, { useState } from 'react';
import { Target, Zap, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const About: React.FC = () => {
  const [activeMindsetIndex, setActiveMindsetIndex] = useState(0);

  return (
    <section id="about" className="py-20 relative bg-slate-950/40 border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag */}
        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-2">
          <span>03 /</span>
          <span className="uppercase tracking-widest">ABOUT ME</span>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-100 tracking-tight mb-4">
          More than a student. <span className="text-gradient-cyan">A builder.</span>
        </h2>

        {/* Highlight Tagline */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-mono font-semibold mb-10">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>"I DON'T JUST STUDY AI/ML. I BUILD THINGS WITH IT."</span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column — Bio & Philosophy */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 backdrop-blur-md">
              <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed">
                "{PORTFOLIO_DATA.personal.bio}"
              </p>

              <p className="text-sm text-slate-400">
                While studying <strong className="text-slate-200">Artificial Intelligence & Machine Learning at Lokmanya Tilak College of Engineering</strong>, my core drive is writing software that actually executes and solves real problems. I believe true engineering competence comes from building systems, analyzing edge cases, and shipping usable products.
              </p>

              <p className="text-sm text-slate-400">
                From full-stack SaaS platforms like <span className="text-cyan-300 font-semibold">Credlook</span> to multi-source graph intelligence tools like <span className="text-cyan-300 font-semibold">TraceNet</span> and terminal AI assistants like <span className="text-cyan-300 font-semibold">PersonalAI</span>, I build tools that bridge abstract ML algorithms with clean, responsive user interfaces.
              </p>
            </div>

            {/* Core Technical Focus Areas */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center space-x-2">
                <Target className="w-3.5 h-3.5 text-cyan-400" />
                <span>CORE TECHNICAL FOCUS AREAS</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PORTFOLIO_DATA.personal.interests.map((interest, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-900 transition-all flex items-center space-x-2 group"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-150 transition-transform" />
                    <span className="text-xs font-medium text-slate-300 group-hover:text-slate-100 transition-colors">
                      {interest}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Interactive "Developer Mindset" Panel */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h3 className="font-heading font-bold text-slate-100 text-lg flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <span>Developer Mindset</span>
                  </h3>
                  <p className="text-xs font-mono text-slate-400">How I turn ideas into software</p>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                  INTERACTIVE
                </span>
              </div>

              {/* Mindset Tabs */}
              <div className="grid grid-cols-3 gap-2">
                {PORTFOLIO_DATA.personal.developerMindset.map((item, idx) => {
                  const isActive = activeMindsetIndex === idx;
                  return (
                    <button
                      key={item.step}
                      onClick={() => setActiveMindsetIndex(idx)}
                      className={`py-2 px-3 rounded-xl text-xs font-mono font-bold transition-all border ${
                        isActive
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20 scale-105'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800/80'
                      }`}
                    >
                      {item.step}
                    </button>
                  );
                })}
              </div>

              {/* Active Step Content */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2 min-h-[100px] flex flex-col justify-center">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-400 font-bold">
                    STEP 0{activeMindsetIndex + 1} — {PORTFOLIO_DATA.personal.developerMindset[activeMindsetIndex].step}
                  </span>
                  <span className="text-slate-500">EXECUTION PROTOCOL</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {PORTFOLIO_DATA.personal.developerMindset[activeMindsetIndex].desc}
                </p>
              </div>

              {/* Quick Summary Pill */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 font-mono">
                <span>Academic Status: 3rd Year AIML</span>
                <span className="text-cyan-400 font-semibold">Zero Fluff • Real Code</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
