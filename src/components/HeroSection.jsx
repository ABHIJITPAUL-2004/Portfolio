import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { HERO_MEDIA, PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const CURTAIN_STRIPS = 12;

export default function HeroSection({ ready }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const cvLayerRef = useRef(null);
  const stripRefs = useRef([]);
  const hintRef = useRef(null);

  // Subtle organic trail state (no React re-renders on mousemove!)
  const pointer = useRef({ x: 50, y: 42, tx: 50, ty: 42, active: false, radius: 0, tr: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro reveal once preloader completes
      if (ready) {
        gsap.fromTo(
          titleRef.current,
          { yPercent: 18, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out' }
        );
        gsap.fromTo(
          portraitWrapRef.current,
          { y: 50, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 1.15, ease: 'power3.out', delay: 0.1 }
        );
        gsap.fromTo(
          '.hero-meta-reveal',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.35 }
        );
      }

      // Scroll-linked parallax for PAUL word & portrait
      gsap.to(titleRef.current, {
        yPercent: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(portraitWrapRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Sheer curtain strips gently part outward on scroll
      stripRefs.current.forEach((strip, i) => {
        if (!strip) return;
        const center = (CURTAIN_STRIPS - 1) / 2;
        const dir = i - center;
        gsap.to(strip, {
          xPercent: dir * 6,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom 25%',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Smooth RAF loop for liquid CV mask + sheer curtain mouse ripple
  useEffect(() => {
    const quickStrips = stripRefs.current.map((el) =>
      el ? gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }) : null
    );
    const quickSkew = stripRefs.current.map((el) =>
      el ? gsap.quickTo(el, 'skewX', { duration: 0.85, ease: 'power3.out' }) : null
    );

    const animate = () => {
      const p = pointer.current;
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      p.radius += (p.tr - p.radius) * 0.12;

      if (cvLayerRef.current) {
        const r = p.radius;
        if (r > 0.5) {
          // Organic soft-edge liquid reveal circle over the pixel-aligned CV wireframe portrait
          cvLayerRef.current.style.clipPath = `circle(${r.toFixed(1)}% at ${p.x.toFixed(2)}% ${p.y.toFixed(2)}%)`;
          cvLayerRef.current.style.opacity = '1';
        } else {
          cvLayerRef.current.style.clipPath = `circle(0% at ${p.x.toFixed(2)}% ${p.y.toFixed(2)}%)`;
          cvLayerRef.current.style.opacity = '0';
        }
      }

      rafRef.current = window.requestAnimationFrame(animate);
    };
    rafRef.current = window.requestAnimationFrame(animate);

    const handleMove = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width; // 0..1

      // Drive sheer curtain strips away from cursor like brushing a silk curtain
      quickStrips.forEach((fn, i) => {
        if (!fn) return;
        const stripCenter = (i + 0.5) / CURTAIN_STRIPS;
        const dist = stripCenter - nx;
        const influence = Math.max(0, 1 - Math.abs(dist) * 3.1);
        const push = Math.sign(dist || 1) * influence * 28;
        fn(push);
        quickSkew[i]?.(dist * influence * -5.5);
      });

      // Update liquid mask relative to portrait container
      if (portraitWrapRef.current) {
        const pr = portraitWrapRef.current.getBoundingClientRect();
        const inside =
          e.clientX >= pr.left - 80 &&
          e.clientX <= pr.right + 80 &&
          e.clientY >= pr.top - 40 &&
          e.clientY <= pr.bottom + 40;
        if (inside) {
          pointer.current.tx = ((e.clientX - pr.left) / pr.width) * 100;
          pointer.current.ty = ((e.clientY - pr.top) / pr.height) * 100;
          pointer.current.tr = 28;
          if (hintRef.current) {
            hintRef.current.style.opacity = '0';
          }
        } else {
          pointer.current.tr = 0;
        }
      }
    };

    const handleLeave = () => {
      pointer.current.tr = 0;
      quickStrips.forEach((fn) => fn?.(0));
      quickSkew.forEach((fn) => fn?.(0));
    };

    const el = sectionRef.current;
    el?.addEventListener('pointermove', handleMove, { passive: true });
    el?.addEventListener('pointerleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafRef.current);
      el?.removeEventListener('pointermove', handleMove);
      el?.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full bg-[#f3efe6] text-[#0b0d12] overflow-hidden flex flex-col justify-between pt-20"
    >
      {/* Subtle paper grain & architectural grid */}
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />
      <div className="absolute inset-0 grain-light pointer-events-none" />

      {/* Sheer curtain strips (desktop mouse movement ripple) */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute inset-0 pointer-events-none z-[5]"
      >
        {Array.from({ length: CURTAIN_STRIPS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              stripRefs.current[i] = el;
            }}
            className="flex-1 h-full border-r border-[#0b0d12]/[0.045] bg-gradient-to-b from-white/15 via-transparent to-[#0b0d12]/[0.03] will-change-transform"
          />
        ))}
      </div>

      {/* GIANT "PAUL" DISPLAY WORD behind the suit portrait cutout */}
      <div className="absolute inset-x-0 top-[22%] sm:top-[16%] md:top-[14%] z-[10] flex items-center justify-center pointer-events-none select-none px-2">
        <h1
          ref={titleRef}
          className="font-display font-extrabold uppercase text-[#0b0d12] text-[clamp(5.8rem,26vw,23rem)] leading-[0.82] tracking-[-0.06em] whitespace-nowrap will-change-transform"
        >
          {PROFILE.displayWord}
        </h1>
      </div>

      {/* CENTERED FRONT-FACING CHEST-UP PORTRAIT + PIXEL-ALIGNED CV LIQUID REVEAL */}
      <div className="relative z-[20] flex-1 flex items-end justify-center pointer-events-none">
        <div
          ref={portraitWrapRef}
          className="relative w-[min(86vw,500px)] sm:w-[min(68vw,560px)] md:w-[min(52vw,600px)] aspect-[3/4] max-h-[78svh] flex items-end justify-center will-change-transform"
        >
          {/* Base crisp tailored suit portrait (background removed cleanly!) */}
          <img
            src={HERO_MEDIA.suitCutout}
            alt="Abhijit Paul wearing a tailored dark suit"
            onError={(e) => {
              e.currentTarget.src = HERO_MEDIA.suitFallback;
            }}
            className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_55px_rgba(11,13,18,0.18)] select-none"
            draggable={false}
          />

          {/* Pixel-aligned Computer Vision wireframe overlay revealed by liquid cursor mask */}
          <img
            ref={cvLayerRef}
            src={HERO_MEDIA.cvCutout}
            alt=""
            aria-hidden="true"
            onError={(e) => {
              e.currentTarget.src = HERO_MEDIA.cvFallback;
            }}
            style={{ clipPath: 'circle(0% at 50% 42%)', opacity: 0 }}
            className="absolute inset-0 w-full h-full object-contain object-bottom select-none pointer-events-none will-change-[clip-path,opacity]"
            draggable={false}
          />

          {/* Subtle interactive cue pill */}
          <div
            ref={hintRef}
            className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2 rounded-full bg-[#0b0d12]/85 backdrop-blur-md text-[#f3efe6] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-opacity duration-500 shadow-lg"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-pulse" />
            Move cursor over portrait
          </div>
        </div>
      </div>

      {/* Bottom minimalist bar */}
      <div className="relative z-[30] max-w-7xl w-full mx-auto px-5 sm:px-10 pb-6 pt-3 flex items-end justify-between gap-4">
        <div className="hero-meta-reveal max-w-sm">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1d4ed8] font-medium mb-1">
            {PROFILE.firstName} {PROFILE.lastName}
          </p>
          <p className="text-xs sm:text-sm text-[#0b0d12]/75 leading-relaxed">
            {PROFILE.tagline} — {PROFILE.university} ({PROFILE.cgpa} CGPA).
          </p>
        </div>

        <a
          href="#work"
          className="hero-meta-reveal hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0b0d12]/70 hover:text-[#1d4ed8] transition-colors"
        >
          Scroll Work
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
