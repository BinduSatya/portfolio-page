import React from 'react';
import { personalInfo } from '../data/portfolio';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(255,255,255,0.05)] mt-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12 w-full pt-8 pb-32 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="body-text text-sm">
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </div>
        
        <div className="code-text text-xs text-[var(--color-text-muted)] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--color-success)]"></span>
          All systems operational
        </div>
      </div>
    </footer>
  );
};

export default Footer;
