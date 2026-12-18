import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { HeroCubeSection } from '../components/landing/HeroCubeSection';
import { RotatingDrumSection } from '../components/landing/RotatingDrumSection';
import { KeyMetricsSection } from '../components/landing/KeyMetricsSection';
import { SystemModulesSection } from '../components/landing/SystemModulesSection';
import { LimeFooter } from '../components/landing/LimeFooter';

export const LandingPage: React.FC = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <HeroCubeSection />
      <RotatingDrumSection />
      <KeyMetricsSection />
      <SystemModulesSection />
      <LimeFooter />
    </main>
  );
};
