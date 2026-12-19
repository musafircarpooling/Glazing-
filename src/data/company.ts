import heroBifoldDoors from '../assets/images/hero_london_bifold_doors_1797693196602.jpg';
import heroBayWindows from '../assets/images/hero_london_bay_windows_1797693196191.jpg';
import heroCompositeDoor from '../assets/images/hero_london_composite_door_1797693196425.jpg';
import heroRoofLantern from '../assets/images/hero_london_roof_lantern_1797693196513.jpg';

export const COMPANY = {
  name: 'London Glazing & Construction Ltd',
  shortName: 'London Glazing & Construction',
  logo: '/assets/projects/logo.png',
  logoWhite: '/assets/projects/logo_white.png',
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
    image: '/assets/projects/anthracite_bay_windows.jpg',
    imageAlt: 'Two-storey anthracite grey bay window installation',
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
    image: '/assets/projects/composite_door_porch.jpg',
    imageAlt: 'Anthracite composite front entrance door with sidelights',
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
    image: '/assets/projects/pyramid_roof_lantern.jpg',
    imageAlt: 'Black aluminium pyramid roof lantern installed on flat roof',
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
  | 'Bi-folds & Extensions'
  | 'Windows & Bays'
  | 'Doors & Porches'
  | 'Roof Lanterns & Skylights';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Bi-folds & Extensions',
  'Windows & Bays',
  'Doors & Porches',
  'Roof Lanterns & Skylights',
];

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  serviceRef: string;
  description: string;
  src: string;
  isUserAdded?: boolean;
}

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'bifold-extension-exterior',
    title: 'Multi-panel aluminium bi-fold doors',
    category: 'Bi-folds & Extensions',
    serviceRef: 'Doors',
    description: 'Wide-span rear extension opening fitted with slimline black aluminium bi-fold doors.',
    src: '/assets/projects/bifold_extension_exterior.jpg',
  },
  {
    id: 'bifold-extension-interior',
    title: 'Rear extension glazing — interior view',
    category: 'Bi-folds & Extensions',
    serviceRef: 'Doors',
    description: 'View from inside a newly constructed extension framing the garden through dark aluminium glazing.',
    src: '/assets/projects/bifold_extension_interior.jpg',
  },
  {
    id: 'bifold-white-closed',
    title: 'Three-panel bi-fold doors (closed)',
    category: 'Bi-folds & Extensions',
    serviceRef: 'Doors',
    description: 'On-site installation of a white-framed, black-bordered three-leaf bi-fold set.',
    src: '/assets/projects/bifold_white_closed.jpg',
  },
  {
    id: 'bifold-white-open',
    title: 'Three-panel bi-fold doors (fully open)',
    category: 'Bi-folds & Extensions',
    serviceRef: 'Doors',
    description: 'The same three-leaf bi-fold folded neatly to one side for unobstructed garden access.',
    src: '/assets/projects/bifold_white_open.jpg',
  },
  {
    id: 'bifold-rendered-rear',
    title: 'Rendered rear extension sliding/bi-fold frame',
    category: 'Bi-folds & Extensions',
    serviceRef: 'Doors',
    description: 'Dark-framed rear doors integrated into a newly rendered rear facade.',
    src: '/assets/projects/bifold_rendered_rear.jpg',
  },
  {
    id: 'anthracite-bay-windows',
    title: 'Double-storey anthracite bay windows',
    category: 'Windows & Bays',
    serviceRef: 'Windows and glazing',
    description: 'Replacement ground and first-floor curved bay windows finished in anthracite grey.',
    src: '/assets/projects/anthracite_bay_windows.jpg',
  },
  {
    id: 'white-bay-facade',
    title: 'Full-front white bay window replacement',
    category: 'Windows & Bays',
    serviceRef: 'Windows and glazing',
    description: 'Coordinated upper and lower bay window upgrade across the front elevation.',
    src: '/assets/projects/white_bay_facade.jpg',
  },
  {
    id: 'juliet-balcony-facade',
    title: 'Front elevation windows & Juliet balcony',
    category: 'Windows & Bays',
    serviceRef: 'Roof lanterns, porches and building work',
    description: 'Multi-level residential glazing and French doors framed behind steel balconies.',
    src: '/assets/projects/juliet_balcony_facade.jpg',
  },
  {
    id: 'black-front-door',
    title: 'Traditional black glazed entrance door',
    category: 'Doors & Porches',
    serviceRef: 'Doors',
    description: 'Classic double-glazed black front door fitted carefully within period stone surrounds.',
    src: '/assets/projects/black_front_door.jpg',
  },
  {
    id: 'white-door-interior',
    title: 'Interior entrance door & sidelights',
    category: 'Doors & Porches',
    serviceRef: 'Doors',
    description: 'White entrance door with leaded glazed panels and full-height frosted sidelights.',
    src: '/assets/projects/white_door_interior.jpg',
  },
  {
    id: 'anthracite-brick-porch',
    title: 'Tiled-roof dark grey enclosed porch',
    category: 'Doors & Porches',
    serviceRef: 'Roof lanterns, porches and building work',
    description: 'Full porch glazing with anthracite double doors, top openers, and pitched tiled roof.',
    src: '/assets/projects/anthracite_brick_porch.jpg',
  },
  {
    id: 'composite-door-porch',
    title: 'Contemporary composite front door',
    category: 'Doors & Porches',
    serviceRef: 'Doors',
    description: 'Modern grooved anthracite composite door paired with patterned glass sidelights and transom.',
    src: '/assets/projects/composite_door_porch.jpg',
  },
  {
    id: 'white-upvc-porch',
    title: 'White uPVC porch enclosure',
    category: 'Doors & Porches',
    serviceRef: 'Roof lanterns, porches and building work',
    description: 'Bright uPVC front porch featuring decorative central door glass and Georgian bar windows.',
    src: '/assets/projects/white_upvc_porch.jpg',
  },
  {
    id: 'pyramid-roof-lantern',
    title: 'Pyramid roof lantern',
    category: 'Roof Lanterns & Skylights',
    serviceRef: 'Roof lanterns, porches and building work',
    description: 'Black-framed pyramid roof lantern bringing overhead daylight into a rear flat-roof extension.',
    src: '/assets/projects/pyramid_roof_lantern.jpg',
  },
  {
    id: 'flat-roof-skylight-side',
    title: 'Recessed flat roof skylight',
    category: 'Roof Lanterns & Skylights',
    serviceRef: 'Roof lanterns, porches and building work',
    description: 'Flush-mounted low-profile skylight set cleanly against a rendered side wall.',
    src: '/assets/projects/flat_roof_skylight_side.jpg',
  },
  {
    id: 'flat-roof-skylight-deck',
    title: 'Architectural flat glass roof light',
    category: 'Roof Lanterns & Skylights',
    serviceRef: 'Roof lanterns, porches and building work',
    description: 'Oversized black-bordered roof light installed cleanly during flat-roof construction.',
    src: '/assets/projects/flat_roof_skylight_deck.jpg',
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
