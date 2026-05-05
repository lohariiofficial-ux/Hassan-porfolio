'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/30 text-sm font-body">
          © 2024 Hassan Nasir. Crafted with passion.
        </p>
        <div className="flex items-center gap-2 text-xs font-mono text-white/20 tracking-widest uppercase">
          <span className="w-1 h-1 rounded-full bg-purple-500 animate-pulse" />
          After Effects · Premiere Pro · DaVinci Resolve
        </div>
      </div>
    </footer>
  );
}
