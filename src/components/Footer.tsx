import React from 'react';
import { Mail, Code } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-800/80 text-slate-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="space-y-1">
            <h3 className="font-heading font-extrabold text-slate-100 text-lg tracking-tight">
              SOHAM MAGAR
            </h3>
            <p className="text-xs font-mono text-cyan-400">
              {PORTFOLIO_DATA.personal.role}
            </p>
          </div>

          {/* Nav & Social Links */}
          <div className="flex items-center space-x-6 text-xs font-mono text-slate-400">
            <a
              href={PORTFOLIO_DATA.personal.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center space-x-1.5"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PORTFOLIO_DATA.personal.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center space-x-1.5"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PORTFOLIO_DATA.personal.socialLinks.email}`}
              className="hover:text-cyan-300 transition-colors flex items-center space-x-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Bottom copyright & tagline */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {currentYear} Soham Magar. All rights reserved.
          </div>

          <div className="flex items-center space-x-1 text-slate-400">
            <span>Built with curiosity & code.</span>
            <Code className="w-3.5 h-3.5 text-cyan-400 ml-1" />
          </div>
        </div>

      </div>
    </footer>
  );
};
