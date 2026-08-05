import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import SectionTitle from './SectionTitle';
import { personalInfo } from '../data/portfolio';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: false, message: '' });

    if (personalInfo.web3FormsKey === "YOUR_ACCESS_KEY_HERE" || !personalInfo.web3FormsKey) {
      setTimeout(() => {
        setStatus({ 
          submitting: false, 
          success: false, 
          error: true, 
          message: 'API Key Missing: Please register a free access key at https://web3forms.com and add it under web3FormsKey in data/portfolio.jsx.'
        });
      }, 800);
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
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact: Message from ${formData.name}`
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus({
          submitting: false,
          success: true,
          error: false,
          message: 'Transmission Successful. I will get back to you shortly!'
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        console.error("Web3Forms API submission error:", result);
        setStatus({
          submitting: false,
          success: false,
          error: true,
          message: 'Transmission failed. Please verify that your Web3Forms Access Key is active and correct in portfolio.jsx, then try broadcasting again.'
        });
      }
    } catch (err) {
      console.error("Contact Form network exception:", err);
      setStatus({
        submitting: false,
        success: false,
        error: true,
        message: 'Network error occurred. Please verify your internet connection and try broadcasting again.'
      });
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24">
      <SectionTitle title="Get In Touch" subtitle="Open for opportunities and interesting projects." />
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="space-y-6">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">Email</p>
                <p className="font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">{personalInfo.email}</p>
              </div>
            </a>
            
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                <GithubIcon size={20} />
              </div>
              <div>
                <p className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-wider mb-1">GitHub</p>
                <p className="font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">/BinduSatya</p>
              </div>
            </a>
            
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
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

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3 project-card p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-widest">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg p-3 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-widest">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg p-3 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="code-text text-xs text-[var(--color-text-muted)] uppercase tracking-widest">Message</label>
              <textarea 
                id="message" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg p-3 text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] transition-colors resize-none"
                placeholder="How can I help you?"
              ></textarea>
            </div>
            
            {status.message && (
              <div className={`p-4 rounded-lg font-mono text-sm border ${
                status.success 
                  ? 'bg-[var(--color-success)]/10 border-[var(--color-success)] text-[var(--color-success)]' 
                  : 'bg-[var(--color-warning)]/10 border-[var(--color-warning)] text-[var(--color-warning)]'
              }`}>
                &gt; {status.message}
              </div>
            )}
            
            <button 
              type="submit" 
              disabled={status.submitting}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-none"
            >
              {status.submitting ? 'Broadcasting message...' : 'Send Message'}
              <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
