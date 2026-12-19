import { useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  ExternalLink,
  FileText,
  Hammer,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareQuote,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY,
  EXPERTISE_POINTS,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  type ProjectItem,
} from './data/company';
import { Navbar } from './components/Navbar';
import { HeroSlideshow } from './components/HeroSlideshow';
import { ProjectGallery } from './components/ProjectGallery';
import { FaqAccordion } from './components/FaqAccordion';
import { QuoteSection } from './components/QuoteSection';
import { ResilientImage } from './components/ResilientImage';
import { WhatsAppPopup } from './components/WhatsAppPopup';
import {
  BifoldDoorSvg,
  BlueprintFloorplanBackdrop,
  GlazingRepairSvg,
  RoofLanternSvg,
  WindowElevationSvg,
} from './components/ArchitecturalIllustrations';

const EXPERTISE_ICONS = [Award, ShieldCheck, MessageCircle, FileText];

const PROCESS_ICONS = [
  MessageCircle,
  ClipboardCheck,
  Ruler,
  FileText,
  Compass,
  Hammer,
  CheckCircle2,
];

function ServiceIllustration({ id }: { id: string }) {
  const cls = 'w-20 h-14 text-[#063059] shrink-0';
  switch (id) {
    case 'windows-and-glazing':
      return <WindowElevationSvg className={cls} />;
    case 'doors':
      return <BifoldDoorSvg className={cls} />;
    case 'repairs-and-maintenance':
      return <GlazingRepairSvg className={cls} />;
    default:
      return <RoofLanternSvg className={cls} />;
  }
}

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [referenceNote, setReferenceNote] = useState('');

  const scrollToQuote = (service?: string, note?: string) => {
    if (service !== undefined) setPreselectedService(service);
    if (note !== undefined) setReferenceNote(note);
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAskSimilar = (project: ProjectItem) => {
    scrollToQuote(
      project.serviceRef,
      `Enquiring about work similar to: "${project.title}" (${project.category}).`
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-white text-slate-900">
        <Navbar onRequestQuote={(svc) => scrollToQuote(svc)} />

        <main>
          {/* Continuously gliding multi-photo hero slideshow (matched to attached video) */}
          <HeroSlideshow onRequestQuote={() => scrollToQuote()} />

          {/* Key Information Strip */}
          <div className="bg-[#041B33] text-white border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#E0A938] shrink-0" />
                <div>
                  <div className="text-lg font-semibold text-white tabular-nums">12 years</div>
                  <div className="text-xs text-slate-300">Management experience</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-[#E0A938] shrink-0" />
                <div>
                  <div className="text-lg font-semibold text-white tabular-nums">16+ projects</div>
                  <div className="text-xs text-slate-300">Windows, doors &amp; builds</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#E0A938] shrink-0" />
                <div>
                  <div className="text-lg font-semibold text-white">Free quotations</div>
                  <div className="text-xs text-slate-300">Survey &amp; written pricing</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#E0A938] shrink-0" />
                <div>
                  <div className="text-base font-semibold text-white font-mono tabular-nums">
                    {COMPANY.phonePrimary}
                  </div>
                  <div className="text-xs text-slate-300 font-mono tabular-nums">
                    Alt: {COMPANY.phoneSecondary}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About & Team Expertise with Architectural Blueprint Floorplan Background */}
          <section
            id="about"
            className="relative py-20 md:py-24 bg-[#F9FAFC] overflow-hidden"
          >
            <BlueprintFloorplanBackdrop className="absolute inset-0 w-full h-full" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <p className="text-sm font-semibold text-[#15499F] mb-2">About Us</p>
                  <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#052647]">
                    Experience you can trust. Quality you can see.
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-slate-700">
                    Our management brings 12 years of experience in glazing and
                    construction. We listen to what you need, pay attention to detail and
                    keep you informed from first call to handover.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-slate-700">
                    Expect professional workmanship, quality materials, clear
                    communication and free quotation enquiries from a London-based
                    business.
                  </p>

                  <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 pt-8 border-t border-slate-300/80">
                    {EXPERTISE_POINTS.map((point, idx) => {
                      const Icon = EXPERTISE_ICONS[idx % EXPERTISE_ICONS.length];
                      return (
                        <motion.div
                          key={point.title}
                          initial={{ opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.4,
                            delay: idx * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="bg-white/85 backdrop-blur-xs border border-slate-200/90 rounded-lg p-4 shadow-xs"
                        >
                          <div className="w-9 h-9 rounded-md bg-[#052647] text-[#E0A938] flex items-center justify-center mb-3">
                            <Icon className="w-4 h-4" />
                          </div>
                          <dt className="text-sm font-semibold text-[#052647]">
                            {point.title}
                          </dt>
                          <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {point.description}
                          </dd>
                        </motion.div>
                      );
                    })}
                  </dl>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch"
                >
                  <div className="sm:col-span-2 aspect-[16/10] overflow-hidden rounded-lg bg-slate-100 border border-slate-200 shadow-md">
                    <ResilientImage
                      src="/assets/projects/bifold_extension_exterior.jpg"
                      alt="Aluminium bi-fold door installation across a blockwork rear extension"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 border border-slate-200 shadow-sm">
                    <ResilientImage
                      src="/assets/projects/bifold_white_open.jpg"
                      alt="Team completing finishing work through open three-panel bi-fold doors"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 border border-slate-200 shadow-sm">
                    <ResilientImage
                      src="/assets/projects/anthracite_brick_porch.jpg"
                      alt="Completed dark grey enclosed brick porch with tiled pitched roof"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Our Services — Asymmetric Editorial Bento with Technical SVG Illustrations */}
          <section id="services" className="py-20 md:py-24 bg-white border-t border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl pb-10 border-b border-slate-200"
              >
                <p className="text-sm font-semibold text-[#15499F] mb-2">Capabilities</p>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#052647]">
                  Our services
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Complete glazing installations, replacements, hardware repairs, and
                  associated construction work delivered by one accountable team.
                </p>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {SERVICES.map((service, idx) => {
                  const colSpan =
                    idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
                  return (
                    <motion.article
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -3 }}
                      className={`${colSpan} border border-slate-200 hover:border-[#052647]/40 rounded-lg bg-[#F9FAFC] overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-lg`}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12 flex-1">
                        <div
                          className={`${
                            service.image ? 'sm:col-span-7' : 'sm:col-span-12'
                          } p-6 sm:p-8 flex flex-col justify-between`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <span className="text-xs font-mono font-semibold text-[#E0A938] bg-[#052647] px-2 py-0.5 rounded tabular-nums">
                                  {service.number}
                                </span>
                                <h3 className="mt-3 text-2xl font-medium text-[#052647]">
                                  {service.title}
                                </h3>
                              </div>
                              <ServiceIllustration id={service.id} />
                            </div>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                              {service.summary}
                            </p>
                            <p className="mt-5 text-sm leading-relaxed text-slate-800">
                              {service.items.join(' · ')}
                            </p>
                          </div>

                          <div className="mt-7 pt-4 border-t border-slate-200/80">
                            <button
                              type="button"
                              onClick={() => scrollToQuote(service.title, '')}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-[#052647] hover:text-[#15499F] transition-colors group"
                            >
                              <span className="underline underline-offset-4 decoration-[#E0A938] decoration-2">
                                Enquire about this service
                              </span>
                              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>
                          </div>
                        </div>

                        {service.image && (
                          <div className="sm:col-span-5 min-h-[200px] sm:min-h-0 bg-slate-200 overflow-hidden">
                            <ResilientImage
                              src={service.image}
                              alt={service.imageAlt || service.title}
                              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                          </div>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Projects Gallery */}
          <ProjectGallery onAskSimilar={handleAskSimilar} />

          {/* Process Section — Deep Marine Navy with Icons & Staggered Reveal */}
          <section
            id="process"
            className="relative py-20 md:py-24 bg-[#03192E] text-white blueprint-grid-dark overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl"
              >
                <p className="text-sm font-semibold text-[#E0A938] mb-2">How we work</p>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
                  From enquiry to handover
                </h2>
              </motion.div>

              <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/15 pt-10">
                {PROCESS_STEPS.map((item, idx) => {
                  const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
                  return (
                    <motion.li
                      key={item.step}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.42,
                        delay: idx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex flex-col bg-[#052647]/70 border border-white/10 hover:border-[#E0A938]/50 rounded-lg p-5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-10 h-10 rounded-md bg-[#E0A938]/15 border border-[#E0A938]/30 text-[#E0A938] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-sm text-blue-200/70 tabular-nums">
                          {String(item.step).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-sans text-lg font-semibold text-white">
                        {item.step}. {item.title}.
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </motion.li>
                  );
                })}
                <motion.li
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between bg-[#E0A938] text-[#03192E] rounded-lg p-5 shadow-lg"
                >
                  <div>
                    <h3 className="font-sans text-lg font-bold text-[#03192E]">
                      Ready to start step 1?
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#052647]">
                      Tell us about your property for a free, no-obligation quotation.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToQuote()}
                    className="mt-5 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#052647] hover:bg-[#03192E] rounded-md transition-colors whitespace-nowrap"
                  >
                    Request a free quote
                  </button>
                </motion.li>
              </ol>
            </div>
          </section>

          {/* Reviews & FAQ */}
          <section id="faq" className="py-20 md:py-24 bg-[#F5F7FA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
              {/* Customer Reviews */}
              <motion.div
                id="reviews"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-5"
              >
                <p className="text-sm font-semibold text-[#15499F] mb-2">Reviews</p>
                <h2 className="text-3xl font-medium tracking-tight text-[#052647]">
                  Customer reviews
                </h2>
                <div className="mt-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs">
                  <div className="w-10 h-10 rounded-md bg-[#052647] text-[#E0A938] flex items-center justify-center mb-4">
                    <MessageSquareQuote className="w-5 h-5" />
                  </div>
                  <p className="text-base leading-relaxed text-slate-700 font-medium">
                    Genuine customer feedback will appear here.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    If our team has recently completed glazing or building work at your
                    property, we welcome your honest feedback directly by email or
                    WhatsApp.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                        'Customer Feedback — London Glazing & Construction Ltd'
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#052647] border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      Share feedback
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Common Questions */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="lg:col-span-7"
              >
                <p className="text-sm font-semibold text-[#15499F] mb-2">Help</p>
                <h2 className="text-3xl font-medium tracking-tight text-[#052647] mb-6">
                  Common questions
                </h2>
                <FaqAccordion items={FAQS} />
              </motion.div>
            </div>
          </section>

          {/* Online Free Quote Form */}
          <QuoteSection
            preselectedService={preselectedService}
            referenceNote={referenceNote}
            onClearReference={() => {
              setPreselectedService('');
              setReferenceNote('');
            }}
          />

          {/* Contact Details */}
          <section
            id="contact"
            className="py-16 md:py-20 bg-[#03192E] text-white border-t border-white/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
                <div className="md:col-span-5">
                  <h2 className="text-3xl font-medium tracking-tight text-white">
                    Contact us
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-sm">
                    Speak directly with our team about replacement windows, doors, glazing
                    repairs, porches, roof lanterns, or building work.
                  </p>
                </div>

                <div className="md:col-span-4 space-y-3 text-base">
                  <div className="flex items-center gap-3 font-mono tabular-nums">
                    <Phone className="w-4 h-4 text-[#E0A938] shrink-0" />
                    <a
                      href={COMPANY.phonePrimaryHref}
                      className="underline underline-offset-4 decoration-white/30 hover:decoration-[#E0A938] hover:text-[#E0A938] transition-colors"
                    >
                      {COMPANY.phonePrimary}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 font-mono tabular-nums">
                    <Phone className="w-4 h-4 text-[#E0A938] shrink-0" />
                    <a
                      href={COMPANY.phoneSecondaryHref}
                      className="underline underline-offset-4 decoration-white/30 hover:decoration-[#E0A938] hover:text-[#E0A938] transition-colors"
                    >
                      {COMPANY.phoneSecondary}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#E0A938] shrink-0" />
                    <a
                      href={COMPANY.emailHref}
                      className="underline underline-offset-4 decoration-white/30 hover:decoration-[#E0A938] hover:text-[#E0A938] transition-colors break-all"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="md:col-span-3 space-y-2 text-sm">
                  <div className="flex items-start gap-2.5 text-slate-100">
                    <MapPin className="w-4 h-4 text-[#E0A938] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-base leading-snug">{COMPANY.address}</p>
                      <p className="text-xs text-slate-400 mt-1">{COMPANY.addressNote}</p>
                    </div>
                  </div>
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E0A938] hover:text-white underline underline-offset-4 pl-6 pt-1 transition-colors"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Quiet Footer (extra left padding on mobile so floating WhatsApp button stays clear) */}
        <footer className="bg-[#021221] text-slate-400 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="text-slate-300 font-medium">
              &copy; {new Date().getFullYear()} {COMPANY.name}
            </div>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              <a href="#services" className="hover:text-[#E0A938] transition-colors">
                Services
              </a>
              <a href="#projects" className="hover:text-[#E0A938] transition-colors">
                Projects
              </a>
              <a href="#process" className="hover:text-[#E0A938] transition-colors">
                Process
              </a>
              <a href="#faq" className="hover:text-[#E0A938] transition-colors">
                FAQ
              </a>
              <a href="#quote" className="hover:text-[#E0A938] transition-colors">
                Free quote
              </a>
            </nav>
          </div>
        </footer>

        {/* Bottom-Left Floating WhatsApp Pop-Up Button (no bottom navigation menu) */}
        <WhatsAppPopup />
      </div>
    </MotionConfig>
  );
}
