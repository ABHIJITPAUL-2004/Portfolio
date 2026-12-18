import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ReactLenis } from 'lenis/react';
import TrafficLightPreloader from './components/TrafficLightPreloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectShowcase from './components/ProjectShowcase';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Sync Lenis smooth scroll with GSAP ticker for butter-smooth ScrollTrigger
  useEffect(() => {
    const update = (time) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  // Lock body scroll while Traffic-Light Preloader is active
  useEffect(() => {
    if (!ready) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.lenis?.start();
      ScrollTrigger.refresh();
    }
  }, [ready]);

  const handleComplete = useCallback(() => {
    setReady(true);
  }, []);

  const handleNavigate = useCallback((href) => {
    if (lenisRef.current?.lenis) {
      lenisRef.current.lenis.scrollTo(href, { duration: 1.2 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.085, smoothWheel: true }}
    >
      <TrafficLightPreloader onComplete={handleComplete} />
      <div className="min-h-screen w-full bg-[#0b0d12] text-[#f3efe6] relative">
        <Navbar onNavigate={handleNavigate} />
        <main>
          <HeroSection ready={ready} />
          <ProjectShowcase />
          <ExperienceSection />
          <AchievementsSection />
          <CertificationsSection />
          <ContactSection />
        </main>
      </div>
    </ReactLenis>
  );
}
