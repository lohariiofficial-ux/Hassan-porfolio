'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

const SOCIAL_LINKS = [
  {
    label: 'YouTube',
    handle: '@hassannasiredits',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/>
      </svg>
    ),
    color: '#FF0000',
  },
  {
    label: 'Instagram',
    handle: '@hassan.edits',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
    color: '#E1306C',
  },
  {
    label: 'Email',
    handle: 'hassan@editsbyhasan.com',
    href: 'mailto:hassan@editsbyhasan.com',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: '#06B6D4',
  },
];

/**
 * Animated input field
 */
function FormInput({ label, type = 'text', placeholder, name, value, onChange, textarea = false }) {
  const [focused, setFocused] = useState(false);

  const sharedProps = {
    name,
    value,
    onChange,
    onFocus: () => setFocused(true),
    onBlur:  () => setFocused(false),
    placeholder,
    className: `w-full bg-transparent font-body text-sm text-white placeholder:text-white/20 outline-none resize-none py-4 px-0 tracking-wide`,
  };

  return (
    <div className="relative mb-6 group">
      {/* Label */}
      <label className="block font-mono text-[10px] tracking-[0.3em] uppercase mb-2 transition-colors duration-200"
        style={{ color: focused ? 'var(--neon-purple)' : 'rgba(255,255,255,0.3)' }}>
        {label}
      </label>

      {/* Input or Textarea */}
      {textarea
        ? <textarea {...sharedProps} rows={4} />
        : <input {...sharedProps} type={type} />
      }

      {/* Animated bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
      <motion.div
        className="absolute bottom-0 left-0 h-px"
        animate={{ width: focused ? '100%' : '0%' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{ background: 'linear-gradient(to right, #8B5CF6, #06B6D4)' }}
      />
    </div>
  );
}

export default function ContactSection() {
  const sectionRef = useRef();
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | done

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate submission
    setTimeout(() => setStatus('done'), 1800);
  };

  return (
    <section id="contact" className="section-wrapper bg-deep relative overflow-hidden" ref={sectionRef}>
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 pointer-events-none blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #8B5CF6, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-4 mb-4"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-purple-400 uppercase">06</span>
          <div className="w-12 h-px bg-purple-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase">Contact</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.5rem,7vw,5rem)] tracking-wide leading-none mb-6"
        >
          <span className="text-white">LET'S</span>
          <br />
          <span className="gradient-text">COLLABORATE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-body text-white/40 text-sm leading-relaxed max-w-lg mb-16"
        >
          Have a project in mind? Whether it's a commercial campaign, cinematic short, or social media content — 
          I'd love to bring your vision to life.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form – takes 3 columns */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card rounded-2xl p-12 text-center border border-purple-500/20"
                >
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
                    style={{ background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.5)' }}
                  >
                    <svg className="w-7 h-7 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-white tracking-wide mb-3">MESSAGE RECEIVED</h3>
                  <p className="font-body text-white/40 text-sm">I'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass-card rounded-2xl p-8 border border-white/5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                    <FormInput
                      label="Your Name"
                      name="name"
                      placeholder="Hassan Ali"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <FormInput
                      label="Email Address"
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <FormInput
                    label="Project Type"
                    name="project"
                    placeholder="Commercial / Cinematic Reel / Music Video..."
                    value={formData.project}
                    onChange={handleChange}
                  />

                  <FormInput
                    label="Message"
                    name="message"
                    placeholder="Tell me about your project, timeline, and budget..."
                    value={formData.message}
                    onChange={handleChange}
                    textarea
                  />

                  <button
                    type="submit"
                    data-cursor-hover
                    disabled={status === 'sending'}
                    className="btn-neon w-full py-4 mt-2 rounded-xl font-body font-semibold text-sm tracking-[0.2em] uppercase text-white transition-all duration-300 cursor-none disabled:opacity-50 flex items-center justify-center gap-3"
                    style={{
                      background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(6,182,212,0.2))',
                      border: '1px solid rgba(139,92,246,0.4)',
                      boxShadow: '0 0 20px rgba(139,92,246,0.2)',
                    }}
                  >
                    {status === 'sending' ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right sidebar – contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Availability badge */}
            <div className="glass-card rounded-xl p-5 border border-green-500/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs tracking-widest text-green-400 uppercase">Available for Work</span>
              </div>
              <p className="font-body text-white/40 text-xs leading-relaxed">
                Currently accepting new projects for Q3 2024. Limited spots available.
              </p>
            </div>

            {/* Social links */}
            <div>
              <h4 className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase mb-5">Find Me Online</h4>
              <div className="space-y-3">
                {SOCIAL_LINKS.map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                    data-cursor-hover
                    className="flex items-center gap-4 p-4 rounded-xl glass-card border border-white/5 hover:border-opacity-50 transition-all duration-300 group cursor-none"
                    style={{ '--hover-color': s.color }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                      style={{
                        background: `${s.color}20`,
                        color: s.color,
                        border: `1px solid ${s.color}30`,
                      }}
                    >
                      {s.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-body text-sm font-medium text-white">{s.label}</div>
                      <div className="font-mono text-xs text-white/30 mt-0.5">{s.handle}</div>
                    </div>
                    <svg className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick info */}
            <div className="glass-card rounded-xl p-5 border border-white/5 space-y-4">
              {[
                { label: 'Location',  value: 'Pakistan (Remote Worldwide)' },
                { label: 'Response',  value: 'Within 24 hours' },
                { label: 'Rates',     value: 'Starting from $150/project' },
              ].map((info, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                  <span className="font-mono text-[10px] tracking-widest text-white/30 uppercase">{info.label}</span>
                  <span className="font-body text-sm text-white/60">{info.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
