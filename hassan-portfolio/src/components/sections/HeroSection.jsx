'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => null,
});

// Letter-by-letter stagger animation
function AnimatedTitle({ text, className, delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 60, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + i * 0.04,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToWork = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-void"
    >
      {/* 3D Canvas – full bleed */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Radial gradient overlay for text legibility */}
      <div className="absolute inset-0 z-[1] bg-radial-gradient"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.95) 100%)'
        }}
      />

      {/* Scan-line ambient overlay */}
      <div className="absolute inset-0 z-[2] pointer-events-none scan-lines opacity-40" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[3]"
        style={{ background: 'linear-gradient(to bottom, transparent, #000)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-px bg-gradient-to-r from-transparent to-purple-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-purple-400 uppercase">
            Video Editor & Motion Designer
          </span>
          <span className="w-8 h-px bg-gradient-to-l from-transparent to-purple-500" />
        </motion.div>

        {/* Main title */}
        <h1 className="font-display text-[clamp(3.5rem,12vw,9rem)] leading-none tracking-wide mb-6 overflow-hidden">
          <div>
            {ready && (
              <AnimatedTitle
                text="HASSAN"
                className="gradient-text block"
                delay={0.3}
              />
            )}
          </div>
          <div>
            {ready && (
              <AnimatedTitle
                text="NASIR"
                className="text-white block"
                delay={0.6}
              />
            )}
          </div>
        </h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-48 h-px mx-auto mb-6 origin-center"
          style={{ background: 'linear-gradient(to right, transparent, #8B5CF6, #06B6D4, transparent)' }}
        />

        {/* Skills line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="font-mono text-sm md:text-base tracking-[0.25em] text-white/50 mb-12 uppercase"
        >
          After Effects{' '}
          <span className="text-purple-500 mx-2">·</span>
          Premiere Pro{' '}
          <span className="text-cyan-500 mx-2">·</span>
          DaVinci Resolve
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary */}
          <button
            onClick={scrollToWork}
            data-cursor-hover
            className="btn-neon group relative px-8 py-4 rounded font-body font-semibold text-sm tracking-[0.2em] uppercase text-white overflow-hidden transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(6,182,212,0.2))',
              border: '1px solid rgba(139,92,246,0.5)',
              boxShadow: '0 0 30px rgba(139,92,246,0.3)',
            }}
          >
            <span className="relative z-10 flex items-center gap-3">
              View My Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>

          {/* Secondary */}
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            data-cursor-hover
            className="px-8 py-4 rounded font-body font-medium text-sm tracking-[0.2em] uppercase text-white/60 hover:text-white border border-white/10 hover:border-white/30 transition-all duration-300"
          >
            Get In Touch
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] text-white/30 uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      </div>

      {/* Corner decorations */}
      {[
        'top-6 left-6',
        'top-6 right-6',
        'bottom-6 left-6',
        'bottom-6 right-6',
      ].map((pos, i) => (
        <div key={i} className={`absolute ${pos} z-[5] w-6 h-6 opacity-30`}>
          <div className="absolute top-0 left-0 w-full h-px bg-purple-500" />
          <div className="absolute top-0 left-0 w-px h-full bg-purple-500" />
        </div>
      ))}
    </section>
  );
}
