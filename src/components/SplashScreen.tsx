import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPANY } from '../data/company';

interface SplashScreenProps {
  onComplete?: () => void;
}

const MIN_DURATION_MS = 1850;

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const finishedRef = useRef(false);

  // Lock background scroll while splash screen is visible
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Smooth progress synchronized with actual document, font, and logo readiness
  useEffect(() => {
    let rafId = 0;
    let doneTimer = 0;
    let documentLoaded = document.readyState === 'complete';
    let fontsLoaded = false;
    let logoLoaded = false;

    const markFontReady = () => {
      fontsLoaded = true;
    };
    const markLogoReady = () => {
      logoLoaded = true;
    };

    const onWindowLoad = () => {
      documentLoaded = true;
    };

    if (!documentLoaded) {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    if (document.fonts?.ready) {
      void document.fonts.ready.then(markFontReady).catch(markFontReady);
    } else {
      fontsLoaded = true;
    }

    const preloadLogo = new Image();
    preloadLogo.onload = markLogoReady;
    preloadLogo.onerror = markLogoReady;
    preloadLogo.src = COMPANY.logoWhite;

    // Fallback safety cap so slow networks never stall the splash screen
    const safetyTimer = window.setTimeout(() => {
      documentLoaded = true;
      fontsLoaded = true;
      logoLoaded = true;
    }, 3400);

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / MIN_DURATION_MS);

      // Ease-out progress curve driven by elapsed time
      const easedTime = 1 - Math.pow(1 - timeRatio, 2.35);

      const assetsReady = documentLoaded && fontsLoaded && logoLoaded;
      const readinessRatio =
        (documentLoaded ? 0.4 : 0.15) +
        (fontsLoaded ? 0.25 : 0.08) +
        (logoLoaded ? 0.35 : 0.12);

      // While assets are still loading, gently approach 92%; once ready, glide to 100%
      const target = assetsReady
        ? Math.min(100, Math.round(easedTime * 100))
        : Math.min(92, Math.round(Math.min(easedTime, readinessRatio) * 100));

      setProgress((prev) => (target > prev ? target : prev));

      if (assetsReady && timeRatio >= 1 && !finishedRef.current) {
        finishedRef.current = true;
        setProgress(100);
        setIsReady(true);
        doneTimer = window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 280);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener('load', onWindowLoad);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="lgc-splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading London Glazing and Construction"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, #08396A 0%, #052647 48%, #031528 100%)',
          }}
        >
          {/* Subtle architectural blueprint grid backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 blueprint-grid-dark opacity-50 pointer-events-none"
          />

          {/* Soft golden ambient glow behind the metallic logo */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0.18, 0.38, 0.28], scale: [0.9, 1.08, 1] }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute w-[340px] h-[220px] sm:w-[520px] sm:h-[300px] rounded-full blur-3xl pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(224, 169, 56, 0.42) 0%, rgba(21, 73, 159, 0.16) 55%, rgba(4, 27, 51, 0) 100%)',
            }}
          />

          {/* Architectural corner frame ticks */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-5 sm:inset-8 pointer-events-none"
          >
            <span className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-[#E0A938]/55" />
            <span className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-[#E0A938]/55" />
            <span className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-[#E0A938]/55" />
            <span className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-[#E0A938]/55" />
          </motion.div>

          {/* Center Brand Stage */}
          <div className="relative z-10 flex flex-col items-center max-w-md w-full">
            {/* Logo with subtle glass sheen sweep */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden px-3 py-2"
            >
              <img
                src={COMPANY.logoWhite}
                alt={COMPANY.name}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.src.endsWith('.png')) {
                    img.src = COMPANY.logoWhiteFallback;
                  }
                }}
                className="w-[240px] sm:w-[310px] h-auto object-contain block drop-shadow-[0_12px_30px_rgba(2,12,24,0.65)]"
                draggable={false}
              />

              {/* Diagonal glass sheen sweeping across the logo */}
              <motion.span
                aria-hidden="true"
                initial={{ x: '-130%', opacity: 0 }}
                animate={{ x: '220%', opacity: [0, 0.75, 0] }}
                transition={{
                  duration: 1.05,
                  delay: 0.42,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute inset-y-0 -left-10 w-24 -skew-x-12"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.42) 50%, rgba(255,255,255,0) 100%)',
                }}
              />
            </motion.div>

            {/* Hairline expanding gold divider */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 h-px w-48 sm:w-64 origin-center"
              style={{
                background:
                  'linear-gradient(90deg, rgba(224,169,56,0) 0%, rgba(224,169,56,0.9) 50%, rgba(224,169,56,0) 100%)',
              }}
            />

            {/* Single-row tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3.5 text-[clamp(0.62rem,2.4vw,0.82rem)] font-semibold tracking-wide text-[#E0A938] whitespace-nowrap text-center"
            >
              Quality work <span className="text-white/50 font-normal px-1">|</span> Reliable Service <span className="text-white/50 font-normal px-1">|</span> Customer Satisfaction
            </motion.p>

            {/* Loading Progress Track & Percentage */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 w-full max-w-[260px] sm:max-w-[300px]"
            >
              <div className="relative h-[4px] w-full rounded-full bg-white/12 overflow-hidden">
                <div
                  className="h-full rounded-full transition-[width] duration-75 ease-out relative overflow-hidden"
                  style={{
                    width: `${progress}%`,
                    background:
                      'linear-gradient(90deg, #C99226 0%, #E0A938 60%, #F7D77A 100%)',
                    boxShadow: '0 0 12px rgba(224, 169, 56, 0.65)',
                  }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono tracking-wider uppercase text-slate-300/90 tabular-nums">
                <span>{isReady ? 'Welcome' : 'Loading'}</span>
                <span className="text-[#E0A938] font-semibold">{progress}%</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
