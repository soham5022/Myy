import React from 'react';
import { Mail, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const RecruiterCTA: React.FC = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800/90 shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Subtle Ambient Radial Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono font-semibold">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>"I DON'T JUST STUDY AI/ML. I BUILD THINGS WITH IT."</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-100 tracking-tight leading-tight">
              Looking for an opportunity to <span className="text-gradient-cyan">build, learn, and contribute.</span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              I'm currently open to internship opportunities where I can work on meaningful software, AI/ML systems, and real-world products.
            </p>

            {/* Key Value Checklist */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-2 text-xs font-mono text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>3rd Year B.Tech AIML Student</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Full-Stack & SaaS Experience</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Open for Remote & Hybrid Roles</span>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-4 flex justify-center">
              <a
                href={`mailto:${PORTFOLIO_DATA.personal.socialLinks.email}?subject=Internship%20Opportunity%20-%20Soham%20Magar`}
                className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-sm sm:text-base flex items-center space-x-2.5 transition-all shadow-xl shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:-translate-y-0.5 group"
              >
                <Mail className="w-5 h-5" />
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <p className="text-xs font-mono text-slate-500">
              Direct Mail: <span className="text-cyan-400">{PORTFOLIO_DATA.personal.socialLinks.email}</span>
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};
