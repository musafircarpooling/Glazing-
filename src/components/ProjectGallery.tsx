import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  LayoutPanelTop,
  Maximize2,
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

function getMosaicSpan(id: string): string {
  if (id === 'upvc-windows-4') return 'sm:col-span-2 lg:col-span-2';
  if (id === 'upvc-doors-1') return 'sm:col-span-2 lg:col-span-2';
  if (id === 'aluminium-5' || id === 'upvc-doors-2' || id === 'aluminium-2') {
    return 'sm:row-span-2 min-h-[280px] sm:min-h-full';
  }
  if (id === 'upvc-windows-2' || id === 'upvc-windows-5') {
    return 'sm:row-span-2 min-h-[280px] sm:min-h-full';
  }
  return '';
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

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'category' | 'mosaic'>('category');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [uploadOpen, setUploadOpen] = useState(false);

  // Upload form state
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] =
    useState<Exclude<ProjectCategory, 'All'>>('uPVC Windows');
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userProjects));
    } catch {
      // Storage quota full — silently keep in memory
    }
  }, [userProjects]);

  const allProjects = useMemo(
    () => [...userProjects, ...INITIAL_PROJECTS],
    [userProjects]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return allProjects;
    return allProjects.filter((p) => p.category === activeCategory);
  }, [allProjects, activeCategory]);

  // Grouped view when browsing "All" in Category mode
  const groupedCategories = useMemo(() => {
    const order = PROJECT_CATEGORIES.filter(
      (c): c is Exclude<ProjectCategory, 'All'> => c !== 'All'
    );
    return order
      .map((category) => ({
        category,
        items: allProjects
          .map((project, globalIdx) => ({ project, globalIdx }))
          .filter(({ project }) => project.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [allProjects]);

  const activeProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  // Reset zoom whenever switching slides or closing
  useEffect(() => {
    setZoom(1);
  }, [selectedIndex]);

  // Keyboard shortcuts for advanced viewer
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))));
      } else if (e.key === '0') {
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filteredProjects.length]);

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
    setUploadCategory('uPVC Windows');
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
    const serviceMap: Record<Exclude<ProjectCategory, 'All'>, string> = {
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
    setActiveCategory('All');
    resetUploadModal();
  };

  const handleDeleteUserProject = (id: string) => {
    setUserProjects((prev) => prev.filter((p) => p.id !== id));
    setSelectedIndex(null);
  };

  const showGroupedByCategory = viewMode === 'category' && activeCategory === 'All';

  const renderCard = (project: ProjectItem, indexToOpen: number, extraClass = '') => (
    <motion.button
      layout
      key={project.id}
      type="button"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => setSelectedIndex(indexToOpen)}
      className={`group relative text-left overflow-hidden rounded-lg bg-[#063059] shadow-sm hover:shadow-xl transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#063059] ${
        extraClass || 'aspect-[4/3]'
      }`}
    >
      <ResilientImage
        src={project.src}
        alt={project.title}
        fallbackLabel={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-90 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'linear-gradient(to top, rgba(4, 27, 51, 0.90) 0%, rgba(4, 27, 51, 0.30) 45%, rgba(4, 27, 51, 0) 100%)',
        }}
      />

      <span
        aria-hidden="true"
        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#063059] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-md"
      >
        <Maximize2 className="w-4 h-4" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-0.5">
        <div className="text-[11px] font-medium text-[#E0A938] tracking-wide flex items-center gap-1.5">
          <span>{project.category}</span>
          {project.isUserAdded && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-white">Added</span>
            </>
          )}
        </div>
        <h4 className="font-sans text-sm sm:text-[15px] font-semibold text-white leading-snug group-hover:text-[#E0A938] transition-colors">
          {project.title}
        </h4>
      </div>
    </motion.button>
  );

  return (
    <section
      id="projects"
      className="relative py-20 md:py-24 bg-[#F5F7FA] border-t border-slate-200 blueprint-grid-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#15499F] mb-2">Portfolio by Service</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#063059]">
              Our projects
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Browse installations organized by service category. Tap any picture to open
              our zoomable image viewer, or{' '}
              <a
                href="#quote"
                className="text-[#15499F] underline underline-offset-4 hover:text-[#B91C1C] font-medium transition-colors"
              >
                request a free quote
              </a>
              .
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto shrink-0">
            {/* View Mode Toggle */}
            <div
              role="group"
              aria-label="Gallery layout"
              className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-md"
            >
              <button
                type="button"
                onClick={() => setViewMode('category')}
                aria-pressed={viewMode === 'category'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                  viewMode === 'category'
                    ? 'bg-[#063059] text-white'
                    : 'text-slate-600 hover:text-[#063059]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                By Service
              </button>
              <button
                type="button"
                onClick={() => setViewMode('mosaic')}
                aria-pressed={viewMode === 'mosaic'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                  viewMode === 'mosaic'
                    ? 'bg-[#063059] text-white'
                    : 'text-slate-600 hover:text-[#063059]'
                }`}
              >
                <LayoutPanelTop className="w-3.5 h-3.5" />
                Mosaic
              </button>
            </div>

            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#063059] hover:bg-[#0A3864] rounded-md transition-colors whitespace-nowrap shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#063059]"
            >
              <Plus className="w-4 h-4 text-[#E0A938]" />
              Add photos
            </button>
          </div>
        </motion.div>

        {/* Service Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by service category"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? allProjects.length
                : allProjects.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#063059] ${
                  isActive
                    ? 'text-white'
                    : 'bg-white text-slate-700 hover:text-[#063059] border border-slate-200 hover:border-slate-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-[#063059] rounded-md"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 ml-2 text-xs tabular-nums ${
                    isActive ? 'text-[#E0A938]' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category-Wise Grouped View OR Mosaic / Filtered Grid */}
        {showGroupedByCategory ? (
          <div className="mt-10 space-y-12">
            {groupedCategories.map((group) => (
              <div key={group.category} className="space-y-4">
                <div className="flex items-end justify-between gap-4 border-b border-slate-300/80 pb-2.5">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-xl sm:text-2xl font-medium text-[#063059]">
                      {group.category}
                    </h3>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCategory(group.category)}
                    className="text-xs font-semibold text-[#15499F] hover:text-[#063059] underline underline-offset-4 whitespace-nowrap"
                  >
                    View only
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.items.map(({ project, globalIdx }) =>
                    renderCard(
                      project,
                      globalIdx,
                      project.orientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            layout
            className={`mt-7 grid gap-5 ${
              viewMode === 'mosaic' && activeCategory === 'All'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[230px] sm:auto-rows-[220px] grid-flow-dense'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredProjects.map((project, index) =>
              renderCard(
                project,
                index,
                viewMode === 'mosaic' && activeCategory === 'All'
                  ? getMosaicSpan(project.id) || 'aspect-[4/3]'
                  : project.orientation === 'portrait'
                  ? 'aspect-[4/5]'
                  : 'aspect-[4/3]'
              )
            )}
          </motion.div>
        )}
      </div>

      {/* Advanced Zoomable Full-Screen Image Viewer */}
      <AnimatePresence>
        {activeProject && selectedIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="fixed inset-0 z-50 flex flex-col justify-between backdrop-blur-sm p-3 sm:p-5"
            style={{ backgroundColor: 'rgba(3, 19, 37, 0.97)' }}
            onClick={() => setSelectedIndex(null)}
          >
            {/* Viewer Toolbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 text-white px-1 pb-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-xs sm:text-sm text-slate-300 tabular-nums">
                <span className="text-[#E0A938] font-medium">{activeProject.category}</span>
                <span className="mx-2 text-white/30">·</span>
                <span>
                  {selectedIndex + 1} / {filteredProjects.length}
                </span>
              </div>

              {/* Zoom controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white inline-flex items-center justify-center transition-colors"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-xs font-mono tabular-nums text-slate-200">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
                  disabled={zoom >= 2.5}
                  aria-label="Zoom in"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white inline-flex items-center justify-center transition-colors"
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
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close image viewer"
                  className="ml-2 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Center Stage (scrollable when zoomed) */}
            <div
              className="relative flex-1 min-h-0 flex items-center justify-center overflow-auto rounded-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center p-2"
                >
                  <img
                    src={activeProject.src}
                    alt={activeProject.title}
                    onClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
                    style={{
                      transform: `scale(${zoom})`,
                      transformOrigin: 'center center',
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    className={`max-h-[56vh] sm:max-h-[60vh] w-auto max-w-full object-contain rounded-lg shadow-2xl ${
                      zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                  />
                </motion.div>
              </AnimatePresence>

              {filteredProjects.length > 1 && zoom === 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredProjects.length) %
                          filteredProjects.length
                      )
                    }
                    className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#063059] flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredProjects.length)
                    }
                    className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#063059] flex items-center justify-center shadow-lg transition-transform hover:scale-105"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Info + Filmstrip */}
            <div
              className="mt-4 max-w-5xl w-full mx-auto space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border border-white/10 rounded-lg px-5 py-3.5"
                style={{ backgroundColor: 'rgba(6, 48, 89, 0.92)' }}
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-medium text-white">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-200 max-w-xl">
                    {activeProject.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {activeProject.isUserAdded && (
                    <button
                      type="button"
                      onClick={() => handleDeleteUserProject(activeProject.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-red-200 border border-red-300/40 hover:bg-red-500/20 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remove
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const project = activeProject;
                      setSelectedIndex(null);
                      onAskSimilar(project);
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-[#041B33] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors whitespace-nowrap"
                  >
                    Quote this service
                  </button>
                </div>
              </div>

              {filteredProjects.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 justify-start sm:justify-center">
                  {filteredProjects.map((item, idx) => {
                    const isCurrent = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        aria-label={`View ${item.title}`}
                        className={`relative w-14 h-11 rounded overflow-hidden shrink-0 transition-all border-2 ${
                          isCurrent
                            ? 'border-[#E0A938] scale-105 opacity-100'
                            : 'border-transparent opacity-55 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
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
                    placeholder="e.g. Rear aluminium bi-fold doors, Ilford"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#063059] focus:ring-2 focus:ring-[#063059]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="upload-category"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Service category
                  </label>
                  <select
                    id="upload-category"
                    value={uploadCategory}
                    onChange={(e) =>
                      setUploadCategory(e.target.value as Exclude<ProjectCategory, 'All'>)
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#063059] focus:ring-2 focus:ring-[#063059]/20"
                  >
                    {PROJECT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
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
