import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const ProjectCard = ({ project }) => {
  // If clicked, open liveDemo, else fallback to github
  const handleClick = () => {
    window.open(project.liveDemo || project.github, '_blank');
  };

  const handleSourceClick = (e) => {
    e.stopPropagation();
    window.open(project.github, '_blank');
  };

  return (
    <motion.div
      onClick={handleClick}
      className="project-card cursor-none group flex flex-col h-full"
    >
      <div className="relative h-56 md:h-64 overflow-hidden border-b border-[rgba(255,255,255,0.05)]">
        <div className="absolute inset-0 bg-[var(--color-bg-primary)]/40 z-10 group-hover:bg-transparent transition-colors duration-500" />
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
      </div>
      
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-heading font-bold text-[var(--color-text-primary)] mb-3 group-hover:text-[var(--color-primary)] transition-colors">
          {project.title}
        </h3>
        
        <p className="body-text text-sm mb-6 line-clamp-3 flex-grow">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8 mt-auto">
          {project.techStack.map((tech, idx) => (
            <span 
              key={idx} 
              className="px-2 py-1 text-xs code-text font-medium text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-4 pt-4 border-t border-[rgba(255,255,255,0.05)]">
          <button 
            className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
            onClick={handleSourceClick}
          >
            <GithubIcon size={16} /> Source
          </button>
          <span 
            className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors ml-auto"
          >
            View Project <ExternalLink size={16} />
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
