import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCode, FolderOpen, Terminal, CheckCircle2, AlertCircle, Play, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projects } from '../data/portfolio';
import SectionTitle from './SectionTitle';

const Projects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('readme'); // 'readme' | 'architecture' | 'impact'

  const activeProject = projects[selectedProjectIndex];

  // Map project names to realistic developer filenames
  const getFilename = (title) => {
    switch (title.toLowerCase()) {
      case 'daileecode': return 'dailee_code.py';
      case 'real_doc': return 'real_doc.js';
      case 'queazylearn': return 'queazy_learn.jsx';
      case 'zerotouch reimbursement system': return 'zero_touch.rs';
      case 'gopuram': return 'gopuram.go';
      default: return `${title.toLowerCase().replace(/\s+/g, '_')}.py`;
    }
  };

  return (
    <section id="projects" className="relative scroll-mt-24">
      <SectionTitle title="Projects" subtitle="Selected workspace builds and system designs." />

      {/* Editor Window Container */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="w-full bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex flex-col min-h-[580px] mt-12 relative"
      >
        {/* Editor Title Bar */}
        <div className="bg-[var(--color-bg-primary)] px-6 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] select-none">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            <span className="code-text text-xs text-[var(--color-text-muted)] ml-4">
              developer@bsamarnadh:~/workspace/projects
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 code-text text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-card)] px-3 py-1 rounded-md border border-[rgba(255,255,255,0.03)]">
            <Terminal size={12} className="text-[var(--color-primary)]" />
            <span>UTF-8</span>
          </div>
        </div>

        {/* Main Work Area */}
        <div className="flex flex-col md:flex-row flex-grow">
          
          {/* File Explorer Sidebar */}
          <div className="w-full md:w-64 bg-[var(--color-bg-primary)]/50 border-r border-[rgba(255,255,255,0.05)] flex flex-col select-none">
            <div className="px-5 py-3 border-b border-[rgba(255,255,255,0.03)] flex items-center gap-2 text-xs text-[var(--color-text-muted)] uppercase tracking-wider font-bold code-text">
              <FolderOpen size={14} className="text-[var(--color-secondary)]" />
              <span>Workspace</span>
            </div>
            
            <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible p-2 gap-1 scrollbar-none">
              {projects.map((project, index) => {
                const isActive = index === selectedProjectIndex;
                return (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedProjectIndex(index);
                      setActiveTab('readme');
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left code-text text-sm transition-all flex-shrink-0 cursor-none w-full ${
                      isActive 
                        ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-l-2 border-[var(--color-primary)] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]' 
                        : 'text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.03)]'
                    }`}
                  >
                    <FileCode size={16} className={isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'} />
                    <span>{getFilename(project.title)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active File Editor Panel */}
          <div className="flex-grow flex flex-col bg-[rgba(10,10,15,0.3)]">
            
            {/* Editor File Tabs */}
            <div className="flex bg-[var(--color-bg-primary)]/30 border-b border-[rgba(255,255,255,0.05)] select-none overflow-x-auto">
              {[
                { id: 'readme', name: 'README.md', icon: <FileCode size={14} /> },
                { id: 'architecture', name: 'architecture.json', icon: <Terminal size={14} /> },
                { id: 'impact', name: 'impact.log', icon: <CheckCircle2 size={14} /> }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-3.5 code-text text-xs border-r border-[rgba(255,255,255,0.05)] transition-all cursor-none whitespace-nowrap relative ${
                      isActive 
                        ? 'bg-[var(--color-bg-card)] text-[var(--color-text-primary)] font-semibold border-b-2 border-b-[var(--color-accent)]' 
                        : 'text-[var(--color-text-muted)] hover:bg-[rgba(255,255,255,0.02)]'
                    }`}
                  >
                    <span className={isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}>
                      {tab.icon}
                    </span>
                    {tab.name}
                  </button>
                );
              })}
            </div>

            {/* Editor Output Content Area */}
            <div className="p-6 md:p-8 flex-grow flex flex-col min-h-[350px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedProjectIndex}-${activeTab}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex-grow"
                >
                  {activeTab === 'readme' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                          <span className="text-[var(--color-primary)] font-mono">#</span>
                          {activeProject.title}
                        </h3>
                        <p className="code-text text-xs text-[var(--color-text-muted)] mt-1.5">
                          Status: <span className="text-[var(--color-success)] font-semibold uppercase animate-pulse">● Active</span>
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-text-muted)] code-text">
                            // Overview
                          </h4>
                          <p className="body-text text-sm mt-1 leading-relaxed">
                            {activeProject.overview}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-text-muted)] code-text">
                            // Challenge & Problem Statement
                          </h4>
                          <p className="body-text text-sm mt-1 leading-relaxed">
                            {activeProject.problem}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'architecture' && (
                    <div className="space-y-6 h-full flex flex-col">
                      <div>
                        <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                          <span className="text-[var(--color-secondary)] font-mono">{'{ }'}</span>
                          System Design & Architecture
                        </h3>
                        <p className="code-text text-xs text-[var(--color-text-muted)] mt-1.5">
                          Schema mapping representation of data flow and orchestration.
                        </p>
                      </div>
                      
                      <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.05)] rounded-lg p-5 flex-grow font-mono text-sm overflow-x-auto text-[var(--color-text-secondary)] leading-relaxed select-text shadow-inner">
                        <span className="text-[var(--color-text-muted)]">// System Orchestration & Pipelines</span>
                        <p className="mt-2 text-[var(--color-text-primary)] font-semibold">
                          &gt; Data Flow Design:
                        </p>
                        <p className="mt-1 pl-4">
                          {activeProject.architecture}
                        </p>
                        
                        <p className="mt-4 text-[var(--color-text-primary)] font-semibold">
                          &gt; Core Pipeline Modules:
                        </p>
                        <p className="mt-1 pl-4">
                          {activeProject.technologies}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'impact' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                          <span className="text-[var(--color-accent)] font-mono">$</span>
                          System Outcomes & Metrics
                        </h3>
                        <p className="code-text text-xs text-[var(--color-text-muted)] mt-1.5">
                          Output metrics, efficiency gains, and performance log data.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-[var(--color-accent)]/5 border border-[var(--color-accent)]/20 rounded-lg p-5 flex items-start gap-4">
                          <CheckCircle2 className="text-[var(--color-accent)] mt-1 flex-shrink-0" size={20} />
                          <div>
                            <h4 className="font-heading font-bold text-[var(--color-text-primary)]">
                              Impact Delivery
                            </h4>
                            <p className="body-text text-sm mt-1 leading-relaxed">
                              {activeProject.results}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.04)] rounded-lg p-4 font-mono">
                            <span className="text-xs text-[var(--color-text-muted)] uppercase block mb-1">
                              // Target Build
                            </span>
                            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                              Production Ready
                            </span>
                          </div>
                          <div className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.04)] rounded-lg p-4 font-mono">
                            <span className="text-xs text-[var(--color-text-muted)] uppercase block mb-1">
                              // Host Platform
                            </span>
                            <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                              AWS Cloud Infrastructre
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Integrated Editor Console Footer */}
            <div className="bg-[var(--color-bg-primary)] px-6 py-5 border-t border-[rgba(255,255,255,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
              
              {/* Tech Stack List */}
              <div className="flex flex-wrap gap-2">
                {activeProject.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs code-text font-bold text-[var(--color-primary)] bg-[var(--color-primary)]/10 rounded-md border border-[var(--color-primary)]/15"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary px-4 py-2 code-text text-xs cursor-none flex items-center gap-2"
                >
                  <GithubIcon size={14} />
                  <span>Source</span>
                </a>
                <a
                  href={activeProject.liveDemo || activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary px-4 py-2 code-text text-xs cursor-none flex items-center gap-2"
                >
                  <ExternalLink size={14} />
                  <span>Execute</span>
                </a>
              </div>

            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
