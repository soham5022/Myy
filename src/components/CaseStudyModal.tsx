import React, { useEffect } from 'react';
import { X, Layers, AlertTriangle, Lightbulb, Cpu, CheckCircle2, Code2, ExternalLink, Sparkles } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { GithubIcon } from './Icons';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-5 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {project.category}
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {project.statusLabel}
              </span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-slate-100 mt-1">
              {project.name}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-8 overflow-y-auto custom-scrollbar text-slate-300 text-sm leading-relaxed">

          {/* Short Intro */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <p className="text-base text-slate-200 font-medium">
              "{project.shortDescription}"
            </p>
          </div>

          {/* 01 — Problem */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400">01 /</span>
              <h3 className="text-lg font-heading font-semibold text-slate-100 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>The Problem</span>
              </h3>
            </div>
            <p className="pl-6 border-l-2 border-amber-500/30 text-slate-300">
              {caseStudy.problemDetailed}
            </p>
          </div>

          {/* 02 — Idea & Concept */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400">02 /</span>
              <h3 className="text-lg font-heading font-semibold text-slate-100 flex items-center space-x-2">
                <Lightbulb className="w-4 h-4 text-cyan-400" />
                <span>The Idea & Solution</span>
              </h3>
            </div>
            <p className="pl-6 border-l-2 border-cyan-500/30 text-slate-300">
              {caseStudy.ideaDetailed}
            </p>
          </div>

          {/* 03 — Architecture & Tech Stack */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400">03 /</span>
              <h3 className="text-lg font-heading font-semibold text-slate-100 flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-indigo-400" />
                <span>System Architecture & Technologies</span>
              </h3>
            </div>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
              <p className="text-xs font-mono text-slate-400">
                <strong className="text-indigo-300">Flow:</strong> {caseStudy.architectureDetailed}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {caseStudy.technologyDetailed.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-slate-200 border border-slate-700/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 04 — What I Built */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400">04 /</span>
              <h3 className="text-lg font-heading font-semibold text-slate-100 flex items-center space-x-2">
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>What I Built</span>
              </h3>
            </div>
            <ul className="space-y-2 pl-2">
              {caseStudy.whatIBuilt.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 05 — Technical Challenges */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400">05 /</span>
              <h3 className="text-lg font-heading font-semibold text-slate-100 flex items-center space-x-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Key Challenges</span>
              </h3>
            </div>
            <div className="space-y-2 pl-2">
              {caseStudy.challenges.map((challenge, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs text-slate-300">
                  <strong className="text-purple-300 font-mono">Challenge {idx + 1}:</strong> {challenge}
                </div>
              ))}
            </div>
          </div>

          {/* 06 — Key Learnings */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-400">06 /</span>
              <h3 className="text-lg font-heading font-semibold text-slate-100 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>What I Learned</span>
              </h3>
            </div>
            <ul className="space-y-2 pl-2">
              {caseStudy.learnings.map((learning, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-slate-300">
                  <span className="text-cyan-400 font-bold shrink-0">•</span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 07 — Current Status */}
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400">07 / CURRENT STATUS</span>
            <p className="text-xs text-cyan-200">
              {caseStudy.currentStatusDetailed}
            </p>
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-5 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center space-x-1.5 transition-colors border border-slate-700"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            ) : (
              <span className="text-xs font-mono text-slate-500">Repository link available upon request</span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs font-mono flex items-center space-x-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
