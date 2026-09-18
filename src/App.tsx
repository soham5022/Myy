import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Mindset } from './sections/Mindset';
import { Journey } from './sections/Journey';
import { CurrentlyBuilding } from './sections/CurrentlyBuilding';
import { RecruiterCTA } from './sections/RecruiterCTA';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import type { Project } from './data/portfolio';

export function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedCaseStudyProject, setSelectedCaseStudyProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-[#080b11] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Sticky Navbar */}
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Recruiter-Optimized Main Content Flow:
          1. Hero (Immediate Who I am, What I do, Open for Internships)
          2. Projects (Featured Production Projects & Case Studies)
          3. Technical Skills (Stack chips, Languages, AI/ML)
          4. About (3rd Year Builder Mindset & Philosophy)
          5. Journey (Chronology & LTCOE Education)
          6. Currently Building & Recruiter CTA (Outreach prompt)
          7. Contact (Verified Contact Card & Form)
      */}
      <main className="flex-grow">
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />
        <Projects onSelectProjectCaseStudy={(project) => setSelectedCaseStudyProject(project)} />
        <Skills />
        <About />
        <Mindset />
        <Journey />
        <CurrentlyBuilding />
        <RecruiterCTA />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      <CaseStudyModal
        project={selectedCaseStudyProject}
        onClose={() => setSelectedCaseStudyProject(null)}
      />
    </div>
  );
}

export default App;
