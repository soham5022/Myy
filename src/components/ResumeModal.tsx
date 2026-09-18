import React from 'react';
import { FileText, Download, X, AlertCircle, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Attempt download
    const link = document.createElement('a');
    link.href = PORTFOLIO_DATA.personal.socialLinks.resume;
    link.download = 'Soham_Magar_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow accent */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-slate-100">Resume / CV</h3>
              <p className="text-xs text-slate-400 font-mono">Soham Magar • AIML & Full Stack</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-4">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-sm text-slate-300">
            <div className="flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <p>
                Resume PDF is configured for <code className="text-cyan-300 font-mono text-xs">/resume.pdf</code>.
              </p>
            </div>
            <p className="text-xs text-slate-400 pl-6">
              If the file has not been added to the build directory yet, you can also request a copy directly via email.
            </p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleDownload}
              className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold font-heading flex items-center justify-center space-x-2 transition-all shadow-lg shadow-cyan-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </button>

            <a
              href={`mailto:${PORTFOLIO_DATA.personal.socialLinks.email}?subject=Resume%20Request%20-%20Soham%20Magar`}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm flex items-center justify-center space-x-2 transition-colors border border-slate-700"
            >
              <Mail className="w-4 h-4 text-slate-400" />
              <span>Request Latest Resume via Email</span>
            </a>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800/80 text-center">
          <p className="text-xs text-slate-500">
            Last updated for Internship & Entry-Level Applications 2026
          </p>
        </div>
      </div>
    </div>
  );
};
