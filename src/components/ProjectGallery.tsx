import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type PointerEvent,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  INITIAL_PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/company';
import { ResilientImage } from './ResilientImage';

const STORAGE_KEY = 'lgc_user_projects_v1';

type SectionKey = Exclude<ProjectCategory, 'All'>;

const SECTION_META: Record<
  SectionKey,
  { subtitle: string; description: string; coverId: string }
> = {
  'uPVC Windows': {
    subtitle: 'uPVC Windows',
    description:
      'Bay, casement, sliding sash, and tilt-and-turn uPVC frames with high-security hardware and double glazing.',
    coverId: 'upvc-windows-1',
  },
  'Aluminium Glazing': {
    subtitle: 'Aluminium Glazing',
    description:
      'Slimline architectural aluminium windows, mitred corner engineering, pyramid roof lanterns, and bi-fold systems.',
    coverId: 'aluminium-5',
  },
  'uPVC & Entrance Doors': {
    subtitle: 'Doors & Entrances',
    description:
      'Wide-opening French garden doors and grooved composite/uPVC entrance doors with frosted sidelights.',
    coverId: 'upvc-doors-1',
  },
};

const SECTION_ORDER = PROJECT_CATEGORIES.filter(
  (c): c is SectionKey => c !== 'All'
);

interface ProjectGalleryProps {
  onAskSimilar: (project: ProjectItem) => void;
}

function compressImageToDataUrl(file: File, maxDimension = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => reject(new Error('Could not read the selected image file.'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to load file.'));
    reader.readAsDataURL(file);
  });
}

export function ProjectGallery({ onAskSimilar }: ProjectGalleryProps) {
  const [userProjects, setUserProjects] = useState<ProjectItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // null = "Our Projects" category cover overview; SectionKey = opened section grid
  const [selectedSection, setSelectedSection] = useState<SectionKey | null>(null);

  // Lightbox viewer state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // Touch / pointer swipe tracking
  const swipeStartXRef = useRef<number | null>(null);
  const sectionTopRef = useRef<HTMLElement>(null);

  // Upload modal state
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState<SectionKey>('uPVC Windows');
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userProjects));
    } catch {
      // Ignore storage quota errors
    }
  }, [userProjects]);

  const allProjects = useMemo(
    () => [...userProjects, ...INITIAL_PROJECTS],
    [userProjects]
  );

  const sectionGroups = useMemo(
    () =>
      SECTION_ORDER.map((category) => {
        const items = allProjects.filter((p) => p.category === category);
        const meta = SECTION_META[category];
        const cover =
          items.find((item) => item.id === meta.coverId) ?? items[0] ?? null;
        return { category, items, meta, cover };
      }),
    [allProjects]
  );

  const activeItems = useMemo(() => {
    if (!selectedSection) return [];
    return allProjects.filter((p) => p.category === selectedSection);
  }, [allProjects, selectedSection]);

  const activePhoto =
    lightboxIndex !== null ? activeItems[lightboxIndex] ?? null : null;

  const openSection = (section: SectionKey) => {
    setSelectedSection(section);
    setLightboxIndex(null);
    setZoom(1);
    setIsAutoPlaying(false);
    // Scroll the top of #projects neatly into view below the sticky header
    window.requestAnimationFrame(() => {
      sectionTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const backToOverview = () => {
    setSelectedSection(null);
    setLightboxIndex(null);
    setZoom(1);
    setIsAutoPlaying(false);
    window.requestAnimationFrame(() => {
      sectionTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setZoom(1);
    setIsAutoPlaying(false);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoom(1);
    setIsAutoPlaying(false);
  };

  const goPrev = () => {
    if (activeItems.length <= 1) return;
    setIsAutoPlaying(false);
    setZoom(1);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + activeItems.length) % activeItems.length
    );
  };

  const goNext = () => {
    if (activeItems.length <= 1) return;
    setIsAutoPlaying(false);
    setZoom(1);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % activeItems.length
    );
  };

  // Prevent background scrolling while lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  // Autoplay slideshow when toggled on
  useEffect(() => {
    if (!isAutoPlaying || lightboxIndex === null || activeItems.length <= 1 || zoom > 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + 1) % activeItems.length
      );
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, lightboxIndex, activeItems.length, zoom]);

  // Keyboard shortcuts
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsAutoPlaying((playing) => !playing);
      } else if (e.key === '+' || e.key === '=') {
        setIsAutoPlaying(false);
        setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))));
      } else if (e.key === '0') {
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (zoom > 1) return;
    swipeStartXRef.current = e.clientX;
  };

  const handleStagePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (zoom > 1 || swipeStartXRef.current === null) return;
    const delta = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setUploadError(null);
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose a JPEG, PNG, or WebP image.');
      return;
    }
    setIsProcessing(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setUploadPreview(dataUrl);
      if (!uploadTitle.trim()) {
        const cleaned = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
        if (cleaned) setUploadTitle(cleaned);
      }
    } catch {
      setUploadError('Could not process that image. Please try another file.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetUploadModal = () => {
    setUploadTitle('');
    setUploadCategory(selectedSection ?? 'uPVC Windows');
    setUploadDesc('');
    setUploadPreview(null);
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setUploadOpen(false);
  };

  const handleAddPhotoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!uploadPreview) {
      setUploadError('Please select a photo to upload.');
      return;
    }
    if (!uploadTitle.trim()) {
      setUploadError('Please enter a short project title.');
      return;
    }
    const serviceMap: Record<SectionKey, string> = {
      'uPVC Windows': 'Windows and glazing',
      'Aluminium Glazing': 'Windows and glazing',
      'uPVC & Entrance Doors': 'Doors',
    };
    const newItem: ProjectItem = {
      id: `user-${Date.now()}`,
      title: uploadTitle.trim(),
      category: uploadCategory,
      serviceRef: serviceMap[uploadCategory],
      description: uploadDesc.trim() || 'Added to the project gallery.',
      src: uploadPreview,
      isUserAdded: true,
    };
    setUserProjects((prev) => [newItem, ...prev]);
    setSelectedSection(uploadCategory);
    resetUploadModal();
  };

  const handleDeleteUserProject = (id: string) => {
    setUserProjects((prev) => prev.filter((p) => p.id !== id));
    closeLightbox();
  };

  return (
    <section
      id="projects"
      ref={sectionTopRef}
      className="relative bg-[#F5F7FA] border-t border-slate-200 scroll-mt-20"
    >
      <AnimatePresence mode="wait">
        {selectedSection === null ? (
          /* VIEW 1: Clean Centered "Our Projects" Category Cover Cards */
          <motion.div
            key="projects-overview"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="py-16 sm:py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#15499F] mb-2">
                London Glazing &amp; Construction
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#063059]">
                Our Projects
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Select a section below to browse completed installations and view full-size photos.
              </p>
            </div>

            {/* Category Cover Cards — vertical stack on mobile, balanced 3-up on desktop */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
              {sectionGroups.map(({ category, items, meta, cover }, idx) => (
                <motion.button
                  key={category}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => openSection(category)}
                  className="group relative w-full aspect-[4/4.2] md:aspect-[4/4.5] overflow-hidden bg-slate-200 shadow-md hover:shadow-2xl transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E0A938] text-center"
                >
                  {cover && (
                    <ResilientImage
                      src={cover.src}
                      alt={category}
                      fallbackLabel={category}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}

                  {/* Signature frosted light wash overlay (deepens on hover to reveal the photo clearly) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-white/62 group-hover:bg-[#041B33]/48 transition-colors duration-300"
                  />

                  {/* Subtle architectural border frame */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-3 border border-[#063059]/20 group-hover:border-[#E0A938]/80 transition-colors duration-300 pointer-events-none"
                  />

                  {/* Centered Bold Category Title & Subtitle */}
                  <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#041B33] group-hover:text-white transition-colors duration-300 drop-shadow-sm">
                      {category}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base font-medium text-[#063059]/90 group-hover:text-[#E0A938] transition-colors duration-300">
                      {meta.subtitle} &middot; {items.length}{' '}
                      {items.length === 1 ? 'photo' : 'photos'}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] px-4 py-2 bg-[#063059] text-white group-hover:bg-[#E0A938] group-hover:text-[#041B33] transition-colors duration-300 shadow-sm">
                      View photos
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setUploadCategory('uPVC Windows');
                  setUploadOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#063059] hover:bg-[#0A3864] rounded-md transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4 text-[#E0A938]" />
                Add photos
              </button>
              <a
                href="#quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#063059] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors"
              >
                Request a free quote
              </a>
            </div>
          </motion.div>
        ) : (
          /* VIEW 2: Opened Category Banner + Breadcrumb + Tight Square Photo Grid */
          <motion.div
            key={`section-${selectedSection}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="pb-16 sm:pb-20"
          >
            {/* Full-Width Gold Accent Banner matching the reference video */}
            <div className="bg-[#E0A938] border-b border-[#C99226]/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#041B33]">
                    {selectedSection}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#041B33]/85 max-w-2xl">
                    {SECTION_META[selectedSection].description}
                  </p>
                </div>

                {/* Breadcrumb (Home / Our Projects / <Category>) */}
                <nav
                  aria-label="Project gallery breadcrumb"
                  className="text-xs sm:text-sm font-medium text-[#041B33] flex flex-wrap items-center gap-1.5 shrink-0"
                >
                  <a
                    href="#top"
                    className="hover:underline underline-offset-4 opacity-80 hover:opacity-100"
                  >
                    Home
                  </a>
                  <span aria-hidden="true" className="opacity-60">
                    /
                  </span>
                  <button
                    type="button"
                    onClick={backToOverview}
                    className="hover:underline underline-offset-4 opacity-80 hover:opacity-100 font-medium"
                  >
                    Our Projects
                  </button>
                  <span aria-hidden="true" className="opacity-60">
                    /
                  </span>
                  <span className="font-bold">{selectedSection}</span>
                </nav>
              </div>
            </div>

            {/* Utility Strip: Back Button, Section Switcher & Add Photos */}
            <div className="bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                  <button
                    type="button"
                    onClick={backToOverview}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#063059] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    All sections
                  </button>
                  <span className="h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />
                  {SECTION_ORDER.map((section) => {
                    const isCurrent = section === selectedSection;
                    const count = allProjects.filter((p) => p.category === section).length;
                    return (
                      <button
                        key={section}
                        type="button"
                        onClick={() => openSection(section)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          isCurrent
                            ? 'bg-[#063059] text-white'
                            : 'text-slate-600 hover:text-[#063059] hover:bg-slate-100'
                        }`}
                      >
                        {section}
                        <span
                          className={`ml-1.5 font-mono tabular-nums ${
                            isCurrent ? 'text-[#E0A938]' : 'text-slate-400'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setUploadCategory(selectedSection);
                      setUploadOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#063059] hover:bg-[#0A3864] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#E0A938]" />
                    Add photo
                  </button>
                  {activeItems[0] && (
                    <button
                      type="button"
                      onClick={() => onAskSimilar(activeItems[0])}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#063059] border border-slate-300 hover:border-[#063059] rounded-md transition-colors whitespace-nowrap"
                    >
                      Quote section
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Tight Square Photo Grid (2 cols mobile, 3 tablet, 4 desktop) */}
            <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pt-4 sm:pt-6">
              {activeItems.length === 0 ? (
                <div className="py-16 text-center text-slate-500">
                  No photos in this section yet. Click &ldquo;Add photo&rdquo; to upload one.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                  {activeItems.map((item, idx) => (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.25,
                        delay: Math.min(idx * 0.03, 0.25),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() => openLightbox(idx)}
                      aria-label={`Open ${item.title} (${idx + 1} of ${activeItems.length})`}
                      className="group relative aspect-square overflow-hidden bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#063059]"
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.title}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 p-3 text-left opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(4, 27, 51, 0.88) 0%, rgba(4, 27, 51, 0) 100%)',
                        }}
                      >
                        <p className="text-xs font-medium text-white leading-snug line-clamp-2">
                          {item.title}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}

              <div className="mt-8 flex items-center justify-between text-xs sm:text-sm text-slate-600 px-2 sm:px-0">
                <span className="tabular-nums">
                  {activeItems.length} {activeItems.length === 1 ? 'photo' : 'photos'} in{' '}
                  <strong className="text-[#063059]">{selectedSection}</strong>
                </span>
                <button
                  type="button"
                  onClick={backToOverview}
                  className="font-semibold text-[#15499F] hover:text-[#063059] underline underline-offset-4"
                >
                  Back to all sections
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW 3: Sleek Dark Full-Screen Lightbox Viewer with "<" / ">" & "X of Y" Counter */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            key="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex flex-col justify-between p-3 sm:p-5 select-none"
            style={{ backgroundColor: 'rgba(2, 14, 28, 0.94)' }}
            onClick={closeLightbox}
          >
            {/* Top Controls — minimal zoom/slideshow on left, bold X close on right */}
            <div
              className="flex items-center justify-between gap-3 z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-1.5">
                {activeItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setZoom(1);
                      setIsAutoPlaying((p) => !p);
                    }}
                    aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                    className={`px-3 h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                      isAutoPlaying
                        ? 'bg-[#E0A938] text-[#041B33]'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    {isAutoPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Play</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white inline-flex items-center justify-center transition-colors"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="hidden sm:inline-block w-11 text-center text-xs font-mono text-white/80 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
                  }}
                  disabled={zoom >= 3}
                  aria-label="Zoom in"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white inline-flex items-center justify-center transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset zoom"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#E0A938] inline-flex items-center justify-center transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="w-10 h-10 rounded-full text-white hover:bg-white/15 inline-flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Center Photo Stage with Swipe + Edge Arrows */}
            <div
              className="relative flex-1 min-h-0 flex items-center justify-center overflow-auto my-2"
              onClick={(e) => e.stopPropagation()}
              onPointerDown={handleStagePointerDown}
              onPointerUp={handleStagePointerUp}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setZoom((z) => (z === 1 ? 2 : 1));
                  }}
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center center',
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className={`max-h-[72vh] sm:max-h-[76vh] w-auto max-w-[92vw] object-contain shadow-2xl ${
                    zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                  draggable={false}
                />
              </AnimatePresence>

              {activeItems.length > 1 && zoom === 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={goPrev}
                    className="fixed left-2 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white/90 hover:text-white flex items-center justify-center transition-colors z-20"
                  >
                    <ChevronLeft className="w-7 h-7" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={goNext}
                    className="fixed right-2 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white/90 hover:text-white flex items-center justify-center transition-colors z-20"
                  >
                    <ChevronRight className="w-7 h-7" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Caption, Quote CTA & "X of Y" Counter */}
            <div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1 pt-2 text-white z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0 max-w-2xl">
                <p className="text-sm sm:text-base font-semibold text-white truncate">
                  {activePhoto.title}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 mt-0.5">
                  {activePhoto.description}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                <div className="flex items-center gap-2">
                  {activePhoto.isUserAdded && (
                    <button
                      type="button"
                      onClick={() => handleDeleteUserProject(activePhoto.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-200 border border-red-300/40 hover:bg-red-500/20 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const proj = activePhoto;
                      closeLightbox();
                      onAskSimilar(proj);
                    }}
                    className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors whitespace-nowrap"
                  >
                    Quote this service
                  </button>
                </div>

                {/* Exact "1 of 5" counter position matching the reference video */}
                <span className="text-xs sm:text-sm font-medium text-white/90 tabular-nums whitespace-nowrap">
                  {lightboxIndex + 1} of {activeItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Photos Modal */}
      <AnimatePresence>
        {uploadOpen && (
          <motion.div
            key="upload-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Add project photo"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(4, 27, 51, 0.85)' }}
            onClick={resetUploadModal}
          >
            <motion.div
              key="upload-panel"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg bg-white rounded-lg shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#063059] text-white"
                style={{ backgroundColor: '#063059' }}
              >
                <h3 className="text-xl font-medium">Add project photo</h3>
                <button
                  type="button"
                  onClick={resetUploadModal}
                  aria-label="Close modal"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-blue-100 hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddPhotoSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1.5">
                    Photo
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                    id="project-photo-input"
                  />
                  <label
                    htmlFor="project-photo-input"
                    className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-[#063059] rounded-md p-5 cursor-pointer bg-slate-50 transition-colors"
                  >
                    {uploadPreview ? (
                      <img
                        src={uploadPreview}
                        alt="Selected preview"
                        className="max-h-48 w-auto rounded object-contain"
                      />
                    ) : (
                      <>
                        <Upload className="w-6 h-6 text-[#15499F] mb-2" />
                        <span className="text-sm font-medium text-slate-700">
                          {isProcessing
                            ? 'Preparing image...'
                            : 'Choose an image from your device'}
                        </span>
                        <span className="text-xs text-slate-500 mt-0.5">
                          Saved locally in this browser
                        </span>
                      </>
                    )}
                  </label>
                </div>

                <div>
                  <label
                    htmlFor="upload-title"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Title
                  </label>
                  <input
                    id="upload-title"
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="e.g. White uPVC bay window, Ilford"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#063059] focus:ring-2 focus:ring-[#063059]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="upload-category"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Service section
                  </label>
                  <select
                    id="upload-category"
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as SectionKey)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#063059] focus:ring-2 focus:ring-[#063059]/20"
                  >
                    {SECTION_ORDER.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="upload-desc"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Notes (optional)
                  </label>
                  <textarea
                    id="upload-desc"
                    rows={2}
                    value={uploadDesc}
                    onChange={(e) => setUploadDesc(e.target.value)}
                    placeholder="Short description of the work"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#063059] focus:ring-2 focus:ring-[#063059]/20"
                  />
                </div>

                {uploadError && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {uploadError}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetUploadModal}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="px-5 py-2.5 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] disabled:opacity-60 rounded-md"
                  >
                    Add to gallery
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
