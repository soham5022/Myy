import React from 'react';
import { Hammer, BookOpen, Puzzle, Send } from 'lucide-react';

export const Mindset: React.FC = () => {
  const cards = [
    {
      num: '01',
      title: 'BUILD',
      subtitle: 'Turn ideas into working prototypes.',
      desc: 'I believe the fastest way to understand a framework or ML architecture is to build a functional prototype that solves a real problem.',
      icon: <Hammer className="w-6 h-6 text-cyan-400" />,
      gradient: 'from-cyan-500/10 to-transparent',
    },
    {
      num: '02',
      title: 'LEARN',
      subtitle: 'Learn technologies by building real systems.',
      desc: 'Instead of staying trapped in tutorial hell, I pick up new tools (spaCy, Neo4j, Supabase, PyTorch) directly within context of building applications.',
      icon: <BookOpen className="w-6 h-6 text-indigo-400" />,
      gradient: 'from-indigo-500/10 to-transparent',
    },
    {
      num: '03',
      title: 'SOLVE',
      subtitle: 'Break complex problems into practical systems.',
      desc: 'I analyze unstructured requirements (e.g. multi-source law enforcement evidence or complex financial calculations) and break them into clean modular code.',
      icon: <Puzzle className="w-6 h-6 text-purple-400" />,
      gradient: 'from-purple-500/10 to-transparent',
    },
    {
      num: '04',
      title: 'SHIP',
      subtitle: 'Focus on turning concepts into usable products.',
      desc: 'Software is meant to be executed and tested by users. I focus on clean interfaces, type safety, responsive design, and deployable builds.',
      icon: <Send className="w-6 h-6 text-emerald-400" />,
      gradient: 'from-emerald-500/10 to-transparent',
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-2">
          <span>04 /</span>
          <span className="uppercase tracking-widest">WHY ME</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-100 tracking-tight mb-4">
          "I don't just learn technology. <span className="text-gradient-cyan">I build with it."</span>
        </h2>

        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mb-12">
          My philosophy as a 3rd year AIML student looking for developer internships: practical code over theory.
        </p>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <div
              key={card.num}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 backdrop-blur-md space-y-4 flex flex-col justify-between glass-panel-hover"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    {card.icon}
                  </div>
                  <span className="text-xs font-mono text-slate-500 font-bold">{card.num} /</span>
                </div>

                <h3 className="text-xl font-heading font-bold text-slate-100">
                  {card.title}
                </h3>

                <p className="text-xs font-semibold text-cyan-300">
                  {card.subtitle}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Pillar {card.num}</span>
                <span className="text-slate-400 font-semibold">Active Mindset</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
