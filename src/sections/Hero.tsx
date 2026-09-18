import React from 'react';
import { ChevronDown, ArrowRight, FileText, Terminal, Cpu, Database, Activity, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { HeroCanvas } from '../components/HeroCanvas';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Interactive Background Canvas */}
      <HeroCanvas />

      {/* Radial Glow Overlay */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column — Typographic Headline & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-wide shadow-sm shadow-cyan-500/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-cyan-400 -ml-4" />
            <span className="font-semibold uppercase tracking-wider">{PORTFOLIO_DATA.personal.statusBadge}</span>
          </div>

          {/* Name Typography */}
          <div className="space-y-1">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-slate-100">
              SOHAM <span className="text-gradient-cyan">MAGAR</span>
            </h1>
            <p className="text-xs sm:text-sm font-mono text-cyan-400/90 tracking-widest uppercase">
              {PORTFOLIO_DATA.personal.role}
            </p>
          </div>

          {/* Core Headline */}
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-medium text-slate-200 leading-snug">
            Building <span className="text-cyan-300 font-semibold underline decoration-cyan-500/40 decoration-2 underline-offset-4">intelligent AI software</span> that turns ideas into reality.
          </h2>

          {/* Subheadline */}
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl font-sans">
            {PORTFOLIO_DATA.personal.subheadline}
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {/* Primary CTA */}
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-sm flex items-center space-x-2 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:-translate-y-0.5 group"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-heading font-semibold text-sm flex items-center space-x-2 transition-all border border-slate-700/80 hover:border-slate-600 hover:-translate-y-0.5"
            >
              <span>Let's Connect</span>
            </a>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="px-4 py-3.5 rounded-xl bg-slate-950/60 hover:bg-slate-900 text-cyan-400 hover:text-cyan-300 text-xs font-mono flex items-center space-x-2 transition-all border border-cyan-500/20 hover:border-cyan-500/40"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Quick Metrics / Position Badge */}
          <div className="pt-4 flex items-center space-x-6 text-xs font-mono text-slate-400 border-t border-slate-800/80">
            <div>
              <span className="text-slate-500 block">EDUCATION</span>
              <span className="text-slate-200 font-medium">B.Tech AIML (3rd Year)</span>
            </div>
            <div className="h-6 w-px bg-slate-800" />
            <div>
              <span className="text-slate-500 block">LOCATION</span>
              <span className="text-slate-200 font-medium">Mumbai, MH, India</span>
            </div>
          </div>
        </div>

        {/* Right Column — Floating Developer / AI System Interface Visual */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-full max-w-md bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-2xl backdrop-blur-xl animate-float space-y-4">
            
            {/* System Visual Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs font-mono text-slate-400 pl-2">system_node.v3</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                <Activity className="w-3 h-3 animate-spin" />
                <span>ONLINE</span>
              </div>
            </div>

            {/* Architecture Node Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                  <span className="flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI / ML</span>
                  </span>
                  <span className="text-[10px] text-slate-500">CORE</span>
                </div>
                <p className="text-[11px] text-slate-400">LLMs • NLP • Vision • Graphs</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-indigo-400">
                  <span className="flex items-center space-x-1">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>FULL STACK</span>
                  </span>
                  <span className="text-[10px] text-slate-500">UI/API</span>
                </div>
                <p className="text-[11px] text-slate-400">React • TS • Node • Supabase</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
                  <span className="flex items-center space-x-1">
                    <Database className="w-3.5 h-3.5" />
                    <span>SAAS</span>
                  </span>
                  <span className="text-[10px] text-slate-500">PROD</span>
                </div>
                <p className="text-[11px] text-slate-400">Credlook • B2B Workflow</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-purple-400">
                  <span className="flex items-center space-x-1">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>ROBOTICS</span>
                  </span>
                  <span className="text-[10px] text-slate-500">CV</span>
                </div>
                <p className="text-[11px] text-slate-400">Autonomous UGV • SLAM</p>
              </div>
            </div>

            {/* Live Terminal Log Preview */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1">
              <div className="text-slate-500 flex items-center justify-between">
                <span>TERMINAL EXECUTION</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
              <div className="text-cyan-300">
                $ python -m system.build --target="internships_3rd_year"
              </div>
              <div className="text-slate-400 text-[10px]">
                [OK] Ingesting NLP pipelines...
                <br />
                [OK] Deploying React + TS dashboard...
                <br />
                <span className="text-emerald-400 font-semibold">[READY] Open for Software & AI/ML Internships.</span>
              </div>
            </div>

            {/* System Status Footer */}
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
              <span className="text-slate-400">3rd Year B.Tech AIML</span>
              <span className="text-slate-500">LTCOE Mumbai</span>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 text-slate-500 hover:text-cyan-400 transition-colors">
        <a href="#projects" aria-label="Scroll to Projects Section" className="flex flex-col items-center">
          <span className="text-[10px] font-mono tracking-widest uppercase">Explore Work</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
