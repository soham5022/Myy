import React from 'react';
import { Code2, Layout, Database, Brain, Wrench, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const Skills: React.FC = () => {
  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'LANGUAGES':
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'FRONTEND':
        return <Layout className="w-5 h-5 text-indigo-400" />;
      case 'BACKEND / DATABASE':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'AI / ML':
        return <Brain className="w-5 h-5 text-purple-400" />;
      case 'TOOLS & WORKFLOW':
      case 'TOOLS':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-2">
          <span>02 /</span>
          <span className="uppercase tracking-widest">TECHNICAL STACK</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-100 tracking-tight mb-4">
          Skills & <span className="text-gradient-cyan">Technologies</span>
        </h2>

        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mb-12">
          A structured breakdown of programming languages, frameworks, AI/ML tools, and databases I actively use to build software products.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.skills.map((category, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 backdrop-blur-md space-y-4 glass-panel-hover transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Category Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                      {getCategoryIcon(category.title)}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-slate-100 text-base">
                        {category.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 font-mono">
                        {category.skills.length} Stack Items
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="group flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800/90 hover:border-cyan-500/40 hover:bg-slate-900 transition-all"
                    >
                      <span className="text-xs font-medium text-slate-200 group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </span>
                      {skill.badge && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-400 group-hover:text-cyan-400 group-hover:bg-cyan-950/40 transition-colors">
                          {skill.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tag */}
              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Category 0{idx + 1}</span>
                <span className="text-slate-400">Practical Proficiency</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
