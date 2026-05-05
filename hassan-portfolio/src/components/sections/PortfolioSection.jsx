'use client';

import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const CATEGORIES = ['All', 'Commercial', 'Cinematic', 'Reels', 'Music Video'];

const PROJECTS = [
  {
    id: 1,
    title: 'Brand Story',
    client: 'TechCorp Global',
    category: 'Commercial',
    duration: '2:45',
    tools: ['After Effects', 'Premiere Pro'],
    description: 'A high-impact brand identity video blending motion typography with product reveals. Built for TV broadcast and digital campaigns.',
    thumb: null,
    accent: '#8B5CF6',
    year: '2024',
  },
  {
    id: 2,
    title: 'Golden Hour',
    client: 'Personal Project',
    category: 'Cinematic',
    duration: '4:12',
    tools: ['DaVinci Resolve', 'Premiere Pro'],
    description: 'A cinematic short film exploring urban solitude. Teal-orange color grade with anamorphic lens flares.',
    thumb: null,
    accent: '#F97316',
    year: '2024',
  },
  {
    id: 3,
    title: 'Product Launch',
    client: 'AudioTech Co.',
    category: 'Commercial',
    duration: '1:30',
    tools: ['After Effects', 'Premiere Pro'],
    description: 'Premium headphone launch video. Particle-driven logo reveal, 3D product animation, and immersive sound design.',
    thumb: null,
    accent: '#06B6D4',
    year: '2023',
  },
  {
    id: 4,
    title: 'Neon Pulse',
    client: 'DJ Karim',
    category: 'Music Video',
    duration: '3:28',
    tools: ['After Effects', 'DaVinci Resolve'],
    description: 'Neon-soaked music video with reactive audio visualizers and glitch effects sync to the beat.',
    thumb: null,
    accent: '#EC4899',
    year: '2024',
  },
  {
    id: 5,
    title: 'Social Reel Pack',
    client: 'FitLife Brand',
    category: 'Reels',
    duration: '0:30',
    tools: ['Premiere Pro'],
    description: '10-piece Instagram reels package. Kinetic text, bold colour pops, and on-trend transitions built for maximum engagement.',
    thumb: null,
    accent: '#10B981',
    year: '2023',
  },
  {
    id: 6,
    title: 'Desert Epic',
    client: 'Film Festival Submission',
    category: 'Cinematic',
    duration: '6:00',
    tools: ['DaVinci Resolve', 'After Effects'],
    description: 'Award-nominated short film with advanced color grading. Bleach bypass look with custom LUT development.',
    thumb: null,
    accent: '#F59E0B',
    year: '2023',
  },
];

/**
 * Placeholder thumbnail (gradient + play icon)
 */
function ProjectThumbnail({ accent, title }) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${accent}20 0%, #000 50%, ${accent}10 100%)`,
      }}
    >
      {/* Grid lines */}
      {Array.from({ length: 5 }, (_, i) => (
        <div key={`v-${i}`} className="absolute top-0 bottom-0 w-px opacity-5"
          style={{ left: `${20 * (i + 1)}%`, background: '#fff' }} />
      ))}
      {Array.from({ length: 3 }, (_, i) => (
        <div key={`h-${i}`} className="absolute left-0 right-0 h-px opacity-5"
          style={{ top: `${25 * (i + 1)}%`, background: '#fff' }} />
      ))}

      {/* Title watermark */}
      <span
        className="font-display text-5xl tracking-widest opacity-10 select-none"
        style={{ color: accent }}
      >
        {title.split(' ').map(w => w[0]).join('')}
      </span>

      {/* Play button */}
      <div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            background: `${accent}40`,
            border: `1px solid ${accent}80`,
            boxShadow: `0 0 30px ${accent}40`,
          }}
        >
          <svg className="w-5 h-5 ml-1" fill={accent} viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Project card in the grid
 */
function ProjectCard({ project, onClick, delay, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onClick(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
      className="group relative cursor-none rounded-xl overflow-hidden bg-surface border border-white/5 transition-all duration-500"
      style={{
        boxShadow: hovered ? `0 20px 60px ${project.accent}25, 0 0 0 1px ${project.accent}30` : 'none',
      }}
    >
      {/* Thumbnail area */}
      <div className="relative aspect-video overflow-hidden">
        <ProjectThumbnail accent={project.accent} title={project.title} />

        {/* Hover scale overlay */}
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />

        {/* Category badge */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className="px-2 py-1 rounded text-[10px] font-mono tracking-wider uppercase"
            style={{
              background: `${project.accent}25`,
              color: project.accent,
              border: `1px solid ${project.accent}40`,
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Duration badge */}
        <div className="absolute top-3 right-3 z-10">
          <span className="px-2 py-1 rounded text-[10px] font-mono text-white/50 bg-black/60 border border-white/10">
            {project.duration}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-body font-semibold text-white tracking-wide">{project.title}</h3>
            <p className="font-mono text-xs text-white/30 tracking-wider mt-0.5">{project.client}</p>
          </div>
          <span className="font-mono text-xs text-white/20">{project.year}</span>
        </div>

        <p className="font-body text-xs text-white/40 leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {project.tools.slice(0, 2).map(tool => (
              <span key={tool} className="text-[10px] font-mono text-white/30 tracking-wider">
                {tool.split(' ')[1] || tool.split(' ')[0]}
              </span>
            ))}
          </div>
          <motion.span
            animate={{ x: hovered ? 4 : 0 }}
            className="text-xs font-mono tracking-wider"
            style={{ color: project.accent }}
          >
            View →
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Modal for project details
 */
function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9000] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-3xl glass-card rounded-2xl overflow-hidden"
        style={{ border: `1px solid ${project.accent}30` }}
      >
        {/* Video area */}
        <div
          className="relative aspect-video flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${project.accent}15, #000)` }}
        >
          <ProjectThumbnail accent={project.accent} title={project.title} />
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: `${project.accent}30`,
                border: `1px solid ${project.accent}60`,
                boxShadow: `0 0 40px ${project.accent}40`,
              }}
            >
              <svg className="w-7 h-7 ml-1.5" fill={project.accent} viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs text-white/30 tracking-widest">
            VIDEO PREVIEW AVAILABLE ON REQUEST
          </p>
        </div>

        {/* Info */}
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="font-mono text-xs tracking-widest uppercase mb-2 block"
                style={{ color: project.accent }}>
                {project.category}
              </span>
              <h2 className="font-display text-3xl tracking-wide text-white">{project.title}</h2>
              <p className="font-mono text-sm text-white/40 mt-1">{project.client} · {project.year}</p>
            </div>
            <button
              onClick={onClose}
              data-cursor-hover
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all cursor-none"
            >
              ✕
            </button>
          </div>

          <p className="font-body text-white/60 leading-relaxed mb-6 text-sm">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            {project.tools.map(tool => (
              <span
                key={tool}
                className="px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider"
                style={{
                  background: `${project.accent}15`,
                  color: project.accent,
                  border: `1px solid ${project.accent}30`,
                }}
              >
                {tool}
              </span>
            ))}
            <span className="px-3 py-1.5 rounded-lg text-xs font-mono text-white/30 border border-white/10">
              Duration: {project.duration}
            </span>
          </div>

          <button
            data-cursor-hover
            className="btn-neon w-full py-4 rounded-lg font-body font-semibold text-sm tracking-[0.15em] uppercase text-white cursor-none transition-all"
            style={{
              background: `linear-gradient(135deg, ${project.accent}30, ${project.accent}15)`,
              border: `1px solid ${project.accent}50`,
              boxShadow: `0 0 20px ${project.accent}20`,
            }}
          >
            Request Full Video
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const sectionRef = useRef();
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="section-wrapper bg-deep relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-4 mb-4"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-purple-400 uppercase">04</span>
          <div className="w-12 h-px bg-purple-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase">Portfolio</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(2.5rem,7vw,5rem)] tracking-wide leading-none mb-12"
        >
          <span className="text-white">SELECTED</span>
          <br />
          <span className="gradient-text">WORK</span>
        </motion.h2>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap gap-3 mb-10"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-cursor-hover
              className="px-4 py-2 rounded-lg text-xs font-mono tracking-widest uppercase transition-all duration-300 cursor-none"
              style={{
                background: activeCategory === cat ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.03)',
                color: activeCategory === cat ? '#8B5CF6' : 'rgba(255,255,255,0.4)',
                border: activeCategory === cat ? '1px solid rgba(139,92,246,0.5)' : '1px solid rgba(255,255,255,0.07)',
                boxShadow: activeCategory === cat ? '0 0 16px rgba(139,92,246,0.2)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={setSelectedProject}
                delay={i * 0.08}
                inView={inView}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
