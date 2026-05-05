'use client';

import dynamic from 'next/dynamic';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ShowcaseScene = dynamic(() => import('@/components/three/ShowcaseScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
    </div>
  ),
});

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Brief & Discovery',
    desc: 'Deep-diving into your creative vision, brand identity, and target audience.',
    color: '#8B5CF6',
  },
  {
    step: '02',
    title: 'Pre-Production',
    desc: 'Storyboarding, timeline planning, and asset collection for a smooth shoot.',
    color: '#3B82F6',
  },
  {
    step: '03',
    title: 'Edit & Motion',
    desc: 'Precision cutting, transitions, motion graphics, and sound design.',
    color: '#06B6D4',
  },
  {
    step: '04',
    title: 'Color & Master',
    desc: 'Cinematic color grading, final mix, and multi-format delivery.',
    color: '#EC4899',
  },
];

function WorkflowStep({ step, title, desc, color, delay, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-5 group"
    >
      {/* Step number + connector */}
      <div className="flex flex-col items-center gap-2 flex-shrink-0">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 group-hover:scale-110"
          style={{
            background: `${color}20`,
            border: `1px solid ${color}50`,
            color,
            boxShadow: `0 0 16px ${color}30`,
          }}
        >
          {step}
        </div>
        <div className="w-px flex-1 min-h-[40px]"
          style={{ background: `linear-gradient(to bottom, ${color}40, transparent)` }} />
      </div>

      {/* Content */}
      <div className="pb-8">
        <h4 className="font-body font-semibold text-white mb-1.5 tracking-wide">{title}</h4>
        <p className="font-body text-white/40 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

export default function ShowcaseSection() {
  const sectionRef = useRef();
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const canvasY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section id="showcase" className="section-wrapper bg-void relative overflow-hidden" ref={sectionRef}>
      {/* Large decorative text */}
      <div
        className="absolute -top-8 left-0 font-display text-[20vw] text-white/[0.015] leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        EDIT
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-4 mb-4"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-purple-400 uppercase">05</span>
          <div className="w-12 h-px bg-purple-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase">Showcase</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.5rem,7vw,5rem)] tracking-wide leading-none mb-16"
        >
          <span className="text-white">THE</span>{' '}
          <span className="gradient-text">PIPELINE</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left – workflow steps */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-body text-white/50 text-sm leading-relaxed mb-10 max-w-md"
            >
              Every project follows a refined creative process — from initial brief to final delivery. 
              Precision at every stage ensures cinematic quality, every time.
            </motion.p>

            {WORKFLOW_STEPS.map((s, i) => (
              <WorkflowStep key={i} {...s} delay={0.3 + i * 0.12} inView={inView} />
            ))}

            {/* Stat row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="grid grid-cols-3 gap-4 mt-4"
            >
              {[
                { label: 'Avg Turnaround', value: '5 days' },
                { label: 'File Formats',   value: '12+' },
                { label: 'Revisions',      value: 'Unlimited' },
              ].map((s, i) => (
                <div key={i} className="glass-card rounded-lg p-4 text-center border border-white/5">
                  <div className="font-display text-xl gradient-text-blue mb-1">{s.value}</div>
                  <div className="font-mono text-[10px] text-white/30 tracking-wider uppercase">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right – 3D interactive canvas */}
          <motion.div
            style={{ y: canvasY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Canvas wrapper with glow border */}
            <div
              className="relative h-[480px] rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(10,10,20,0.8)',
                border: '1px solid rgba(139,92,246,0.15)',
                boxShadow: '0 0 60px rgba(139,92,246,0.08)',
              }}
            >
              <ShowcaseScene />

              {/* Overlay label */}
              <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
                <div className="font-mono text-[10px] tracking-[0.3em] text-white/20 uppercase flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-purple-500 animate-pulse" />
                  Move mouse to interact
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-4 right-4 z-10 w-6 h-6 opacity-40">
                <div className="absolute top-0 right-0 w-full h-px bg-purple-500" />
                <div className="absolute top-0 right-0 w-px h-full bg-purple-500" />
              </div>
            </div>

            {/* Caption */}
            <div className="mt-4 flex items-center justify-between px-1">
              <span className="font-mono text-xs text-white/20 tracking-widest">
                3D WORKFLOW VISUALIZER
              </span>
              <div className="flex gap-1">
                {['#8B5CF6', '#06B6D4', '#3B82F6', '#EC4899'].map((c, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: c, opacity: 0.7 }} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
