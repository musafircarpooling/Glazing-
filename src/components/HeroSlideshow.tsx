import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, HardHat, Phone } from 'lucide-react';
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
  }, []);

  const current = HERO_SLIDES[slideIndex];

  return (
    <section className="relative bg-[#041B33] text-white overflow-hidden">
      {/* Continuously gliding & cross-fading full-bleed architectural slideshow (matched to attached video) */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={current.src}
            initial={{
              opacity: 0,
              scale: 1.04,
              x: current.panDirection === 'left' ? '2%' : '-2%',
            }}
            animate={{
              opacity: 1,
              scale: 1.12,
              x: current.panDirection === 'left' ? '-2.5%' : '2.5%',
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: 'easeInOut' },
              scale: { duration: 7.5, ease: 'linear' },
              x: { duration: 7.5, ease: 'linear' },
            }}
            className="absolute inset-0"
          >
            <ResilientImage
              src={current.src}
              alt={current.alt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured architectural contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041B33]/88 via-[#063059]/68 to-[#041B33]/58"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 blueprint-grid-dark opacity-60"
        />
      </div>

      {/* Hero foreground content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E0A938] tracking-wide mb-5"
            >
              <HardHat className="w-4 h-4 shrink-0" />
              London &amp; surrounding areas · Free quotations
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.35rem,4.7vw,4.1rem)] font-medium leading-[1.06] tracking-tight text-white max-w-3xl"
            >
              Transforming homes through quality glazing and construction
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-slate-100 max-w-xl"
            >
              With 12 years of industry experience behind our team, we deliver glazing,
              window, door and building work across London and surrounding areas.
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
                className="px-6 py-3.5 text-sm font-semibold text-white border border-white/45 hover:border-[#E0A938] hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                See our work
              </a>
              <a
                href={COMPANY.phonePrimaryHref}
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-mono font-medium text-blue-100 hover:text-[#E0A938] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E0A938]" />
                {COMPANY.phonePrimary}
              </a>
            </motion.div>
          </div>
        </div>

        {/* Slide caption + animated progress indicators */}
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === slideIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                  className="group relative h-2 rounded-full overflow-hidden bg-white/25 transition-all"
                  style={{ width: isActive ? 48 : 20 }}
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
            <AnimatePresence mode="wait">
              <motion.span
                key={current.caption}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="ml-2 text-xs font-medium text-slate-200 tracking-wide"
              >
                {current.caption}
              </motion.span>
            </AnimatePresence>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About Us"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-[#E0A938] transition-colors"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
