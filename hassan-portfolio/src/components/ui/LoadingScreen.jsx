'use client';

import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-void flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="font-display text-4xl tracking-widest gradient-text mb-4">HN</div>
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto animate-pulse" />
      </motion.div>
    </div>
  );
}
