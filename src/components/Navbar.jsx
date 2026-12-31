import { useEffect, useState } from 'react';
import PixelIcon from './PixelIcon';
import ThemeSwitch from './ThemeSwitch';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

const Navbar = ({ onRecruiterClick, night, onToggleTheme }) => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
          else setActiveSection((current) => (current === entry.target.id ? '' : current));
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 },
    );
    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="toy-header">
      <nav className="toy-nav" aria-label="Main">
        {navLinks.map(({ name, id }) => (
          <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>
            <PixelIcon name={id} size={20} />
            <span>{name}</span>
          </a>
        ))}
      </nav>
      <ThemeSwitch night={night} onToggle={onToggleTheme} />
      <button type="button" onClick={onRecruiterClick} className="toy-button toy-pink toy-recruiter">
        <PixelIcon name="recruiter" size={18} />
        For recruiters
      </button>
    </header>
  );
};

export default Navbar;
