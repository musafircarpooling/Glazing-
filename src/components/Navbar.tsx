import { useEffect, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
  Compass,
  FileText,
  HelpCircle,
  Home,
  Images,
  Info,
  Mail,
  MapPin,
  MessageSquareQuote,
  Phone,
  Wrench,
  X,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/company';

interface NavbarProps {
  onRequestQuote: (service?: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  desktop?: boolean;
}

const ALL_SECTIONS: MenuItem[] = [
  { id: 'top', label: 'Home', href: '#top', icon: Home },
  { id: 'about', label: 'About Us', href: '#about', icon: Info, desktop: true },
  { id: 'services', label: 'Our Services', href: '#services', icon: Wrench, desktop: true },
  { id: 'projects', label: 'Our Projects', href: '#projects', icon: Images, desktop: true },
  { id: 'process', label: 'How We Work', href: '#process', icon: Compass, desktop: true },
  { id: 'reviews', label: 'Customer Reviews', href: '#reviews', icon: MessageSquareQuote },
  { id: 'faq', label: 'Common Questions (FAQ)', href: '#faq', icon: HelpCircle, desktop: true },
  { id: 'quote', label: 'Free Quote', href: '#quote', icon: FileText },
  { id: 'contact', label: 'Contact & Map', href: '#contact', icon: MapPin, desktop: true },
];

const DESKTOP_LINKS = ALL_SECTIONS.filter((item) => item.desktop);

/** Morphing 3-bar hamburger to X icon */
function MorphingMenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block w-6 h-5 shrink-0">
      <motion.span
        animate={open ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 top-0 block h-[2px] w-6 rounded-full bg-white origin-center"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="absolute left-0 top-[9px] block h-[2px] w-6 rounded-full bg-white origin-center"
      />
      <motion.span
        animate={open ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 bottom-0 block h-[2px] w-6 rounded-full bg-white origin-center"
      />
    </span>
  );
}

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  // Lock background scroll & close on Escape while side menu tray is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  // Track active section while scrolling so menu highlights match what is on screen
  useEffect(() => {
    const ids = ALL_SECTIONS.map((s) => s.id).filter((id) => id !== 'top');
    const handleScroll = () => {
      if (window.scrollY < 180) {
        setActiveSection('top');
        return;
      }
      const probeY = 140;
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /** Close drawer cleanly, restore scroll lock, then scroll precisely below sticky header */
  const navigateToSection = (sectionId: string) => {
    setMenuOpen(false);
    setActiveSection(sectionId);

    // Wait a brief frame so body overflow unlocks before smooth scroll runs on mobile WebViews
    window.setTimeout(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 78;
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 80);
  };

  const handleQuoteClick = (service?: string) => {
    setMenuOpen(false);
    setActiveSection('quote');
    window.setTimeout(() => {
      onRequestQuote(service);
    }, 80);
  };

  return (
    <>
      {/* Top deep midnight utility bar */}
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

      {/* Sticky solid marine navy header (#063059) */}
      <header
        className="sticky top-0 z-40 bg-[#063059] border-b border-white/10 shadow-lg"
        style={{ backgroundColor: '#063059' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] md:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Logo → Home */}
          <button
            type="button"
            onClick={() => navigateToSection('top')}
            aria-label={`${COMPANY.name} — Home`}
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
              className="h-10 sm:h-11 md:h-[50px] w-auto object-contain block transition-opacity hover:opacity-90"
            />
          </button>

          {/* Desktop primary nav (shows all key sections cleanly on lg+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-white"
          >
            {DESKTOP_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateToSection(link.id)}
                  className={`whitespace-nowrap shrink-0 underline-offset-8 decoration-[#E0A938] decoration-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A938] rounded-sm py-1 ${
                    isActive
                      ? 'text-[#E0A938] underline'
                      : 'text-white hover:text-[#E0A938] hover:underline'
                  }`}
                >
                  {link.label === 'Common Questions (FAQ)'
                    ? 'FAQ'
                    : link.label === 'Contact & Map'
                    ? 'Contact'
                    : link.label === 'Our Services'
                    ? 'Services'
                    : link.label === 'Our Projects'
                    ? 'Projects'
                    : link.label === 'About Us'
                    ? 'About'
                    : link.label}
                </button>
              );
            })}
          </nav>

          {/* Right actions: Quote CTA + Side Menu Tray Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleQuoteClick()}
              className="hidden sm:inline-flex whitespace-nowrap shrink-0 px-4 lg:px-5 py-2.5 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#063059] focus-visible:ring-[#E0A938]"
            >
              Get a free quote
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close side menu' : 'Open side menu'}
              aria-expanded={menuOpen}
              aria-controls="side-menu-tray"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md hover:bg-white/10 active:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A938]"
            >
              <MorphingMenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Side Menu Tray (renders all sections with crisp aligned icons) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation menu">
            {/* Dimmed backdrop */}
            <motion.button
              key="side-menu-backdrop"
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 w-full h-full backdrop-blur-[2px]"
              style={{ backgroundColor: 'rgba(3, 19, 37, 0.72)' }}
            />

            {/* Right-hand Side Drawer */}
            <motion.aside
              id="side-menu-tray"
              key="side-menu-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 w-[86vw] max-w-[330px] bg-[#063059] text-white shadow-2xl border-l border-white/10 flex flex-col"
              style={{ backgroundColor: '#063059' }}
            >
              {/* Drawer Header */}
              <div
                className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 shrink-0"
                style={{ backgroundColor: '#041B33' }}
              >
                <button
                  type="button"
                  onClick={() => navigateToSection('top')}
                  className="inline-flex items-center min-w-0 focus:outline-none"
                >
                  <img
                    src={COMPANY.logoWhite}
                    alt={COMPANY.name}
                    className="h-9 w-auto object-contain block"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.src.endsWith('.png')) {
                        img.src = COMPANY.logoWhiteFallback;
                      }
                    }}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close side menu"
                  className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center shrink-0 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable List of ALL Website Sections */}
              <nav
                aria-label="All website sections"
                className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-1"
              >
                <p className="px-3 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-wider text-blue-200/80">
                  Sections
                </p>

                {ALL_SECTIONS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  const isServices = item.id === 'services';

                  return (
                    <div key={item.id}>
                      <div
                        className={`flex items-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-[#041B33] text-[#E0A938]'
                            : 'text-white hover:bg-white/10'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => navigateToSection(item.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className="flex-1 min-w-0 flex items-center gap-3 px-3 py-2.5 text-left text-[15px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A938] rounded-lg"
                        >
                          <span
                            className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? 'bg-[#E0A938] text-[#041B33]'
                                : 'bg-white/10 text-[#E0A938]'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                          </span>
                          <span className="truncate">{item.label}</span>
                          {!isServices && (
                            <ChevronRight
                              className={`w-4 h-4 ml-auto shrink-0 ${
                                isActive ? 'text-[#E0A938]' : 'text-white/30'
                              }`}
                            />
                          )}
                        </button>

                        {/* Separate expand toggle for individual services */}
                        {isServices && (
                          <button
                            type="button"
                            onClick={() => setServicesExpanded((prev) => !prev)}
                            aria-label={
                              servicesExpanded
                                ? 'Collapse individual services'
                                : 'Expand individual services'
                            }
                            aria-expanded={servicesExpanded}
                            className="w-10 h-10 mr-1 rounded-md inline-flex items-center justify-center text-[#E0A938] hover:bg-white/10 shrink-0 transition-colors"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                servicesExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {/* Expandable list of the 4 core services linking straight to each card */}
                      {isServices && (
                        <AnimatePresence initial={false}>
                          {servicesExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-11 pr-2 py-1 space-y-1"
                            >
                              {SERVICES.map((svc) => (
                                <button
                                  key={svc.id}
                                  type="button"
                                  onClick={() => navigateToSection(svc.id)}
                                  className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-slate-200 hover:text-[#E0A938] hover:bg-white/10 transition-colors flex items-center gap-2"
                                >
                                  <span className="font-mono text-[#E0A938] shrink-0">
                                    {svc.number}
                                  </span>
                                  <span className="truncate">{svc.title}</span>
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* Drawer Footer CTA & Quick Contact */}
              <div
                className="p-4 border-t border-white/10 space-y-3 shrink-0"
                style={{ backgroundColor: '#041B33' }}
              >
                <button
                  type="button"
                  onClick={() => handleQuoteClick()}
                  className="w-full py-3 px-4 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors shadow"
                >
                  Request a free quote
                </button>
                <div className="flex items-center justify-between text-xs text-slate-300 px-0.5">
                  <a
                    href={COMPANY.phonePrimaryHref}
                    className="inline-flex items-center gap-1.5 font-mono hover:text-[#E0A938] tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E0A938]" />
                    {COMPANY.phonePrimary}
                  </a>
                  <a
                    href={COMPANY.emailHref}
                    className="inline-flex items-center gap-1.5 hover:text-[#E0A938]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#E0A938]" />
                    Email
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
