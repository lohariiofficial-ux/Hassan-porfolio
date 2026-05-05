'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const SKILLS = [
  {
    name: 'Adobe After Effects',
    shortName: 'AE',
    level: 95,
    color: '#9999FF',
    accent: '#8B5CF6',
    description: 'Motion graphics, VFX compositing, title sequences, particle systems, and complex animations. 3+ years mastering the full AE pipeline.',
    tags: ['Motion Graphics', 'VFX', 'Compositing', 'Expressions'],
    icon: '⬡',
  },
  {
    name: 'Adobe Premiere Pro',
    shortName: 'Pr',
    level: 90,
    color: '#9999FF',
    accent: '#3B82F6',
    description: 'Professional NLE editing, multi-cam workflows, audio syncing, color correction, and seamless AE integration via Dynamic Link.',
    tags: ['Video Editing', 'Color Correction', 'Multi-cam', 'Export'],
    icon: '▶',
  },
  {
    name: 'DaVinci Resolve',
    shortName: 'DR',
    level: 85,
    color: '#F97316',
    accent: '#06B6D4',
    description: 'Advanced color grading using nodes, HDR grading, Fairlight audio, and Fusion VFX. Hollywood-grade color science for cinematic work.',
    tags: ['Color Grading', 'HDR', 'Fusion VFX', 'Fairlight'],
    icon: '◈',
  },
];

const EXTRA_SKILLS = [
  { name: 'Photoshop',   level: 80 },
  { name: 'Illustrator', level: 75 },
  { name: 'Audition',    level: 70 },
  { name: 'Media Encoder', level: 90 },
  { name: 'Blender',     level: 60 },
  { name: 'Figma',       level: 65 },
];

/**
 * Main skill card with hover 3D tilt effect
 */
function SkillCard({ skill, delay, inView }) {
  const [hovering, setHovering] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef();

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 20;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -20;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => { setHovering(false); setMousePos({ x: 0, y: 0 }); }}
      data-cursor-hover
      style={{
        transform: hovering
          ? `perspective(1000px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg) scale(1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: hovering ? 'transform 0.1s ease' : 'transform 0.4s ease',
      }}
      className="glass-card rounded-xl p-6 relative overflow-hidden cursor-none group"
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-xl transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: hovering ? 1 : 0,
          background: `radial-gradient(circle at ${50 + mousePos.x * 2}% ${50 - mousePos.y * 2}%, ${skill.accent}20, transparent 70%)`,
          boxShadow: hovering ? `inset 0 0 60px ${skill.accent}15, 0 0 40px ${skill.accent}20` : 'none',
        }}
      />

      {/* Border glow */}
      <div
        className="absolute inset-0 rounded-xl border transition-colors duration-300 pointer-events-none"
        style={{ borderColor: hovering ? `${skill.accent}60` : 'rgba(255,255,255,0.07)' }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-5 relative z-10">
        <div>
          {/* Icon badge */}
          <motion.div
            animate={hovering ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 font-display"
            style={{
              background: `linear-gradient(135deg, ${skill.accent}30, ${skill.accent}10)`,
              border: `1px solid ${skill.accent}40`,
              boxShadow: hovering ? `0 0 20px ${skill.accent}40` : 'none',
              color: skill.accent,
            }}
          >
            {skill.icon}
          </motion.div>
          <h3 className="font-body font-semibold text-white text-base tracking-wide">{skill.name}</h3>
          <div className="font-mono text-xs text-white/30 tracking-widest mt-1">
            [{skill.shortName}]
          </div>
        </div>

        {/* Level indicator */}
        <div className="relative w-14 h-14">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
            <motion.circle
              cx="28" cy="28" r="22"
              fill="none"
              stroke={skill.accent}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 22}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 22 }}
              animate={inView ? { strokeDashoffset: 2 * Math.PI * 22 * (1 - skill.level / 100) } : {}}
              transition={{ delay: delay + 0.3, duration: 1.5, ease: 'easeOut' }}
              style={{ filter: `drop-shadow(0 0 4px ${skill.accent})` }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold"
            style={{ color: skill.accent }}>
            {skill.level}%
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="font-body text-white/50 text-xs leading-relaxed mb-5 relative z-10">
        {skill.description}
      </p>

      {/* Progress bar */}
      <div className="relative z-10 mb-5">
        <div className="flex justify-between text-[10px] font-mono text-white/30 mb-1.5">
          <span>PROFICIENCY</span>
          <span>{skill.level}%</span>
        </div>
        <div className="h-1 w-full rounded-full bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: `${skill.level}%` } : {}}
            transition={{ delay: delay + 0.4, duration: 1.2, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(to right, ${skill.accent}80, ${skill.accent})`,
              boxShadow: `0 0 8px ${skill.accent}60`,
            }}
          />
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 relative z-10">
        {skill.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 rounded text-[10px] font-mono tracking-wider uppercase"
            style={{
              background: `${skill.accent}15`,
              color: `${skill.accent}CC`,
              border: `1px solid ${skill.accent}25`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/**
 * Mini progress bar for extra skills
 */
function ExtraSkillBar({ name, level, delay, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="flex justify-between text-xs font-mono mb-1.5">
        <span className="text-white/50 tracking-wider">{name}</span>
        <span className="text-purple-400">{level}%</span>
      </div>
      <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ delay: delay + 0.2, duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(to right, #8B5CF6, #06B6D4)' }}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef();
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="section-wrapper bg-void relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-4"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-purple-400 uppercase">03</span>
          <div className="w-12 h-px bg-purple-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase">Skills</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.5rem,7vw,5rem)] tracking-wide leading-none mb-4"
        >
          <span className="text-white">TOOLS OF THE</span>
          <br />
          <span className="gradient-text">CRAFT</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-body text-white/40 max-w-xl mb-16 text-sm"
        >
          Industry-standard tools mastered through years of professional production work.
        </motion.p>

        {/* Main 3 skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={0.2 + i * 0.15} inView={inView} />
          ))}
        </div>

        {/* Additional skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="glass-card rounded-xl p-8"
        >
          <h3 className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase mb-6">
            Additional Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {EXTRA_SKILLS.map((s, i) => (
              <ExtraSkillBar key={s.name} {...s} delay={0.8 + i * 0.08} inView={inView} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
