import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Terminal, CornerDownLeft, RefreshCw, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { personalInfo } from '../data/portfolio';
import SectionTitle from './SectionTitle';

const Contact = () => {
  const [step, setStep] = useState(1); // 1: Name, 2: Email, 3: Message, 4: Processing/Complete
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    success: false,
    error: false,
    message: ''
  });

  const [currentInput, setCurrentInput] = useState('');
  const inputRef = useRef(null);

  // Focus prompt on step load
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [step]);

  const handleNext = () => {
    if (!currentInput.trim()) return;

    if (step === 1) {
      setFormData(prev => ({ ...prev, name: currentInput }));
      setCurrentInput('');
      setStep(2);
    } else if (step === 2) {
      if (!currentInput.includes('@')) {
        setStatus({
          success: false,
          error: true,
          message: 'Error: Please enter a valid email address with @ symbol.'
        });
        setStep(4);
        return;
      }
      setFormData(prev => ({ ...prev, email: currentInput }));
      setCurrentInput('');
      setStep(3);
    } else if (step === 3) {
      const finalMsg = currentInput;
      setFormData(prev => ({ ...prev, message: finalMsg }));
      setCurrentInput('');
      setStep(4);
      submitForm({ ...formData, message: finalMsg });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleNext();
    }
  };

  const submitForm = async (data) => {
    setStatus({ success: false, error: false, message: 'Establishing transmission protocol...' });

    if (personalInfo.web3FormsKey === "YOUR_ACCESS_KEY_HERE" || !personalInfo.web3FormsKey) {
      setStatus({
        success: false,
        error: true,
        message: 'Transmission failed: API Key Missing. Add VITE_WEB3FORMS_KEY to your .env file.'
      });
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: personalInfo.web3FormsKey,
          name: data.name,
          email: data.email,
          message: data.message,
          subject: `Portfolio Contact: Message from ${data.name}`
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus({
          success: true,
          error: false,
          message: 'Transmission Successful. Incoming coordinates established. Connection terminated.'
        });
      } else {
        console.error("API error:", result);
        setStatus({
          success: false,
          error: true,
          message: 'Transmission failed. Verify your Web3Forms token or check console log.'
        });
      }
    } catch (err) {
      console.error("Network error:", err);
      setStatus({
        success: false,
        error: true,
        message: 'Network exception. Check connectivity and try again.'
      });
    }
  };

  const resetForm = () => {
    setStep(1);
    setFormData({ name: '', email: '', message: '' });
    setCurrentInput('');
    setStatus({ success: false, error: false, message: '' });
  };

  return (
    <section id="contact" className="relative scroll-mt-24">
      <SectionTitle title="Get In Touch" subtitle="Initiate direct server link." />
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-12">
        
        {/* Left Side Metadata Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="space-y-6">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 group cursor-none">
              <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Email</p>
                <p className="font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">{personalInfo.email}</p>
              </div>
            </a>
            
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 group cursor-none">
              <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                <GithubIcon size={20} />
              </div>
              <div>
                <p className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">GitHub</p>
                <p className="font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">/BinduSatya</p>
              </div>
            </a>
            
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 group cursor-none">
              <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                <LinkedinIcon size={20} />
              </div>
              <div>
                <p className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">LinkedIn</p>
                <p className="font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">/bindu-satya-amarnadh</p>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right Side Compact Interactive Terminal Console */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3 bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex flex-col min-h-[300px] h-max relative"
        >
          {/* Header Controls */}
          <div className="bg-[var(--color-bg-primary)] px-5 py-3.5 flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] select-none">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              <span className="code-text text-[10px] text-[var(--color-text-muted)] ml-3">
                transmission-link.sh
              </span>
            </div>
            <Terminal size={12} className="text-[var(--color-primary)]" />
          </div>

          {/* Interactive Shell Body */}
          <div className="p-6 flex-grow flex flex-col gap-4 font-mono text-sm select-text">
            <div className="text-[var(--color-text-muted)] flex items-center gap-2">
              <span className="text-[var(--color-accent)]">$</span>
              <span>contact --initiate</span>
            </div>

            {/* Step History */}
            {step >= 2 && (
              <button 
                onClick={() => {
                  setStep(1);
                  setCurrentInput(formData.name);
                }}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] text-left cursor-none block group w-full font-mono text-sm"
              >
                &gt; Name: <span className="text-[var(--color-primary)] font-semibold">{formData.name}</span>
                <span className="text-[10px] text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 ml-3 transition-opacity">
                  (click to edit)
                </span>
              </button>
            )}

            {step >= 3 && (
              <button 
                onClick={() => {
                  setStep(2);
                  setCurrentInput(formData.email);
                }}
                className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] text-left cursor-none block group w-full font-mono text-sm mt-1"
              >
                &gt; Email: <span className="text-[var(--color-primary)] font-semibold">{formData.email}</span>
                <span className="text-[10px] text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 ml-3 transition-opacity">
                  (click to edit)
                </span>
              </button>
            )}

            {/* Active Prompt Inputs */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-name"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-2"
                >
                  <label className="text-[var(--color-secondary)] text-xs font-semibold block uppercase tracking-wider">
                    // [Step 1 of 3] What is your name?
                  </label>
                  <div className="flex items-center gap-2 border-b border-[var(--color-primary)]/20 pb-1.5">
                    <span className="text-[var(--color-primary)] font-bold">&gt;</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Enter name..."
                      className="flex-grow bg-transparent border-none outline-none text-[var(--color-text-primary)] focus:ring-0 placeholder:text-[var(--color-text-muted)] cursor-none"
                    />
                    <button 
                      onClick={handleNext} 
                      className="text-[var(--color-primary)] hover:scale-110 transition-transform cursor-none p-1"
                    >
                      <CornerDownLeft size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-email"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-2"
                >
                  <label className="text-[var(--color-secondary)] text-xs font-semibold block uppercase tracking-wider">
                    // [Step 2 of 3] Enter your email address:
                  </label>
                  <div className="flex items-center gap-2 border-b border-[var(--color-primary)]/20 pb-1.5">
                    <span className="text-[var(--color-primary)] font-bold">&gt;</span>
                    <input
                      ref={inputRef}
                      type="email"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="name@company.com"
                      className="flex-grow bg-transparent border-none outline-none text-[var(--color-text-primary)] focus:ring-0 placeholder:text-[var(--color-text-muted)] cursor-none"
                    />
                    <button 
                      onClick={handleNext} 
                      className="text-[var(--color-primary)] hover:scale-110 transition-transform cursor-none p-1"
                    >
                      <CornerDownLeft size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-message"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-2"
                >
                  <label className="text-[var(--color-secondary)] text-xs font-semibold block uppercase tracking-wider">
                    // [Step 3 of 3] Enter your message / proposal:
                  </label>
                  <div className="flex items-center gap-2 border-b border-[var(--color-primary)]/20 pb-1.5">
                    <span className="text-[var(--color-primary)] font-bold">&gt;</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Let's build a new AI data integration..."
                      className="flex-grow bg-transparent border-none outline-none text-[var(--color-text-primary)] focus:ring-0 placeholder:text-[var(--color-text-muted)] cursor-none"
                    />
                    <button 
                      onClick={handleNext} 
                      className="text-[var(--color-primary)] hover:scale-110 transition-transform cursor-none p-1"
                    >
                      <CornerDownLeft size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-status"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4 pt-2"
                >
                  <div className={`p-4 rounded-lg border font-mono text-sm ${
                    status.success 
                      ? 'bg-[var(--color-success)]/10 border-[var(--color-success)] text-[var(--color-success)]' 
                      : status.error 
                      ? 'bg-[var(--color-warning)]/10 border-[var(--color-warning)] text-[var(--color-warning)]'
                      : 'bg-[rgba(255,255,255,0.01)] border-[rgba(255,255,255,0.05)] text-[var(--color-text-secondary)]'
                  }`}>
                    &gt; {status.message}
                  </div>
                  
                  {(status.success || status.error) && (
                    <button 
                      onClick={resetForm}
                      className="btn-secondary px-5 py-2 text-xs code-text cursor-none flex items-center gap-2"
                    >
                      <RefreshCw size={12} />
                      <span>Reset connection.sh</span>
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Contact;
