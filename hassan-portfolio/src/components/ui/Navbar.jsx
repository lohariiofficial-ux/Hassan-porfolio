'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home',      href: '#hero' },
  { label: 'About',     href: '#about' },
  { label: 'Skills',    href: '#skills' },
  { label: 'Work',      href: '#portfolio' },
  { label: 'Showcase',  href: '#showcase' },
  { label: 'Contact',   href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sections = NAV_LINKS.map(l => l.href.replace('#', ''));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled
            ? 'glass-card border-b border-white/5 py-3'
            : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo('#hero')}
            className="group flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-xs font-display font-bold text-white glow-purple">
              HN
            </div>
            <span className="font-display text-xl tracking-widest text-white/90 group-hover:text-white transition-colors">
              HASSAN NASIR
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = activeSection === href.replace('#', '');
              return (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="relative text-sm font-body font-medium tracking-wider uppercase transition-colors duration-200 group"
                  style={{
                    color: isActive ? 'var(--neon-cyan)' : 'rgba(255,255,255,0.6)',
                  }}
                >
                  {label}
                  <span
                    className="absolute -bottom-1 left-0 h-px bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300"
                    style={{ width: isActive ? '100%' : '0%' }}
                  />
                </button>
              );
            })}

            {/* CTA */}
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-neon px-5 py-2 rounded text-sm font-body font-semibold tracking-wider uppercase neon-border bg-white/5 text-white hover:bg-white/10 transition-all"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                className="block h-0.5 bg-white rounded-full"
                animate={{
                  width: i === 1 ? (menuOpen ? '16px' : '24px') : '24px',
                  rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
                  y:      menuOpen && i === 0 ? 8   : menuOpen && i === 2 ? -8  : 0,
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
                transition={{ duration: 0.2 }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-[999] glass-card border-b border-white/5 px-6 py-6 flex flex-col gap-4 md:hidden"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="text-left text-base font-body font-medium text-white/70 hover:text-white uppercase tracking-widest transition-colors py-2 border-b border-white/5"
              >
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
