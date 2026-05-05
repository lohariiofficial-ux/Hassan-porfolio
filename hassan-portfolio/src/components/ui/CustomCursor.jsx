'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * CustomCursor – replaces the default cursor on desktop with a cinematic
 * dot + trailing ring combo that reacts to hoverable elements.
 */
export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring follow for the outer ring
  const springX = useSpring(cursorX, { damping: 25, stiffness: 300 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 300 });

  useEffect(() => {
    // Only show on non-touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;
    setIsMobile(false);

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onEnter = () => setIsVisible(true);
    const onLeave = () => setIsVisible(false);

    // Detect hoverable elements for cursor expansion
    const onHoverStart = () => setIsHovering(true);
    const onHoverEnd   = () => setIsHovering(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);

    // Listen to interactive elements
    const interactives = document.querySelectorAll('a, button, [data-cursor-hover]');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onHoverStart);
      el.addEventListener('mouseleave', onHoverEnd);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onHoverStart);
        el.removeEventListener('mouseleave', onHoverEnd);
      });
    };
  }, []);

  if (isMobile) return null;

  return (
    <>
      {/* Inner dot – follows cursor exactly */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99999] rounded-full"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isVisible ? 1 : 0,
          width: 6,
          height: 6,
          backgroundColor: '#8B5CF6',
          boxShadow: '0 0 8px rgba(139,92,246,0.9)',
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer ring – spring-lagged */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99998] rounded-full border"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width:   isHovering ? 48 : 32,
          height:  isHovering ? 48 : 32,
          borderColor: isHovering ? 'rgba(6,182,212,0.8)' : 'rgba(139,92,246,0.5)',
          opacity: isVisible ? 1 : 0,
          boxShadow: isHovering
            ? '0 0 20px rgba(6,182,212,0.4)'
            : '0 0 10px rgba(139,92,246,0.2)',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      />
    </>
  );
}
