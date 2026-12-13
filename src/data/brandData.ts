export type PageRoute = '/' | '/remodeling' | '/handyman' | '/work';

export const BRAND_INFO = {
  name: 'Kiany Construction',
  shortName: 'KIANY CONSTRUCTION',
  handle: '@kiany.construction',
  instagramUrl: 'https://www.instagram.com/kiany.construction/',
  email: 'Kianyconstruction@yahoo.com',
  tagline: 'Remodeling & Handyman Services',
  location: 'Orange County, California',
  regionLabel: 'Serving Orange County, CA',
} as const;

export const GENERATED_IMAGES = {
  heroLiving: '/src/assets/images/hero_oc_remodeling_1797156099818.jpg',
  kitchenShowcase: '/src/assets/images/kitchen_transformation_1797156101213.jpg',
  bathroomShowcase: '/src/assets/images/bathroom_spa_renovation_1797156102544.jpg',
  interiorCraft: '/src/assets/images/interior_craftsmanship_1797156101227.jpg',
  handymanTools: '/src/assets/images/handyman_workshop_tools_1797156102764.jpg',
  transformationWide: '/src/assets/images/before_after_remodel_1797156103401.jpg',
} as const;

export interface ShowcaseItem {
  id: string;
  number: string;
  title: string;
  category: 'Remodeling' | 'Handyman Services';
  focus: string;
  summary: string;
  scopePoints: string[];
  image: string;
  imageAlt: string;
  visualNote: string;
}

export const REMODELING_SHOWCASES: ShowcaseItem[] = [
  {
    id: 'kitchens',
    number: '01',
    title: 'Kitchen Remodeling & Architectural Islands',
    category: 'Remodeling',
    focus: 'Cabinetry, Surfaces & Open-Plan Flow',
    summary:
      'Clean-lined residential kitchen upgrades designed for modern California living—combining custom cabinetry installation, quartz waterfall islands, tile backsplashes, and precision finish trim.',
    scopePoints: [
      'Cabinet installation, hardware alignment, and pantry millwork',
      'Waterfall island framing, stone countertop coordination, and tile backsplash finishing',
      'Drywall, plastering, recessed fixture cutouts, and crisp interior paint',
    ],
    image: GENERATED_IMAGES.kitchenShowcase,
    imageAlt: 'Concept architectural showcase of a modern California kitchen remodel with white oak and deep teal cabinetry',
    visualNote: 'Architectural Concept Visual',
  },
  {
    id: 'bathrooms',
    number: '02',
    title: 'Bathroom Renovations & Stone Surfaces',
    category: 'Remodeling',
    focus: 'Vanities, Tilework & Frameless Enclosures',
    summary:
      'Calm, spa-inspired primary and guest bathroom renovations featuring floating white oak vanities, large-format travertine or porcelain tilework, and crisp modern hardware.',
    scopePoints: [
      'Floating vanity mounting, mirror framing, and bath accessory installation',
      'Large-format wall and floor tile preparation and precision grouting',
      'Moisture-ready drywall finishing, trim carpentry, and clean paintwork',
    ],
    image: GENERATED_IMAGES.bathroomShowcase,
    imageAlt: 'Concept architectural showcase of a modern bathroom renovation with floating wood vanity and walk-in stone shower',
    visualNote: 'Architectural Concept Visual',
  },
  {
    id: 'interiors',
    number: '03',
    title: 'Interior Renovations & Custom Millwork',
    category: 'Remodeling',
    focus: 'Built-Ins, Flooring & Architectural Trim',
    summary:
      'Whole-room interior transformations that brighten living spaces—pairing wide-plank hardwood flooring, custom recessed shelving, architectural casing, and clean plaster walls.',
    scopePoints: [
      'Wide-plank hardwood, engineered wood, and luxury vinyl plank flooring',
      'Custom recessed built-in cabinetry, floating shelves, and accent wall trim',
      'Door casing, baseboards, interior doors, and smooth wall resurfacing',
    ],
    image: GENERATED_IMAGES.interiorCraft,
    imageAlt: 'Concept architectural showcase of custom white oak built-in shelving and wide-plank hardwood flooring',
    visualNote: 'Architectural Concept Visual',
  },
];

export const HANDYMAN_SERVICES: ShowcaseItem[] = [
  {
    id: 'finish-carpentry',
    number: '01',
    title: 'Finish Carpentry, Doors & Trim Upgrades',
    category: 'Handyman Services',
    focus: 'Doors, Baseboards & Custom Shelving',
    summary:
      'Clean mitered corners, true-hung interior doors, and sturdy architectural shelving that sharpen the look of every room without a full gut remodel.',
    scopePoints: [
      'Interior door alignment, hinge replacement, and smart lock or handle sets',
      'Baseboard, crown molding, casing repair, and accent wall wainscoting',
      'Custom closet organizers, mudroom benches, and floating wall shelves',
    ],
    image: GENERATED_IMAGES.handymanTools,
    imageAlt: 'Craftsman installing precision cabinet hardware with professional cordless tools on a sunlit oak surface',
    visualNote: 'Craftsmanship Showcase',
  },
  {
    id: 'interior-repairs',
    number: '02',
    title: 'Drywall Patching, Texture & Interior Painting',
    category: 'Handyman Services',
    focus: 'Wall Restoration & Crisp Finishes',
    summary:
      'Seamless drywall repair, texture matching, caulking, and fresh interior paintwork that restore walls and ceilings to a clean, uniform finish.',
    scopePoints: [
      'Drywall hole patching, seam repair, and smooth or light-texture blending',
      'Interior room, accent wall, trim, and cabinet door touch-up painting',
      'Window and trim caulking, weatherstripping, and surface prep',
    ],
    image: GENERATED_IMAGES.interiorCraft,
    imageAlt: 'Smooth newly finished residential walls, custom millwork, and clean baseboard lines',
    visualNote: 'Architectural Concept Visual',
  },
  {
    id: 'home-upgrades',
    number: '03',
    title: 'Cabinet Hardware, Mounting & Home Improvements',
    category: 'Handyman Services',
    focus: 'Punch Lists & Everyday Property Care',
    summary:
      'Dependable, detail-driven execution for residential punch lists—mounting heavy fixtures into studs, updating cabinet pulls, and refreshing worn interior elements.',
    scopePoints: [
      'Kitchen and bath cabinet pulls, hinges, soft-close drawer adjustments',
      'TV wall mounting, heavy mirrors, shelving anchors, and window treatments',
      'Pre-sale or move-in property refresh punch lists across Orange County',
    ],
    image: GENERATED_IMAGES.transformationWide,
    imageAlt: 'Bright transformed Southern California open-plan living space with clean modern finishes',
    visualNote: 'Architectural Concept Visual',
  },
];

export const PORTFOLIO_GALLERY = [
  {
    id: 'open-concept-living',
    title: 'Open-Concept Living & Beam Integration',
    category: 'Remodeling' as const,
    subtitle: 'Full Interior Upgrade · Concept Study',
    image: GENERATED_IMAGES.heroLiving,
    alt: 'Open-plan California living room and kitchen remodel with exposed wood beams and sunlit glass sliders',
    description:
      'Seamless indoor-outdoor living layout featuring warm European oak flooring, architectural ceiling beams, and bright open kitchen sightlines.',
  },
  {
    id: 'teal-oak-kitchen',
    title: 'Deep Teal & Rift-Cut Oak Kitchen Concept',
    category: 'Remodeling' as const,
    subtitle: 'Kitchen Transformation · Concept Study',
    image: GENERATED_IMAGES.kitchenShowcase,
    alt: 'Modern California kitchen with deep teal lower cabinets, white oak pantry, and quartz waterfall island',
    description:
      'Balanced material palette pairing muted deep teal lower cabinetry with warm white oak millwork and a honed waterfall quartz island.',
  },
  {
    id: 'travertine-spa-bath',
    title: 'Travertine & Floating Oak Primary Bath',
    category: 'Remodeling' as const,
    subtitle: 'Bathroom Remodel · Concept Study',
    image: GENERATED_IMAGES.bathroomShowcase,
    alt: 'Primary bathroom renovation with floating white oak vanity and frameless glass travertine shower',
    description:
      'Minimalist bathroom architecture combining warm limestone tilework, custom floating vanity cabinetry, and crisp matte fixtures.',
  },
  {
    id: 'custom-builtin-millwork',
    title: 'Recessed Oak Millwork & Flooring Finish',
    category: 'Remodeling' as const,
    subtitle: 'Interior Carpentry · Concept Study',
    image: GENERATED_IMAGES.interiorCraft,
    alt: 'Built-in white oak cabinet wall and hardwood floor upgrade in a bright living room',
    description:
      'Flush floor-to-ceiling storage millwork paired with smooth plaster wall finishing and continuous wide-plank oak flooring.',
  },
  {
    id: 'precision-hardware-install',
    title: 'Cabinetry Hardware & Precision Finish Work',
    category: 'Handyman Services' as const,
    subtitle: 'Handyman & Finish Carpentry · Showcase',
    image: GENERATED_IMAGES.handymanTools,
    alt: 'Precision cordless driver, level, and measuring tape during cabinet hardware installation',
    description:
      'Measured hardware placement, soft-close hinge tuning, and detail carpentry performed with clean worksite protection.',
  },
  {
    id: 'coastal-living-refresh',
    title: 'Bright Living & Dining Surface Transformation',
    category: 'Handyman Services' as const,
    subtitle: 'Property Improvement · Concept Study',
    image: GENERATED_IMAGES.transformationWide,
    alt: 'Renovated open living and dining room with crisp white walls and oak ceiling beams',
    description:
      'Cohesive interior refresh combining wall resurfacing, recessed lighting trims, floor installation, and custom dining beam accents.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Scope & Walkthrough',
    detail:
      'Share your project goals, measurements, or photos. We review the space carefully and align on practical options before any work begins.',
  },
  {
    number: '02',
    title: 'Clear Project Estimate',
    detail:
      'Receive a straightforward breakdown of scope, timeline expectations, and material considerations tailored to your Orange County home.',
  },
  {
    number: '03',
    title: 'Clean, Respectful Execution',
    detail:
      'We protect adjacent flooring and furnishings, maintain an organized worksite, and communicate progress clearly at every stage.',
  },
  {
    number: '04',
    title: 'Final Detail Walkthrough',
    detail:
      'Every seam, latch, reveal, and finish line is inspected with you so the completed space looks cohesive and built to last.',
  },
];
