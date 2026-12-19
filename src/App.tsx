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
  Truck,
} from 'lucide-react';
import {
  COMPANY,
  EXPERTISE_POINTS,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  SISTER_DIVISION,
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
  RemovalTruckSvg,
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
    case 'removals-and-clearance':
      return <RemovalTruckSvg className={cls} />;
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
                  <div className="text-lg font-semibold text-white tabular-nums">10 projects</div>
                  <div className="text-xs text-slate-300">uPVC, aluminium &amp; doors</div>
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
                          className="bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg p-4 shadow-sm"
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
                      src="/assets/aistudio/c9b382ac-5b07-44d7-b7b7-03a39ae979cb-upvc-doors-1_2f57bae3.jpg"
                      alt="White uPVC French patio doors opening onto a walled London brick garden"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 border border-slate-200 shadow-sm">
                    <ResilientImage
                      src="/assets/aistudio/d625a9f2-276a-4b43-9b90-393dc600a4e2-upvc-windows-1_834c9b98.jpg"
                      alt="White uPVC bay and casement windows installed in a red-brick London terrace"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-slate-100 border border-slate-200 shadow-sm">
                    <ResilientImage
                      src="/assets/aistudio/5a4a8d29-2c49-432a-8bac-eed3ae5d09be-aluminium-5_53350054.jpg"
                      alt="Black aluminium pyramid roof lantern and garden bi-fold doors"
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
                  const isSisterCard = service.id === 'removals-and-clearance';
                  const colSpan = isSisterCard
                    ? 'lg:col-span-12'
                    : idx === 0 || idx === 3
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5';
                  return (
                    <motion.article
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(idx * 0.05, 0.25),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -3 }}
                      className={`${colSpan} border ${
                        isSisterCard
                          ? 'border-[#063059]/25 bg-white shadow-sm'
                          : 'border-slate-200 bg-[#F9FAFC]'
                      } hover:border-[#063059]/45 rounded-lg overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-lg`}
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
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-xs font-mono font-semibold text-[#E0A938] bg-[#063059] px-2 py-0.5 rounded tabular-nums">
                                    {service.number}
                                  </span>
                                  {isSisterCard && (
                                    <span className="text-xs font-medium text-[#15499F] inline-flex items-center gap-1">
                                      <Truck className="w-3.5 h-3.5" />
                                      Sister division · {SISTER_DIVISION.name}
                                    </span>
                                  )}
                                </div>
                                <h3 className="mt-3 text-2xl font-medium text-[#063059]">
                                  {service.title}
                                </h3>
                              </div>
                              <ServiceIllustration id={service.id} />
                            </div>
                            <div
                              className={
                                isSisterCard
                                  ? 'mt-3 grid grid-cols-1 md:grid-cols-12 gap-6 items-start'
                                  : ''
                              }
                            >
                              <div className={isSisterCard ? 'md:col-span-6' : ''}>
                                <p className={`${isSisterCard ? '' : 'mt-3 '}text-sm leading-relaxed text-slate-600`}>
                                  {service.summary}
                                </p>
                                {isSisterCard && (
                                  <div className="mt-4 pt-3 border-t border-slate-200 text-xs text-slate-600 flex flex-wrap items-center gap-x-4 gap-y-1">
                                    <span className="italic text-[#063059] font-medium">
                                      &ldquo;{SISTER_DIVISION.tagline}&rdquo;
                                    </span>
                                    <a
                                      href={SISTER_DIVISION.emailHref}
                                      className="text-[#15499F] hover:underline font-medium"
                                    >
                                      {SISTER_DIVISION.email}
                                    </a>
                                  </div>
                                )}
                              </div>
                              <p
                                className={`${
                                  isSisterCard ? 'md:col-span-6 md:pt-0.5' : 'mt-5'
                                } text-sm leading-relaxed text-slate-800`}
                              >
                                {service.items.join(' · ')}
                              </p>
                            </div>
                          </div>

                          <div className="mt-7 pt-4 border-t border-slate-200">
                            <button
                              type="button"
                              onClick={() => scrollToQuote(service.title, '')}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-[#063059] hover:text-[#15499F] transition-colors group"
                            >
                              <span className="underline underline-offset-4 decoration-[#E0A938] decoration-2">
                                Enquire about this service
                              </span>
                              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>
                          </div>
                        </div>

                        {service.image && (
                          <div className="sm:col-span-5 bg-slate-200 min-h-[220px] sm:min-h-0 overflow-hidden">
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

              <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/20 pt-10">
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
                      className="flex flex-col bg-[#063059] border border-white/10 hover:border-[#E0A938]/50 rounded-lg p-5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="w-10 h-10 rounded-md bg-[#E0A938]/20 border border-[#E0A938]/40 text-[#E0A938] flex items-center justify-center">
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
                <div className="mt-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm">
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

          {/* Contact Details + Live Google Maps Embed */}
          <section
            id="contact"
            className="py-16 md:py-20 bg-[#041B33] text-white border-t border-white/10"
            style={{ backgroundColor: '#041B33' }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                  <div>
                    <p className="text-sm font-semibold text-[#E0A938] mb-2">Find us</p>
                    <h2 className="text-3xl font-medium tracking-tight text-white">
                      Contact us
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-md">
                      Speak directly with our team about replacement windows, doors,
                      glazing repairs, porches, roof lanterns, building work, or removals
                      and clearance.
                    </p>
                  </div>

                  <div className="space-y-3.5 text-base">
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
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <Truck className="w-4 h-4 text-[#E0A938] shrink-0" />
                      <a
                        href={SISTER_DIVISION.emailHref}
                        className="hover:text-[#E0A938] transition-colors break-all"
                      >
                        Removals: {SISTER_DIVISION.email}
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2 text-sm">
                    <div className="flex items-start gap-2.5 text-slate-100">
                      <MapPin className="w-4 h-4 text-[#E0A938] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-base leading-snug">{COMPANY.address}</p>
                        <p className="text-xs text-slate-400 mt-1">
                          {COMPANY.addressNote}
                        </p>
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

                {/* Embedded Interactive Google Map View */}
                <div className="lg:col-span-7 min-h-[300px] lg:min-h-[360px] rounded-xl overflow-hidden border border-white/20 shadow-xl bg-[#063059]">
                  <iframe
                    title="Map showing 8 Cobham Road, Green Lane, London, IG3 9JP"
                    src={COMPANY.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full min-h-[300px] border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Classical Furnished Footer with Social Media Icons */}
        <footer
          className="bg-[#021221] text-slate-300 border-t border-white/10"
          style={{ backgroundColor: '#021221' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Brand + Copyright */}
            <div className="flex flex-col items-center md:items-start gap-2.5">
              <img
                src={COMPANY.logoWhite}
                alt={COMPANY.name}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.src.endsWith('.png')) {
                    img.src = COMPANY.logoWhiteFallback;
                  }
                }}
                className="h-9 w-auto object-contain"
              />
              <p className="text-xs text-slate-400">
                &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
              </p>
            </div>

            {/* Footer Nav */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium"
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
              <a href="#contact" className="hover:text-[#E0A938] transition-colors">
                Contact
              </a>
              <a href="#quote" className="hover:text-[#E0A938] transition-colors">
                Free quote
              </a>
            </nav>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3" aria-label="Social media links">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E0A938] text-white hover:text-[#041B33] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E0A938] text-white hover:text-[#041B33] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E0A938] text-white hover:text-[#041B33] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 32 32" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.94 12.94 0 0 0 16.04 29C23.22 29 29.04 23.18 29.04 16S23.22 3 16.04 3Zm0 23.62c-1.99 0-3.94-.53-5.64-1.54l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.56 10.56 0 0 1 5.42 16c0-5.86 4.76-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62S21.9 26.62 16.04 26.62Zm5.82-7.95c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.53-.72-.54l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
                </svg>
              </a>
              <a
                href={COMPANY.emailHref}
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E0A938] text-white hover:text-[#041B33] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </footer>

        {/* Bottom-Left Floating WhatsApp Pop-Up Button (no bottom navigation menu) */}
        <WhatsAppPopup />
      </div>
    </MotionConfig>
  );
}
