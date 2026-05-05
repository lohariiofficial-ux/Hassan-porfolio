'use client';

import dynamic from 'next/dynamic';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const AboutObject = dynamic(() => import('@/components/three/AboutObject'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-32 h-32 rounded-full border border-purple-500/20 animate-pulse" />
    </div>
  ),
});

const STATS = [
  { value: '50+',   label: 'Projects Completed' },
  { value: '3+',    label: 'Years Experience' },
  { value: '100%',  label: 'Client Satisfaction' },
  { value: '∞',     label: 'Creative Passion' },
];

function StatCard({ value, label, delay }) {
  const ref = useRef();
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card rounded-lg p-5 text-center neon-border"
    >
      <div
        className="font-display text-3xl tracking-wider mb-1"
        style={{ color: 'var(--neon-purple)' }}
      >
        {value}
      </div>
      <div className="font-body text-xs text-white/50 tracking-widest uppercase">{label}</div>
    </motion.div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef();
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-wrapper bg-deep relative overflow-hidden" ref={sectionRef}>
      {/* Background decorative lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/4 w-px h-full opacity-10"
          style={{ background: 'linear-gradient(to bottom, transparent, #8B5CF6, transparent)' }}
        />
        <div
          className="absolute top-0 right-1/4 w-px h-full opacity-10"
          style={{ background: 'linear-gradient(to bottom, transparent, #06B6D4, transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-purple-400 uppercase">02</span>
          <div className="w-12 h-px bg-purple-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase">About</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left – 3D object */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Glow behind the canvas */}
            <div
              className="absolute inset-0 rounded-full opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(circle, #8B5CF6, transparent 70%)' }}
            />
            <div className="relative h-[380px] md:h-[450px]">
              <AboutObject />
            </div>

            {/* Decorative hex badge */}
            <motion.div
              initial={{ opacity: 0, rotate: -10 }}
              animate={inView ? { opacity: 1, rotate: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute top-8 right-8 glass-card rounded-lg px-4 py-3 border border-purple-500/20 text-center"
            >
              <div className="font-mono text-[10px] text-purple-400 tracking-widest uppercase mb-1">Est.</div>
              <div className="font-display text-2xl text-white tracking-wider">2021</div>
            </motion.div>
          </motion.div>

          {/* Right – text content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none tracking-wide mb-6"
            >
              <span className="text-white">CRAFTING</span>{' '}
              <span className="gradient-text">CINEMATIC</span>
              <br />
              <span className="text-white">STORIES</span>
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="w-24 h-px mb-8 origin-left"
              style={{ background: 'linear-gradient(to right, #8B5CF6, #06B6D4)' }}
            />

            {[
              "I'm Hassan Nasir, a passionate video editor and motion designer with a cinematic eye for storytelling. Every frame I craft is an opportunity to evoke emotion, tell a story, and captivate audiences.",
              "Specializing in Adobe After Effects for motion graphics, Premiere Pro for seamless editing, and DaVinci Resolve for color science — I bring a full production pipeline to every project.",
              "From commercial campaigns to cinematic reels, I thrive at the intersection of technical precision and artistic vision. My work doesn't just inform — it immerses.",
            ].map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
                className="font-body text-white/60 leading-relaxed mb-4 text-sm md:text-base"
              >
                {para}
              </motion.p>
            ))}

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {STATS.map((s, i) => (
                <StatCard key={i} {...s} delay={0.8 + i * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
