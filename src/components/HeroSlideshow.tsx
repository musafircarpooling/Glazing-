import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { COMPANY, HERO_SLIDES } from '../data/company';
import { ResilientImage } from './ResilientImage';

interface HeroSlideshowProps {
  onRequestQuote: () => void;
}

const SLIDE_DURATION_MS = 6500;

export function HeroSlideshow({ onRequestQuote }: HeroSlideshowProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [slideIndex]);

  // Preload subsequent lightweight WebP slides quietly after first frame paints
  useEffect(() => {
    const id = window.setTimeout(() => {
      HERO_SLIDES.slice(1).forEach((slide) => {
        const img = new Image();
        img.src = slide.src;
      });
    }, 600);
    return () => window.clearTimeout(id);
  }, []);

  const current = HERO_SLIDES[slideIndex];

  const goPrev = () =>
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="relative bg-[#041B33] text-white overflow-hidden"
      style={{ backgroundColor: '#041B33' }}
    >
      {/* Full-bleed HD London windows & doors slideshow with smooth glide & cross-fade */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={current.src}
            initial={{
              opacity: 0,
              scale: 1.03,
              x: current.panDirection === 'left' ? '1.5%' : '-1.5%',
            }}
            animate={{
              opacity: 1,
              scale: 1.09,
              x: current.panDirection === 'left' ? '-1.8%' : '1.8%',
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: 'easeInOut' },
              scale: { duration: 7.5, ease: 'linear' },
              x: { duration: 7.5, ease: 'linear' },
            }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={current.src}
              alt={current.alt}
              loading="eager"
              fetchPriority={slideIndex === 0 ? 'high' : 'auto'}
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Explicit RGBA directional scrim — guarantees crisp contrast over bright London skies & windows */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(102deg, rgba(4, 27, 51, 0.92) 0%, rgba(6, 48, 89, 0.78) 44%, rgba(4, 27, 51, 0.34) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(4, 27, 51, 0.85) 0%, rgba(4, 27, 51, 0) 100%)',
          }}
        />
      </div>

      {/* Desktop & Mobile Hero Composition */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14 min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(0.65rem,2.6vw,0.95rem)] font-bold text-[#E0A938] tracking-normal sm:tracking-wide whitespace-nowrap mb-5"
              style={{ textShadow: '0 1px 10px rgba(3, 18, 36, 0.5)' }}
            >
              Quality work <span className="text-white/70 font-normal px-1">|</span> Reliable Service <span className="text-white/70 font-normal px-1">|</span> Customer Satisfaction
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.35rem,4.6vw,4.05rem)] font-medium leading-[1.06] tracking-tight text-white max-w-2xl"
              style={{ textShadow: '0 2px 18px rgba(3, 18, 36, 0.45)' }}
            >
              Transforming homes through quality glazing and construction
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-slate-100 max-w-xl"
              style={{ textShadow: '0 1px 10px rgba(3, 18, 36, 0.4)' }}
            >
              With 12 years of industry experience behind our team, we deliver uPVC &amp;
              aluminium windows, bi-fold doors, composite entrances and building work
              across London and surrounding areas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-all shadow-lg hover:shadow-xl whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#063059] focus-visible:ring-[#E0A938]"
              >
                Get a free quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#projects"
                className="px-6 py-3.5 text-sm font-semibold text-white border border-white/50 hover:border-[#E0A938] hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                See our work
              </a>
              <a
                href={COMPANY.phonePrimaryHref}
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-mono font-semibold text-white hover:text-[#E0A938] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E0A938]" />
                {COMPANY.phonePrimary}
              </a>
            </motion.div>
          </div>

          {/* Right Desktop Slide Navigation Controls (keeps HD background completely open & unobstructed) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-end self-end">
            <div
              className="rounded-xl p-4 border border-white/20 backdrop-blur-md max-w-sm w-full shadow-2xl"
              style={{ backgroundColor: 'rgba(4, 27, 51, 0.72)' }}
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-semibold text-[#E0A938] uppercase tracking-wider">
                  Featured London Showcase
                </span>
                <span className="text-xs font-mono text-slate-200 tabular-nums">
                  0{slideIndex + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.caption}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="text-sm leading-snug text-white min-h-[40px]"
                >
                  {current.caption}
                </motion.p>
              </AnimatePresence>

              {/* Clickable HD slide thumbnails */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === slideIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`View ${slide.shortLabel}`}
                      className={`group relative aspect-[16/10] rounded overflow-hidden border-2 transition-all ${
                        isActive
                          ? 'border-[#E0A938] scale-[1.03]'
                          : 'border-white/20 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom slide progress bar + desktop arrows */}
        <div className="mt-10 pt-5 border-t border-white/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={slide.shortLabel}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.shortLabel}`}
                  className="relative h-1.5 rounded-full overflow-hidden transition-all shrink-0"
                  style={{
                    width: isActive ? 48 : 20,
                    backgroundColor: 'rgba(255, 255, 255, 0.30)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      key={`progress-${slideIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                      className="block h-full w-full bg-[#E0A938] origin-left"
                    />
                  )}
                </button>
              );
            })}
            <span className="ml-2 text-xs font-medium text-white truncate">
              {current.shortLabel}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous hero photo"
              className="w-9 h-9 rounded-full border border-white/30 hover:border-[#E0A938] hover:bg-white/10 text-white inline-flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next hero photo"
              className="w-9 h-9 rounded-full border border-white/30 hover:border-[#E0A938] hover:bg-white/10 text-white inline-flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
