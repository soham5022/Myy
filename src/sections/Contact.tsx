import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Copy, Check, ArrowUpRight, MessageSquare, MapPin, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/Icons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) errs.name = 'Name is required.';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) errs.message = 'Message content cannot be empty.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:${PORTFOLIO_DATA.personal.socialLinks.email}?subject=${subject}&body=${body}`;
    }, 800);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.socialLinks.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 relative bg-slate-950/60 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag */}
        <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-2">
          <span>07 /</span>
          <span className="uppercase tracking-widest">GET IN TOUCH</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column — Visually Impressive Minimal Final Contact Card */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-slate-100 tracking-tight">
                Let's build <span className="text-gradient-cyan">something useful.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-400 mt-4 leading-relaxed max-w-lg">
                I'm actively seeking Software Development, AI/ML, and Full-Stack Internship opportunities for 2026. Reach out directly via email or social links below.
              </p>
            </div>

            {/* Minimalist Verified Contact Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800/90 shadow-xl space-y-6 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Card Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-heading font-bold text-lg">
                    SM
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-slate-100 text-lg">
                      Soham Magar
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 flex items-center space-x-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>3rd Year AIML Student</span>
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold">
                  LTCOE MUMBAI
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-2.5 text-xs font-mono text-slate-400">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Mumbai, Maharashtra, India</span>
              </div>

              {/* Email Row with Copy Action */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-slate-500 block uppercase">PRIMARY EMAIL</span>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs sm:text-sm text-cyan-300">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.socialLinks.email}`}
                    className="flex items-center space-x-2 truncate hover:text-cyan-200 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">{PORTFOLIO_DATA.personal.socialLinks.email}</span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors shrink-0 ml-2"
                    title="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Verified Handles */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {/* GitHub Handle */}
                <a
                  href={PORTFOLIO_DATA.personal.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <GithubIcon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" />
                    <div className="truncate">
                      <span className="text-[10px] font-mono text-slate-500 block">GITHUB</span>
                      <span className="text-xs font-mono font-semibold text-slate-200 group-hover:text-cyan-300 truncate block">
                        soham5022
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
                </a>

                {/* LinkedIn Handle */}
                <a
                  href={PORTFOLIO_DATA.personal.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <LinkedinIcon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" />
                    <div className="truncate">
                      <span className="text-[10px] font-mono text-slate-500 block">LINKEDIN</span>
                      <span className="text-xs font-mono font-semibold text-slate-200 group-hover:text-cyan-300 truncate block">
                        sohammagar2308
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
                </a>
              </div>

            </div>
          </div>

          {/* Right Column — Direct Contact Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-heading font-bold text-slate-100 text-lg">
                    Send a Direct Message
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">Direct Outreach</span>
              </div>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-center space-y-3 animate-fadeIn">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="font-heading font-bold text-slate-100 text-lg">
                    Message Form Prepared!
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Your message has been formatted and opened in your email client. You can also email directly at <strong className="text-cyan-300">{PORTFOLIO_DATA.personal.socialLinks.email}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 block">Your Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Recruiter / Engineering Manager"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                        errors.name ? 'border-red-500/80' : 'border-slate-800 focus:border-cyan-500'
                      } text-slate-100 text-sm focus:outline-none transition-colors font-sans`}
                    />
                    {errors.name && <p className="text-xs text-red-400 font-mono">{errors.name}</p>}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 block">Your Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. recruiter@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                        errors.email ? 'border-red-500/80' : 'border-slate-800 focus:border-cyan-500'
                      } text-slate-100 text-sm focus:outline-none transition-colors font-sans`}
                    />
                    {errors.email && <p className="text-xs text-red-400 font-mono">{errors.email}</p>}
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-300 block">Message *</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about your internship role, project collaboration, or technical opportunity..."
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                        errors.message ? 'border-red-500/80' : 'border-slate-800 focus:border-cyan-500'
                      } text-slate-100 text-sm focus:outline-none transition-colors font-sans resize-none`}
                    />
                    {errors.message && <p className="text-xs text-red-400 font-mono">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="font-mono text-xs animate-pulse">Preparing Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
