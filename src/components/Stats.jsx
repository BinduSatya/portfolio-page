import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GithubIcon } from './BrandIcons';
import { Code, Flame, Calendar, Award, Briefcase } from 'lucide-react';
import SectionTitle from './SectionTitle';

// Custom CountUp Component with native IntersectionObserver for smooth entry animation
const CountUp = ({ to, duration = 1500, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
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

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [to, duration]);

  return <span ref={elementRef}>{count.toLocaleString()}{suffix}</span>;
};

const Stats = () => {
  // Generate a mock contributions array representing 53 weeks (7 rows each)
  const rows = 7;
  const cols = 45;
  const totalCells = rows * cols;
  
  const generateContributions = () => {
    const cells = [];
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const isWeekend = r === 0 || r === 6;
        const seed = Math.random();
        
        let level = 0;
        if (isWeekend) {
          if (seed > 0.85) level = 1;
          else if (seed > 0.95) level = 2;
        } else {
          if (seed > 0.8) level = 4;
          else if (seed > 0.5) level = 3;
          else if (seed > 0.25) level = 2;
          else if (seed > 0.1) level = 1;
        }
        cells.push({ row: r, col: c, level });
      }
    }
    return cells;
  };

  const contributions = generateContributions();

  const getCellColor = (level) => {
    switch (level) {
      case 1: return 'bg-[#0e4429] border-[#0e4429]/20';
      case 2: return 'bg-[#006d32] border-[#006d32]/20';
      case 3: return 'bg-[#26a641] border-[#26a641]/20';
      case 4: return 'bg-[var(--color-primary)] border-[var(--color-primary)]/20';
      default: return 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.02)]';
    }
  };

  const metrics = [
    {
      label: "GitHub Contributions",
      value: "1200",
      suffix: "+",
      sub: "Commits & PRs this year",
      icon: <GithubIcon size={20} className="text-[var(--color-primary)]" />
    },
    {
      label: "LeetCode Solved",
      value: "700",
      suffix: "+",
      sub: "Data Structures & Algorithms",
      icon: <Code size={20} className="text-[var(--color-secondary)]" />
    },
    {
      label: "Peak Rating",
      value: "1658",
      suffix: "",
      sub: "Competitive rating (Top 17%)",
      icon: <Flame size={20} className="text-[var(--color-accent)]" />
    },
    {
      label: "Projects Completed",
      value: "15",
      suffix: "+",
      sub: "WebApps & System builds",
      icon: <Award size={20} className="text-[var(--color-success)]" />
    },
    {
      label: "Industry Experience",
      value: "1",
      suffix: "+ Years",
      sub: "SaaS & AI Backend builds",
      icon: <Briefcase size={20} className="text-[var(--color-secondary)]" />
    }
  ];

  return (
    <section id="stats" className="relative scroll-mt-24">
      <SectionTitle title="Contributions & Metrics" subtitle="Quantitative highlights of system engineering and active coding pipelines." />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        
        {/* Left Side: Mock GitHub Calendar Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 project-card p-6 md:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-[rgba(255,255,255,0.05)] pb-3">
              <span className="code-text text-sm text-[var(--color-primary)] font-bold flex items-center gap-2">
                <GithubIcon size={18} />
                <span>github.com/BinduSatya</span>
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] code-text">
                <Calendar size={12} />
                <span>LAST 315 DAYS OF ACTIVITY</span>
              </span>
            </div>
            
            {/* Calendar grid container */}
            <div className="overflow-x-auto pb-4 pt-2 scrollbar-none">
              <div className="grid grid-flow-col gap-[3px] w-max mx-auto">
                {Array.from({ length: cols }).map((_, colIdx) => (
                  <div key={colIdx} className="grid grid-rows-7 gap-[3px]">
                    {contributions
                      .filter(cell => cell.col === colIdx)
                      .map((cell, rowIdx) => (
                        <div
                          key={rowIdx}
                          className={`w-[10px] h-[10px] rounded-[1.5px] border ${getCellColor(cell.level)} transition-all duration-300 hover:scale-125 hover:shadow-[0_0_5px_rgba(0,255,156,0.5)]`}
                          title={`Level ${cell.level} contributions`}
                        />
                      ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center text-xs code-text text-[var(--color-text-muted)] mt-2">
            <span>Learn more about my open source initiatives.</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className="w-[10px] h-[10px] rounded-[1.5px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.02)]" />
              <span className="w-[10px] h-[10px] rounded-[1.5px] bg-[#0e4429]" />
              <span className="w-[10px] h-[10px] rounded-[1.5px] bg-[#006d32]" />
              <span className="w-[10px] h-[10px] rounded-[1.5px] bg-[#26a641]" />
              <span className="w-[10px] h-[10px] rounded-[1.5px] bg-[var(--color-primary)]" />
              <span>More</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Key Numerical Metric Columns with animated counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          {metrics.map((metric, idx) => (
            <div 
              key={idx}
              className="project-card p-4 flex items-center justify-between border border-[rgba(255,255,255,0.04)] bg-[var(--color-bg-card)]/30 hover:bg-[var(--color-bg-card)] transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.03)] flex items-center justify-center border border-[rgba(255,255,255,0.05)] group-hover:border-[var(--color-primary)]/20 transition-all">
                  {metric.icon}
                </div>
                <div>
                  <h4 className="code-text text-[11px] text-[var(--color-text-muted)] uppercase tracking-wider">
                    {metric.label}
                  </h4>
                  <p className="body-text text-xs text-[var(--color-text-secondary)] mt-0.5 font-medium leading-tight">
                    {metric.sub}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-heading font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                  <CountUp to={metric.value} suffix={metric.suffix} />
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Currently Building Row */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mt-8 bg-[var(--color-bg-card)]/40 border border-[rgba(255,255,255,0.05)] rounded-2xl p-6"
      >
        <h3 className="text-sm font-heading font-bold text-[var(--color-secondary)] uppercase tracking-wider mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-secondary)] animate-ping" />
          Currently Building
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Multi-Tenant AI SaaS Platform",
            "Amazon Bedrock Knowledge Base Integration",
            "Distributed Document Ingestion Pipeline",
            "AI-103 Certification Preparation"
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-4 flex items-start gap-3 hover:border-[var(--color-secondary)]/20 transition-all group"
            >
              <span className="text-[var(--color-secondary)] font-bold group-hover:translate-x-1 transition-transform">→</span>
              <span className="text-xs font-mono text-[var(--color-text-secondary)] leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Stats;
