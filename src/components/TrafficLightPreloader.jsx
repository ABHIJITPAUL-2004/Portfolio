import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PRELOAD_ASSETS } from '../data/portfolio';

/**
 * Goal-Gradient Traffic-Light Preloader
 *
 * Tracks every image in PRELOAD_ASSETS + web fonts.
 * Scales automatically whenever more assets are added to `portfolio.js`.
 *
 * Sequence:
 *   RED (0–35%)    -> Initializing / connecting assets
 *   YELLOW (36–99%) -> Actively loading assets (holds here if slow > 2–3s)
 *   GREEN (100%)   -> All ready -> crisp curtain lift into the PAUL hero
 */
export default function TrafficLightPreloader({ onComplete }) {
  const overlayRef = useRef(null);
  const completedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [phase, setPhase] = useState('red'); // 'red' | 'yellow' | 'green'
  const [statusText, setStatusText] = useState('INITIALIZING SYSTEMS');
  const [hidden, setHidden] = useState(false);

  const totalAssets = PRELOAD_ASSETS.length + 1; // +1 for document.fonts.ready

  useEffect(() => {
    let mounted = true;
    let realLoaded = 0;
    let displayedProgress = 0;
    let assetsFinished = false;
    const startTime = performance.now();

    // Minimum cinematic floor so RED -> YELLOW -> GREEN always reads crisply
    // (and holds naturally on YELLOW if actual network load takes > 2–3s!)
    const MIN_RED_MS = 650;
    const MIN_YELLOW_MS = 1450;
    const SAFETY_TIMEOUT_MS = 9500;

    const finishOnce = () => {
      if (completedRef.current || !mounted) return;
      completedRef.current = true;
      setProgress(100);
      setLoadedCount(totalAssets);
      setPhase('green');
      setStatusText('ALL ASSETS READY · GO');

      window.setTimeout(() => {
        if (!mounted || !overlayRef.current) {
          onComplete?.();
          return;
        }
        gsap.to(overlayRef.current, {
          yPercent: -102,
          duration: 0.9,
          ease: 'power4.inOut',
          onComplete: () => {
            setHidden(true);
            onComplete?.();
          },
        });
      }, 520);
    };

    const bumpLoaded = () => {
      if (!mounted) return;
      realLoaded += 1;
      setLoadedCount(Math.min(realLoaded, totalAssets));
      if (realLoaded >= totalAssets) {
        assetsFinished = true;
      }
    };

    // Preload every image in manifest
    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      img.onload = bumpLoaded;
      img.onerror = bumpLoaded;
      img.src = src;
    });

    // Track web fonts too
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(bumpLoaded).catch(bumpLoaded);
    } else {
      bumpLoaded();
    }

    // Smooth visual progression loop synced to real asset ratio + signal gates
    const interval = window.setInterval(() => {
      if (!mounted) return;
      const elapsed = performance.now() - startTime;
      const realRatio = realLoaded / totalAssets;
      const target = assetsFinished
        ? 100
        : Math.min(96, Math.round(realRatio * 100));

      // Smoothly ease displayed percentage toward target
      if (displayedProgress < target) {
        displayedProgress = Math.min(target, displayedProgress + (assetsFinished ? 6 : 2.5));
      } else if (!assetsFinished && elapsed > 300 && displayedProgress < 28) {
        // Gentle motion while waiting for first bytes
        displayedProgress = Math.min(28, displayedProgress + 0.8);
      }

      const rounded = Math.round(displayedProgress);
      setProgress(rounded);

      if (elapsed < MIN_RED_MS || rounded < 34) {
        setPhase('red');
        setStatusText(
          elapsed > 2500
            ? 'SLOW CONNECTION · HOLDING RED'
            : 'STOP · INITIALIZING ASSETS'
        );
      } else if (elapsed < MIN_YELLOW_MS || !assetsFinished) {
        setPhase('yellow');
        setStatusText(
          elapsed > 3000
            ? `LOADING HIGH-RES MEDIA (${realLoaded}/${totalAssets})`
            : 'STANDBY · BUFFERING VISUALS'
        );
      } else if (assetsFinished && elapsed >= MIN_YELLOW_MS) {
        window.clearInterval(interval);
        finishOnce();
      }

      if (elapsed >= SAFETY_TIMEOUT_MS) {
        window.clearInterval(interval);
        finishOnce();
      }
    }, 45);

    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, [onComplete, totalAssets]);

  if (hidden) return null;

  const isRed = phase === 'red';
  const isYellow = phase === 'yellow';
  const isGreen = phase === 'green';

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio assets"
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#090b10] text-[#f3efe6] select-none overflow-hidden"
    >
      {/* Subtle architectural background & grain */}
      <div className="absolute inset-0 bg-grid-dark opacity-70 pointer-events-none" />
      <div className="absolute inset-0 grain-overlay pointer-events-none" />
      <div
        className="absolute w-[520px] h-[520px] rounded-full blur-[130px] transition-colors duration-700 pointer-events-none opacity-30"
        style={{
          background: isGreen
            ? '#22c55e'
            : isYellow
              ? '#facc15'
              : '#ef4444',
        }}
      />

      {/* Top micro metadata */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#f3efe6]/50">
        <span>AP. / PAUL</span>
        <span>
          {String(loadedCount).padStart(2, '0')} / {String(totalAssets).padStart(2, '0')} ASSETS
        </span>
      </div>

      {/* Main Traffic Light Housing */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className="relative p-4 sm:p-5 rounded-[36px] bg-gradient-to-b from-[#171b24] to-[#0d1016] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)]">
          {/* Housing top cap */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/10" />

          <div className="flex flex-col gap-4 sm:gap-5">
            {/* RED */}
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#090b0f] p-1.5 border border-white/10 shadow-inner">
              <div
                className={`w-full h-full rounded-full transition-all duration-300 ${
                  isRed
                    ? 'signal-active bg-gradient-to-br from-[#ff6b6b] via-[#ef4444] to-[#991b1b] shadow-[0_0_28px_rgba(239,68,68,0.85),0_0_65px_rgba(239,68,68,0.45)]'
                    : 'bg-[#2a1214]/70 opacity-40'
                }`}
              />
              {/* Lens hood glint */}
              <div className="absolute top-2.5 left-3 w-5 h-2 rounded-full bg-white/25 blur-[2px] -rotate-12 pointer-events-none" />
            </div>

            {/* YELLOW */}
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#090b0f] p-1.5 border border-white/10 shadow-inner">
              <div
                className={`w-full h-full rounded-full transition-all duration-300 ${
                  isYellow
                    ? 'signal-active bg-gradient-to-br from-[#fef08a] via-[#facc15] to-[#b45309] shadow-[0_0_28px_rgba(250,204,21,0.85),0_0_65px_rgba(250,204,21,0.45)]'
                    : 'bg-[#2c250e]/70 opacity-40'
                }`}
              />
              <div className="absolute top-2.5 left-3 w-5 h-2 rounded-full bg-white/25 blur-[2px] -rotate-12 pointer-events-none" />
            </div>

            {/* GREEN */}
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#090b0f] p-1.5 border border-white/10 shadow-inner">
              <div
                className={`w-full h-full rounded-full transition-all duration-300 ${
                  isGreen
                    ? 'signal-active bg-gradient-to-br from-[#86efac] via-[#22c55e] to-[#15803d] shadow-[0_0_32px_rgba(34,197,94,0.9),0_0_75px_rgba(34,197,94,0.5)]'
                    : 'bg-[#0e2618]/70 opacity-40'
                }`}
              />
              <div className="absolute top-2.5 left-3 w-5 h-2 rounded-full bg-white/25 blur-[2px] -rotate-12 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Status label & subtle bar */}
        <div className="flex flex-col items-center gap-3 w-64 sm:w-72">
          <div className="w-full h-[2px] bg-white/10 overflow-hidden rounded-full">
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${progress}%`,
                backgroundColor: isGreen
                  ? '#22c55e'
                  : isYellow
                    ? '#facc15'
                    : '#ef4444',
              }}
            />
          </div>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#f3efe6]/70 text-center">
            {statusText}
          </p>
        </div>
      </div>

      {/* Bottom big percentage counter */}
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
        <div className="font-display font-extrabold text-5xl sm:text-7xl leading-none tracking-tighter tabular-nums">
          {progress}
          <span className="text-xl sm:text-2xl text-[#f3efe6]/40 ml-1">%</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/40 hidden sm:block">
          RED → YELLOW → GREEN
        </span>
      </div>
    </div>
  );
}
