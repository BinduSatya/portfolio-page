import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code, Flame, Award, Briefcase } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { statsMetrics, currentlyBuilding } from '../data/portfolio';

// Custom CountUp Component with native IntersectionObserver for smooth entry animation
const CountUp = ({ to, duration = 1500, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !started) {
          started = true;
          let startTimestamp = null;
          const targetValue = parseInt(to.toString().replace(/[^\d]/g, ''), 10);
          
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * targetValue));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(targetValue);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [to, duration]);

  return <span ref={elementRef}>{count.toLocaleString()}{suffix}</span>;
};

const Stats = () => {
  // Helper mapping icon keys to actual React SVGs
  const resolveIcon = (iconKey) => {
    switch (iconKey) {
      case 'code': return <Code size={20} className="text-[var(--color-secondary)]" />;
      case 'flame': return <Flame size={20} className="text-[var(--color-accent)]" />;
      case 'award': return <Award size={20} className="text-[var(--color-success)]" />;
      case 'briefcase': return <Briefcase size={20} className="text-[var(--color-secondary)]" />;
      default: return <Code size={20} />;
    }
  };

  return (
    <section id="stats" className="relative scroll-mt-24">
      <SectionTitle title="In numbers" subtitle="Problems solved, projects built and time in the industry." />
      
      <div className="walk after-title" data-anchor="walk-stats" aria-hidden="true" />
      <div className="metrics">
        {statsMetrics.map((metric) => (
          <div key={metric.label} className="panel metric">
            {resolveIcon(metric.iconKey)}
            <p className="metric-number"><CountUp to={metric.value} suffix={metric.suffix} /></p>
            <h3>{metric.label}</h3>
            <p>{metric.sub}</p>
          </div>
        ))}
      </div>

      {/* Currently Building Row */}
      <div className="walk" data-anchor="walk-building" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="panel"
      >
        <h3 className="text-sm font-heading font-bold text-[var(--color-secondary)] uppercase tracking-wider mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)] animate-ping" />
          Currently Building
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentlyBuilding.map((item, idx) => (
            <div 
              key={idx} 
              className="stacked-card border border-[var(--line)] rounded-xl p-4 flex items-start gap-3 hover:border-[var(--color-secondary)]/20 transition-all group"
            >
              <span className="text-[var(--color-secondary)] font-bold group-hover:translate-x-1 transition-transform">→</span>
              <span className="text-base font-semibold text-[var(--color-text-secondary)] leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Stats;
