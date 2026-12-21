import heroBifoldDoors from '../assets/optimized/hero_bifold_doors.webp';
import heroBayWindows from '../assets/optimized/hero_bay_windows.webp';
import heroCompositeDoor from '../assets/optimized/hero_composite_door.webp';
import heroRoofLantern from '../assets/optimized/hero_roof_lantern.webp';

export const COMPANY = {
  name: 'London Glazing & Construction Ltd',
  shortName: 'London Glazing & Construction',
  logo: '/assets/projects/logo.png',
  logoWhite: '/assets/projects/logo_hd_header.webp',
  logoWhiteFallback: '/assets/projects/logo_hd_header.png',
  phonePrimary: '07539 068397',
  phonePrimaryHref: 'tel:07539068397',
  whatsappNumber: '447539068397',
  phoneSecondary: '07448 168265',
  phoneSecondaryHref: 'tel:07448168265',
  email: 'londongcltd@gmail.com',
  emailHref: 'mailto:londongcltd@gmail.com',
  address: '8 Cobham Road, Green Lane, London, IG3 9JP',
  addressNote: 'Address awaiting confirmation',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=8+Cobham+Road+Green+Lane+London+IG3+9JP',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=8+Cobham+Road+Green+Lane+London+IG3+9JP&t=&z=15&ie=UTF8&iwloc=&output=embed',
  experienceYears: 12,
  serviceArea: 'London and surrounding areas',
} as const;

export interface HeroSlide {
  src: string;
  alt: string;
  shortLabel: string;
  caption: string;
  panDirection: 'left' | 'right';
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: heroBifoldDoors,
    alt: 'London terraced house rear extension with wide-open anthracite aluminium and uPVC bi-fold doors',
    shortLabel: 'Bi-Fold Doors',
    caption: 'Anthracite uPVC & aluminium bi-fold doors for London extensions',
    panDirection: 'left',
  },
  {
    src: heroBayWindows,
    alt: 'Traditional London brick home with double-storey anthracite grey uPVC bay windows',
    shortLabel: 'Bay Windows',
    caption: 'Energy-efficient double-glazed bay windows for period London homes',
    panDirection: 'right',
  },
  {
    src: heroCompositeDoor,
    alt: 'London Victorian townhouse entrance with dark anthracite composite door and decorative glass sidelights',
    shortLabel: 'Composite Doors',
    caption: 'Secure composite front entrance doors with sidelights and transoms',
    panDirection: 'left',
  },
  {
    src: heroRoofLantern,
    alt: 'Contemporary London kitchen extension with slimline black aluminium pyramid glass roof lantern',
    shortLabel: 'Roof Lanterns',
    caption: 'Slimline architectural roof lanterns and overhead glazing',
    panDirection: 'right',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'windows-and-glazing',
    number: '01',
    title: 'Windows and glazing',
    summary:
      'Energy-efficient glazing engineered for London homes, supplied and fitted with clean sightlines and tight weather seals.',
    items: [
      'uPVC windows',
      'Aluminium windows',
      'Double glazing',
      'Bay windows',
      'Window replacement',
      'Misted unit replacement',
      'Window repairs',
    ],
    image: '/assets/aistudio/3042d079-6b5c-4848-a4ac-637fa3ed196e-upvc-windows-4_bbe65fbf.jpg',
    imageAlt: 'Double-storey white uPVC bay windows on a London semi-detached home',
    featured: true,
  },
  {
    id: 'doors',
    number: '02',
    title: 'Doors',
    summary:
      'Secure entrance doors and wide-opening patio systems tailored to period fronts and contemporary rear extensions.',
    items: [
      'uPVC doors',
      'Composite doors',
      'Aluminium doors',
      'Bi-fold doors',
      'Sliding patio doors',
      'French doors',
      'Front entrance doors',
    ],
    image: '/assets/aistudio/8825d81d-b3f1-4c73-bf18-e4c5f91ac186-upvc-doors-2_52dfbfe2.jpg',
    imageAlt: 'Anthracite front entrance door with frosted sidelights and stainless bar handle',
  },
  {
    id: 'repairs-and-maintenance',
    number: '03',
    title: 'Repairs and maintenance',
    summary:
      'Practical restoration for existing frames, sealed units, and worn hardware to keep windows and doors operating smoothly.',
    items: [
      'Double glazing repairs',
      'Window and door repairs',
      'Locks',
      'Hinges',
      'Handles',
      'General maintenance',
    ],
  },
  {
    id: 'roof-lanterns-porches-building',
    number: '04',
    title: 'Roof lanterns, porches and building work',
    summary:
      'Associated construction works carried out alongside our glazing installations, from enclosed porches to structural openings.',
    items: [
      'Roof lanterns',
      'Flat roof skylights',
      'Enclosed porches',
      'Rear extension openings',
      'Juliet balcony facades',
      'Associated building work',
    ],
    image: '/assets/aistudio/5a4a8d29-2c49-432a-8bac-eed3ae5d09be-aluminium-5_53350054.jpg',
    imageAlt: 'Black aluminium pyramid roof lantern and rear garden bi-fold doors',
    featured: true,
  },
];

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Enquiry',
    description: 'Tell us about your property.',
  },
  {
    step: 2,
    title: 'Requirements',
    description: 'We discuss what you want to achieve.',
  },
  {
    step: 3,
    title: 'Consultation and survey',
    description: 'We assess and measure.',
  },
  {
    step: 4,
    title: 'Quotation',
    description: 'You receive a price for the agreed work.',
  },
  {
    step: 5,
    title: 'Planning',
    description: 'We arrange materials and access.',
  },
  {
    step: 6,
    title: 'Installation or construction',
    description: 'The work is carried out.',
  },
  {
    step: 7,
    title: 'Inspection and handover',
    description: 'We check the finished job with you.',
  },
];

export type ProjectCategory =
  | 'All'
  | 'uPVC Windows'
  | 'Aluminium Glazing'
  | 'uPVC & Entrance Doors';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'uPVC Windows',
  'Aluminium Glazing',
  'uPVC & Entrance Doors',
];

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  serviceRef: string;
  description: string;
  src: string;
  orientation?: 'landscape' | 'portrait' | 'square';
  objectPosition?: string;
  isUserAdded?: boolean;
}

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'upvc-windows-1',
    title: 'White uPVC bay & casement windows',
    category: 'uPVC Windows',
    serviceRef: 'Windows and glazing',
    description:
      'Traditional red-brick London terrace upgraded with energy-efficient white uPVC ground-floor bay and matching first-floor casement windows.',
    src: '/assets/aistudio/d625a9f2-276a-4b43-9b90-393dc600a4e2-upvc-windows-1_834c9b98.jpg',
    orientation: 'landscape',
  },
  {
    id: 'upvc-windows-2',
    title: 'Vertical sliding sash uPVC window',
    category: 'uPVC Windows',
    serviceRef: 'Windows and glazing',
    description:
      'Period-style white uPVC sash window bringing heritage proportions, easy cleaning, and modern double-glazed insulation to a London living room.',
    src: '/assets/aistudio/1a183836-7fbb-4bbd-a8d9-4952f453f403-upvc-windows-2_39ab59e5.jpg',
    orientation: 'portrait',
  },
  {
    id: 'upvc-windows-3',
    title: 'Anthracite uPVC handle & double-glazed seal detail',
    category: 'uPVC Windows',
    serviceRef: 'Windows and glazing',
    description:
      'Close-up finish of a textured anthracite grey uPVC frame fitted with a key-locking polished chrome handle and warm-edge sealed unit.',
    src: '/assets/aistudio/7fa710c2-8c40-45eb-b166-12bdb4d100e3-upvc-windows-3_b98da766.jpg',
    orientation: 'square',
  },
  {
    id: 'upvc-windows-4',
    title: 'Double-storey white uPVC bay windows',
    category: 'uPVC Windows',
    serviceRef: 'Windows and glazing',
    description:
      'Coordinated upper and lower curved bay window replacement across a 1930s London semi-detached frontage.',
    src: '/assets/aistudio/3042d079-6b5c-4848-a4ac-637fa3ed196e-upvc-windows-4_bbe65fbf.jpg',
    orientation: 'landscape',
  },
  {
    id: 'upvc-windows-5',
    title: 'Anthracite tilt-and-turn kitchen window',
    category: 'uPVC Windows',
    serviceRef: 'Windows and glazing',
    description:
      'Smooth-finish dark anthracite uPVC tilt-and-turn window opening inward for effortless ventilation and easy cleaning above the sink.',
    src: '/assets/aistudio/c88dc09b-62eb-42cb-aba7-b606d9ab41f2-upvc-windows-5_53f38f75.jpg',
    orientation: 'portrait',
    objectPosition: 'center 40%',
  },
  {
    id: 'aluminium-2',
    title: 'Full-height black aluminium staircase window',
    category: 'Aluminium Glazing',
    serviceRef: 'Windows and glazing',
    description:
      'Slimline black aluminium floor-to-ceiling fixed glazing flooding a modern staircase landing with natural garden daylight.',
    src: '/assets/aistudio/b0ce292c-f835-4cd5-9b07-0776a39b9579-aluminium-2_01fb8002.jpg',
    orientation: 'portrait',
    objectPosition: 'center 42%',
  },
  {
    id: 'aluminium-3',
    title: 'Anodised aluminium mitred frame detail',
    category: 'Aluminium Glazing',
    serviceRef: 'Windows and glazing',
    description:
      'Precision-mitred metallic grey aluminium corner joint showcasing ultra-slim architectural sightlines and flush glazing gaskets.',
    src: '/assets/aistudio/e56b4013-209e-4583-9392-e76d17bac1ba-aluminium-3_3accc279.jpg',
    orientation: 'square',
  },
  {
    id: 'aluminium-5',
    title: 'Aluminium pyramid roof lantern & bi-fold doors',
    category: 'Aluminium Glazing',
    serviceRef: 'Roof lanterns, porches and building work',
    description:
      'Dark aluminium structural roof lantern paired with matching garden-facing bi-fold doors in a bright open-plan dining extension.',
    src: '/assets/aistudio/5a4a8d29-2c49-432a-8bac-eed3ae5d09be-aluminium-5_53350054.jpg',
    orientation: 'portrait',
    objectPosition: 'center 45%',
  },
  {
    id: 'upvc-doors-1',
    title: 'White uPVC French patio doors',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Wide-opening white uPVC double French doors connecting an interior living space seamlessly to a walled London brick garden.',
    src: '/assets/aistudio/c9b382ac-5b07-44d7-b7b7-03a39ae979cb-upvc-doors-1_2f57bae3.jpg',
    orientation: 'landscape',
  },
  {
    id: 'upvc-doors-2',
    title: 'Anthracite entrance door with frosted sidelights',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Contemporary vertical-grooved anthracite front entrance door flanked by full-height frosted sidelights and a long brushed steel pull handle.',
    src: '/assets/aistudio/8825d81d-b3f1-4c73-bf18-e4c5f91ac186-upvc-doors-2_52dfbfe2.jpg',
    orientation: 'portrait',
    objectPosition: 'center 35%',
  },
  {
    id: 'door-drive-01',
    title: 'Anthracite grey front door with sidelights',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Anthracite grey front entrance door fitted with twin decorative leaded glass panels, chrome handle, letterplate, and frosted sidelights.',
    src: '/assets/projects/doors/door-01.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-02',
    title: 'White uPVC brick-arch porch entrance door',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'White uPVC front entrance door set inside a brick archway with top transom fanlight and full-height frosted side panels.',
    src: '/assets/projects/doors/door-02.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-03',
    title: 'White uPVC half-moon glazed front door',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Classic white uPVC panelled front entrance door featuring decorative fanlight glazing, knocker, letterplate, and polished handle.',
    src: '/assets/projects/doors/door-03.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-04',
    title: 'White uPVC enclosed front porch & door',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Roof lanterns, porches and building work',
    description:
      'Pitched-roof white uPVC enclosed front porch built on a brick dwarf wall with matching casement side windows and glazed entrance door.',
    src: '/assets/projects/doors/door-04.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-05',
    title: 'White uPVC Georgian-bar glazed rear door',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Interior view of a white uPVC back entrance door with Georgian-bar privacy glazing and multi-point locking hardware.',
    src: '/assets/projects/doors/door-05.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-06',
    title: 'White uPVC French garden doors (interior view)',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Double white uPVC French patio doors bringing generous natural light and direct rear garden access.',
    src: '/assets/projects/doors/door-06.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-07',
    title: 'Black arched-top front entrance door',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Traditional black twin-glazed front entrance door paired with a curved fanlight transom beneath a stone surround.',
    src: '/assets/projects/doors/door-07.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-08',
    title: 'White uPVC glazed door with frosted sidelights (interior)',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Bright hallway view of a decorative leaded uPVC entrance door flanked by full-height obscured glass sidelights.',
    src: '/assets/projects/doors/door-08.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-09',
    title: 'Duck-egg blue leaded front entrance door',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Light blue front entrance door featuring twin leaded glass panels, chrome door knocker, and multi-point lever handle.',
    src: '/assets/projects/doors/door-09.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-10',
    title: 'Anthracite double porch entrance & bay windows',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Coordinated anthracite grey double porch doors with matching side glazing and upper replacement frames on a brick London frontage.',
    src: '/assets/projects/doors/door-10.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-11',
    title: 'Anthracite entrance door & wide fixed window',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Doors',
    description:
      'Anthracite grey glazed front door coupled seamlessly with a large fixed picture window across a red-brick frontage.',
    src: '/assets/projects/doors/door-11.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-12',
    title: 'White uPVC vertical sliding sash window',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Windows and glazing',
    description:
      'Clean interior installation of a white uPVC vertical sliding sash double-glazed window overlooking rear gardens.',
    src: '/assets/projects/doors/door-12.webp',
    orientation: 'portrait',
  },
  {
    id: 'door-drive-13',
    title: 'Anthracite pitched-roof porch & entrance door',
    category: 'uPVC & Entrance Doors',
    serviceRef: 'Roof lanterns, porches and building work',
    description:
      'Contemporary grooved anthracite front entrance door inside a pitched glazed porch with frosted sidelights and triangular gable fanlight.',
    src: '/assets/projects/doors/door-13.webp',
    orientation: 'portrait',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Do you install uPVC and aluminium windows?',
    answer:
      'Yes. We supply and install both uPVC and aluminium window systems, including casement, double-glazed, and bay window replacements, tailored to match your property style and thermal needs.',
  },
  {
    question: 'Can you replace misted glass units?',
    answer:
      'Yes. Where existing frames are still in good condition, we replace failed or misted double-glazed sealed units without needing to disturb the surrounding frame.',
  },
  {
    question: 'Do you undertake building work?',
    answer:
      'Yes. Alongside glazing, windows, and doors, our management brings 12 years of experience across glazing and construction, covering porches, structural openings, roof lantern installations, and associated building work.',
  },
  {
    question: 'Do you cover areas outside London?',
    answer:
      'We are based in London and primarily serve London and surrounding areas. Share your property postcode in the quote form and we will confirm coverage straight away.',
  },
  {
    question: 'Can I send photos for a free quotation?',
    answer:
      'Yes. Fill in the free quote form below to prepare your enquiry message for WhatsApp, where you can easily attach photos or short videos of your windows, doors, or opening before pressing Send.',
  },
];

export const EXPERTISE_POINTS = [
  {
    title: '12 years of management experience',
    description:
      'Hands-on knowledge across both residential glazing and structural construction keeps every stage coordinated.',
  },
  {
    title: 'Quality materials and hardware',
    description:
      'Durable uPVC, aluminium, composite systems, sealed glazing units, locks, hinges, and weather-rated finishes.',
  },
  {
    title: 'Clear communication throughout',
    description:
      'We listen to what you need, confirm agreed pricing up front, and keep you informed from first call to handover.',
  },
  {
    title: 'Free quotation enquiries',
    description:
      'No obligation estimates based on your requirements, photos, and an on-site consultation and survey.',
  },
];
