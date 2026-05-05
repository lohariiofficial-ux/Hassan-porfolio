'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Navbar from '@/components/ui/Navbar';
import CustomCursor from '@/components/ui/CustomCursor';
import LoadingScreen from '@/components/ui/LoadingScreen';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import ShowcaseSection from '@/components/sections/ShowcaseSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/ui/Footer';

// Heavy 3D components lazy-loaded
const ParticleBackground = dynamic(() => import('@/components/three/ParticleBackground'), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  return (
    <>
      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Persistent ambient particle background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ParticleBackground />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <PortfolioSection />
        <ShowcaseSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
