import React, { useState } from 'react';
import { ExternalLink, Layers, Sparkles, FileCode } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { PORTFOLIO_DATA, projectIndex } from '../data/portfolio';
import { GithubIcon } from '../components/Icons';

interface ProjectsProps {
  onSelectProjectCaseStudy: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProjectCaseStudy }) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const matches = (p: Pick<Project, 'name' | 'shortDescription' | 'technologies'>) =>
    [p.name, p.shortDescription, ...p.technologies].join(' ').toLowerCase().includes(term);
  const archive = activeFilter === 'ALL' || activeFilter === 'EXPERIMENTS'
    ? projectIndex.filter((entry) => entry.name.toLowerCase().includes(term))
    : [];

  const filterCategories = [
    'ALL',
    'AI / ML',
    'FULL STACK',
    'SAAS',
    'WEB',
    'ROBOTICS',
    'EXPERIMENTS',
  ];

  const allFeatured = PORTFOLIO_DATA.featuredProjects;
  const allOther = PORTFOLIO_DATA.otherProjects;

  const filteredFeatured = allFeatured.filter((p) => {
    if (!matches(p)) return false;
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'EXPERIMENTS') return false;
    return p.category === activeFilter;
  });

  const filteredOther = allOther.filter((p) => {
    if (!matches(p)) return false;
    if (activeFilter === 'ALL' || activeFilter === 'EXPERIMENTS') return true;
    return p.category === activeFilter;
  });

  const moreCount = filteredOther.length + archive.length;
  const visibleCards = expanded ? filteredOther : filteredOther.slice(0, 3);
  const visibleNames = expanded ? archive : archive.slice(0, Math.max(0, 3 - visibleCards.length));

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'BUILT':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'PROTOTYPE':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'ACTIVE':
        return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30';
      case 'CONCEPT':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <section id="projects" className="py-20 relative bg-slate-950/30 border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-2">
          <span className="uppercase tracking-widest">PORTFOLIO WORK</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-100 tracking-tight">
              Things I've <span className="text-gradient-cyan">Built</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mt-2">
              From AI systems to SaaS platforms, I like taking ideas from concept to working software.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 backdrop-blur-md">
            {filterCategories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  aria-pressed={isActive}
                  onClick={() => { setActiveFilter(cat); setExpanded(false); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <label className="mb-6 block max-w-lg text-sm text-slate-300">
          Search projects
          <input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setExpanded(false); }}
            placeholder="Project name, technology or keyword"
            className="mt-2 block w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-cyan-400" />
        </label>
        <p aria-live="polite" className="mb-5 text-sm text-slate-400">
          {filteredFeatured.length + filteredOther.length + archive.length} matching entries
        </p>
        {!(filteredFeatured.length || filteredOther.length || archive.length) && (
          <button className="text-cyan-300 underline" onClick={() => { setActiveFilter('ALL'); setQuery(''); setExpanded(false); }}>Clear search and filters</button>
        )}
        {filteredFeatured.length > 0 && (
          <div className="space-y-8 mb-16">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>FEATURED PRODUCTION & PROTOTYPE PROJECTS</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredFeatured.map((project, idx) => (
                <div
                  key={project.id}
                  className="group relative p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800/90 hover:border-cyan-500/40 backdrop-blur-md transition-all duration-300 flex flex-col justify-between glass-panel-hover"
                >
                  <div className="space-y-4">
                    {/* Header Badges */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-950 text-cyan-400 border border-cyan-500/20">
                        {project.category}
                      </span>
                      <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${getStatusBadgeClass(project.status)}`}>
                        {project.statusLabel}
                      </span>
                    </div>

                    {/* Project Title & Short Description */}
                    <div>
                      <h3 className="text-2xl font-heading font-bold text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                        <span>{project.name}</span>
                        <span className="text-xs font-mono text-slate-500 font-normal">0{idx + 1} /</span>
                      </h3>
                      <p className="text-sm text-slate-300 font-medium mt-2 leading-relaxed">
                        "{project.shortDescription}"
                      </p>
                    </div>

                    {/* Problem & Solution callouts */}
                    <div className="space-y-2 pt-2 border-t border-slate-800/80 text-xs">
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 text-slate-300">
                        <strong className="text-amber-400 font-mono block mb-1">PROBLEM:</strong>
                        {project.problem}
                      </div>

                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 text-slate-300">
                        <strong className="text-cyan-400 font-mono block mb-1">SOLUTION:</strong>
                        {project.solution}
                      </div>
                    </div>

                    {/* Tech Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-3">
                    {project.caseStudy && <button
                      onClick={() => onSelectProjectCaseStudy(project)}
                      className="px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500/60 text-xs font-mono font-semibold flex items-center space-x-2 transition-all"
                    >
                      <Layers className="w-3.5 h-3.5 text-cyan-400" />
                      <span>View Case Study</span>
                    </button>}

                    <div className="flex items-center space-x-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-slate-400 hover:text-slate-100 bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors"
                          aria-label={`${project.name} GitHub Repository`}
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-cyan-400 hover:text-cyan-300 bg-cyan-950/30 border border-cyan-500/30 transition-colors"
                          aria-label={`${project.name} Live Demo`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Secondary Grid — Experiments & Other Builds */}
        {moreCount > 0 && <div className="space-y-6">
          <div className="flex items-center justify-between border-t border-slate-800 pt-8">
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 uppercase tracking-wider">
              <FileCode className="w-3.5 h-3.5 text-amber-400" />
              <span>MORE PROJECTS ({moreCount})</span>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleCards.map((exp) => (
              <div
                key={exp.id}
                className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/80 transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-400 font-semibold">{exp.category}</span>
                    <span className={`px-2 py-0.5 rounded border text-[10px] ${getStatusBadgeClass(exp.status)}`}>
                      {exp.statusLabel}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-slate-100 text-base">
                    {exp.name}
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {exp.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/50 flex flex-wrap gap-1">
                  {exp.technologies.map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
                {exp.caseStudy && exp.problem && exp.solution && (
                  <button className="text-left text-xs font-semibold text-cyan-300" onClick={() => onSelectProjectCaseStudy({ ...exp, problem: exp.problem!, solution: exp.solution! })}>View Case Study</button>
                )}
                {(exp.githubUrl || exp.liveUrl) && <div className="flex gap-4 text-xs font-semibold text-cyan-300">
                  {exp.liveUrl && <a href={exp.liveUrl} target="_blank" rel="noreferrer" aria-label={exp.name + ' demo'}>Open demo ↗</a>}
                  {exp.githubUrl && <a href={exp.githubUrl} target="_blank" rel="noreferrer" aria-label={exp.name + ' repository'}>GitHub ↗</a>}
                </div>}
              </div>
            ))}
          </div>
          {visibleNames.length > 0 && (
            <ul className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2 lg:grid-cols-3">
              {visibleNames.map(({ name, url }) => <li key={name}>{url
                ? <a className="text-cyan-300 hover:underline" href={url} target="_blank" rel="noreferrer">{name} ↗</a>
                : name}</li>)}
            </ul>
          )}
          {moreCount > 3 && (
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
              className="rounded-xl border border-cyan-500/40 px-5 py-2.5 text-sm font-semibold text-cyan-300 hover:bg-cyan-500/10">
              {expanded ? 'Show less' : `Show more (${moreCount - 3})`}
            </button>
          )}
        </div>}
      </div>
    </section>
  );
};

