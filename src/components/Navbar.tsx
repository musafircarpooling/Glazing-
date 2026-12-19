import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, Phone } from 'lucide-react';
import { COMPANY, SERVICES } from '../data/company';

interface NavbarProps {
  onRequestQuote: (service?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

/** Morphing 3-bar hamburger to X icon matching the attached sample video */
function MorphingMenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block w-6 h-5">
      <motion.span
        animate={open ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 top-0 block h-[2px] w-6 rounded-full bg-white origin-center"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="absolute left-0 top-[9px] block h-[2px] w-6 rounded-full bg-white origin-center"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 bottom-0 block h-[2px] w-6 rounded-full bg-white origin-center"
      />
    </span>
  );
}

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const handleQuoteClick = (service?: string) => {
    setMenuOpen(false);
    onRequestQuote(service);
  };

  return (
    <>
      {/* Top deep midnight utility bar (solid color — zero fragile opacity modifiers) */}
      <div
        className="bg-[#041B33] text-white border-b border-white/10"
        style={{ backgroundColor: '#041B33' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs sm:text-[13px]">
          <div className="flex items-center gap-5 min-w-0">
            <a
              href={COMPANY.phonePrimaryHref}
              className="inline-flex items-center gap-1.5 font-mono tabular-nums text-white hover:text-[#E0A938] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#E0A938] shrink-0" />
              {COMPANY.phonePrimary}
            </a>
            <a
              href={COMPANY.phoneSecondaryHref}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono tabular-nums text-slate-200 hover:text-[#E0A938] transition-colors whitespace-nowrap"
            >
              {COMPANY.phoneSecondary}
            </a>
          </div>

          <div className="flex items-center gap-5 min-w-0">
            <span className="hidden lg:inline text-slate-300 whitespace-nowrap">
              {COMPANY.serviceArea} · Free quotations
            </span>
            <a
              href={COMPANY.emailHref}
              className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#E0A938] transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#E0A938] shrink-0" />
              <span className="truncate">{COMPANY.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky solid marine navy header (#063059) — bulletproof across all Tailwind & Netlify builds */}
      <header
        className="sticky top-0 z-40 bg-[#063059] border-b border-white/10 shadow-lg"
        style={{ backgroundColor: '#063059' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] md:h-[78px] flex items-center justify-between gap-8">
          {/* Zone 1: Uploaded HD transparent logo directly on #063059 */}
          <a
            href="#top"
            aria-label={COMPANY.name}
            className="inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A938] rounded-sm py-1"
          >
            <img
              src={COMPANY.logoWhite}
              alt={COMPANY.name}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.src.endsWith('.png')) {
                  img.src = COMPANY.logoWhiteFallback;
                }
              }}
              className="h-10 sm:h-11 md:h-[52px] w-auto object-contain block transition-opacity hover:opacity-90"
            />
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-white"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 text-white hover:text-[#E0A938] underline-offset-8 hover:underline decoration-[#E0A938] decoration-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A938] rounded-sm py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleQuoteClick()}
              className="whitespace-nowrap shrink-0 px-5 py-2.5 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#063059] focus-visible:ring-[#E0A938]"
            >
              Get a free quote
            </button>
          </div>

          {/* Mobile animated morphing menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A938]"
          >
            <MorphingMenuIcon open={menuOpen} />
          </button>
        </div>

        {/* Slide-down Solid Deep Navy Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden absolute inset-x-0 top-full bg-[#063059] border-t border-white/10 overflow-hidden shadow-2xl"
              style={{ backgroundColor: '#063059' }}
            >
              <nav
                aria-label="Mobile navigation"
                className="px-6 py-4 flex flex-col divide-y divide-white/10"
              >
                <motion.a
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04, duration: 0.25 }}
                  href="#top"
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-lg font-medium text-[#E0A938] hover:text-white transition-colors"
                >
                  Home
                </motion.a>

                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08, duration: 0.25 }}
                  className="py-1"
                >
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className="w-full py-2.5 flex items-center justify-between text-lg font-medium text-[#E0A938] hover:text-white transition-colors"
                  >
                    <span>Our Services</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden pl-4 pb-2 space-y-2"
                      >
                        {SERVICES.map((svc) => (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => handleQuoteClick(svc.title)}
                            className="block w-full text-left py-1.5 text-sm text-slate-100 hover:text-[#E0A938] transition-colors"
                          >
                            {svc.number}. {svc.title}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.a
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12, duration: 0.25 }}
                  href="#projects"
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-lg font-medium text-[#E0A938] hover:text-white transition-colors"
                >
                  Our Projects
                </motion.a>
                <motion.a
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.16, duration: 0.25 }}
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-lg font-medium text-[#E0A938] hover:text-white transition-colors"
                >
                  Contact
                </motion.a>
              </nav>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => handleQuoteClick()}
                  className="w-full py-3.5 px-4 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors shadow"
                >
                  Get a free quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
