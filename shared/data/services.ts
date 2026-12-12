export type VehicleSize = 'car' | 'suv' | 'truck' | 'largeSuv' | 'rv' | 'tractor';

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  price: Record<string, number>;
  pricingType: 'fixed' | 'custom' | 'variable';
  squareName: string;
  seo: {
    title: string;
    description: string;
  };
  features: string[];
  duration: string | Record<string, string>;
  badge?: string | null;
  highlight?: boolean;
  image?: string;
  isSpecialty?: boolean;
  bestFor?: string;
  priceNote?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  seo?: {
    title: string;
    description: string;
  };
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  priceBySize?: Partial<Record<VehicleSize, number>>;
  duration: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  { 
    id: 'interior-detailing', 
    slug: 'interior-detailing',
    name: 'Interior Detailing', 
    description: 'I offer three levels of interior detailing, from routine upkeep to deep restoration. The work can include vacuuming, compressed-air cleaning, steam, upholstery shampoo, hot-water extraction, glass cleaning, stain treatment, pet hair removal, and odor-source cleaning.',
    image: '/gallery/takeout/20210629_204424.webp',
    seo: {
      title: 'Interior Car Detailing Bellevue & Omaha | Prices From $139',
      description: 'Interior car detailing in Bellevue and Omaha from $139, with maintenance cleaning, vacuuming, shampoo, extraction, stain treatment, and pet-hair options.'
    }
  },
  { 
    id: 'exterior-detailing', 
    slug: 'exterior-detailing',
    name: 'Exterior Detailing', 
    description: 'Exterior cleaning for road film, bugs, dirty wheels, bonded contamination, and paint that feels rough after normal washing. I clean and protect the finish; paint defects that need machine polishing are handled separately.',
    image: '/gallery/takeout/20220520_195826.webp',
    seo: {
      title: 'Exterior Car Detailing Omaha & Bellevue | Bryan\'s Detailing',
      description: 'Exterior car detailing in Omaha and Bellevue with careful washing, paint decontamination, clay treatment, and durable protection.'
    }
  },
  { 
    id: 'full-detailing', 
    slug: 'full-detailing',
    name: 'Full Detailing Packages', 
    description: 'Complete inside-and-out detailing in one appointment. Choose a full detail, a deeper showroom package, new-car protection, pre-sale work, or regular maintenance.',
    image: '/gallery/takeout/20230507_162319.webp',
    seo: {
      title: 'Full Car Detailing Bellevue & Omaha | Inside and Out',
      description: 'Complete inside-and-out car detailing in Bellevue and Omaha. Interior cleaning, exterior hand wash, decontamination, wheels, tires, and protection.'
    }
  },
  { 
    id: 'paint-correction', 
    slug: 'paint-correction',
    name: 'Paint Correction', 
    description: 'Machine polishing for swirl marks, oxidation, wash haze, and light scratches. I inspect the paint and perform a test spot so I can improve clarity and gloss without removing more clear coat than is safe.',
    image: '/gallery/takeout/20260502_192636.webp',
    seo: {
      title: 'Paint Correction Omaha & Bellevue | Swirl Mark Removal',
      description: 'Professional paint correction in Bellevue and Omaha for eligible swirl marks, oxidation, haze, and light scratches. Paint inspection required.'
    }
  },
  { 
    id: 'protection', 
    slug: 'ceramic-coating',
    name: 'Ceramic Coating', 
    description: 'I install certified System X ceramic coatings for longer-lasting gloss, chemical and UV resistance, water beading, and easier washing. I inspect and prepare the paint before coating it.',
    image: '/gallery/takeout/20230513_182328.webp',
    seo: {
      title: 'Ceramic Coating Omaha & Bellevue | System X Certified',
      description: 'Certified System X ceramic coating installation in Bellevue for Omaha-area vehicles. Paint preparation, correction, coating, and aftercare included.'
    }
  },
  { 
    id: 'maintenance', 
    slug: 'maintenance-plans',
    name: 'Maintenance Detailing', 
    description: 'Routine upkeep for vehicles I have already detailed or vehicles that were recently cleaned, corrected, or ceramic coated. Includes a safe hand wash, quick interior cleanup, glass, tires, and a protection refresh.',
    image: '/gallery/takeout/20230420_162911.webp',
    seo: {
      title: 'Maintenance Detailing Omaha & Bellevue | Bryan\'s',
      description: 'Routine maintenance detailing in Omaha and Bellevue for recently detailed or ceramic-coated vehicles, including safe washing and interior upkeep.'
    }
  },
  {
    id: 'rv-boat-detailing',
    slug: 'rv-boat-detailing',
    name: 'RV, Boat & Equipment Detailing',
    description: 'RV and boat detailing around Bellevue and Omaha, including wash and wax, bug removal, gel coat cleaning, oxidation removal, machine polishing, and UV sealant protection.',
    image: '/gallery/takeout/20250421_150404.webp',
    seo: {
      title: 'RV & Boat Detailing | Omaha & Bellevue',
      description: 'RV and boat detailing around Bellevue and Omaha, including wash and wax, bug removal, gel-coat cleaning, oxidation removal, and UV protection.'
    }
  },
  {
    id: 'tractor-detailing',
    slug: 'tractor-farm-equipment',
    name: 'Tractor & Farm Equipment',
    description: 'Tractor and farm equipment cleaning for mud, grease, dust, cab interiors, glass, and exterior buildup. Mobile heavy equipment detailing available by quote.',
    image: '/gallery/takeout/20230513_100433.webp',
    seo: {
      title: 'Farm Equipment Cleaning Services | Omaha Metro',
      description: 'Mobile tractor and equipment cleaning around Bellevue and Omaha for mud, grease, dust, cab interiors, glass, and exterior buildup.'
    }
  }
];

export const VEHICLE_SIZES = [
  { id: 'car', name: 'Sedan / Coupe', examples: 'Civic, Camry, Mustang', icon: '🚗' },
  { id: 'suv', name: 'Small SUV / Crossover', examples: 'RAV4, CR-V, Equinox', icon: '🚙' },
  { id: 'truck', name: 'Truck / Large SUV', examples: 'F-150, Explorer, Pilot, Tahoe', icon: '🛻' },
  { id: 'largeSuv', name: 'XL Vehicle / Van', examples: 'Suburban, Expedition, minivan, Sprinter', icon: '🚐' },
];

export function formatVehicleSizeName(size: { name: string; examples?: string }) {
  return size.examples ? `${size.name} (${size.examples})` : size.name;
}

export const SPECIALTY_SIZES = [
  { id: 'rv', name: 'RV / Boat / Trailer', icon: '🏠' },
  { id: 'tractor', name: 'Tractor / Equipment', icon: '🚜' },
];

export const ADD_ONS: AddOn[] = [
  { id: 'pet-hair', name: 'Pet Hair Removal', price: 75, duration: '30 mins', description: '$75 for light to moderate pet hair on Maintenance Interior or Signature Interior. Typical heavy pet hair is included in Interior Restoration. Embedded hair is quoted after photos.' },
  { id: 'smoke-odor', name: 'Ozone Odor Elimination', price: 125, duration: '1-2 hours', description: '$125. Bellevue drop-off. Ozone only, after the odor source has already been cleaned. This does not include the interior detail. Smoke, pet, mildew, or food odors that still need the cabin cleaned are Odor Elimination, from $299, which includes that clean and the ozone treatment.' },
  { id: 'engine-bay', name: 'Engine Bay Detail', price: 50, duration: '45 mins', description: '$50. Low-pressure cleaning and degreasing with careful attention around sensitive components, followed by dressing where appropriate.' },
  { id: 'headlight', name: 'Headlight Restoration', price: 100, duration: '60-90 mins', description: '$100 per pair. Wet sanding and polishing are used when needed, then the lenses are protected against UV exposure. This is not included in the Pre-Sale Detail.' },
  { id: 'targeted-extraction', name: 'Shampoo & Hot Water Extraction', price: 60, duration: '45 mins', description: '$60 for a small carpet or upholstery area on a visit that does not already include extraction. Multiple seats, large spills, or a heavily soiled cabin need Interior Restoration instead.' },
  { id: 'clay-decon', name: 'Clay & Decontamination Upgrade', price: 75, duration: '45-75 mins', description: '$75. Add this only to a visit that does not already include clay and iron removal, such as a maintenance wash. Premium Wash & Wax, Signature Full Detail, polish, correction, and ceramic packages already include it.' },
  {
    id: 'system-x-glass-plus',
    name: 'System X Glass+ Windshield Protection',
    price: 149,
    duration: '45 mins',
    description: 'System X Glass+ on the windshield for hydrophobic clarity and easier bug, ice, and road-film removal. Already included with Pro+, MAX G+, and Phantom 2K packages.'
  },
  {
    id: 'system-x-wheel-plus',
    name: 'System X Wheel+ Face Protection',
    price: 299,
    priceBySize: { car: 299, suv: 329, truck: 349, largeSuv: 379 },
    duration: '1.5 hours',
    description: 'Wheel-face decontamination and System X Wheel+ protection against brake dust, heat, pitting, and corrosion. Already included with MAX G+ and Phantom 2K.'
  },
  {
    id: 'system-x-interior-protection',
    name: 'System X Complete Interior Protection',
    price: 399,
    priceBySize: { car: 399, suv: 449, truck: 449, largeSuv: 499 },
    duration: '2 hours',
    description: 'System X LVP on leather, vinyl, and plastic plus Textile protection on carpet and fabric. Must be paired with a clean or freshly detailed interior.'
  },
  {
    id: 'system-x-revive-trim',
    name: 'System X Revive Trim Restoration',
    price: 199,
    priceBySize: { car: 199, suv: 229, truck: 249, largeSuv: 279 },
    duration: '1.5 hours',
    description: 'Restores faded unpainted exterior plastic and trim, then adds durable UV and hydrophobic protection with System X Revive.'
  },
];

export const SERVICES: Service[] = [
  // --- INTERIOR ---
  {
    id: 'maintenance-interior',
    categoryId: 'interior-detailing',
    name: 'Maintenance Interior',
    shortDescription: 'For a cabin that is already in good shape: vacuum, wipe-down, glass, and light spots. No shampoo and no extraction.',
    longDescription: 'Maintenance Interior is for a cabin that is already in good shape. I vacuum, blow out tight areas, wipe the dash, console, doors, plastics, and mats, clean the glass, and treat light spots. There is no shampoo and no extraction. Normal daily mess belongs in Signature Interior. Stains, spills, embedded dirt, and heavy pet hair belong in Interior Restoration.',
    price: { car: 139, suv: 159, truck: 179, largeSuv: 199 },
    pricingType: 'fixed',
    squareName: 'Maintenance Interior',
    seo: {
      title: 'Maintenance Interior Cleaning | Bellevue & Omaha From $139',
      description: 'Maintenance interior cleaning in Bellevue and Omaha from $139 for regularly maintained vehicles needing vacuuming, mats, glass, and light spot cleaning.'
    },
    features: [
      'Thorough interior and trunk vacuum',
      'Compressed-air blowout for cracks and crevices',
      'Dash, console, door, and plastic cleaning',
      'Floor mat cleaning',
      'Interior glass cleaning',
      'Light spot cleaning'
    ],
    duration: '2-2.5 hours',
    bestFor: 'Regularly maintained vehicles without heavy stains, major pet hair, spills, strong odors, or neglected interiors.',
    badge: 'From $139',
    image: '/gallery/takeout/20210629_204424.webp'
  },
  {
    id: 'interior-detail',
    categoryId: 'interior-detailing',
    name: 'Signature Interior Detail',
    shortDescription: 'For normal daily mess. More time on cupholders, doors, mats, and light stains. Still no full carpet extraction.',
    longDescription: 'Signature Interior is the interior service I recommend for most daily drivers. It covers normal dust, crumbs, dirty mats, cupholders, door panels, and light stains, with more time than a maintenance wipe-down. It does not include full carpet extraction. If the cabin is already clean, Maintenance Interior is enough. Stains, spills, embedded dirt, and heavy pet hair need Interior Restoration.',
    price: { car: 179, suv: 199, truck: 209, largeSuv: 229 },
    pricingType: 'fixed',
    squareName: 'Signature Interior Detail',
    seo: {
      title: 'Interior Car Detailing Bellevue & Omaha | Prices From $179',
      description: 'Professional interior car detailing in Bellevue and Omaha. Vacuuming, compressed-air cleaning, light stain treatment, and pet-hair options.'
    },
    features: [
      'Interior and trunk vacuum',
      'Compressed-air blowout for cracks and crevices',
      'Plastic and vinyl cleaning',
      'Cupholder and console cleaning',
      'Door panel and pocket cleaning',
      'Interior glass cleaning',
      'Light stain spot treatment',
      'Rubber mat and carpet mat cleaning',
      'Interior dressing on applicable plastics',
      'Door jamb wipe down'
    ],
    duration: '2-3.5 hours',
    bestFor: 'Daily drivers with normal dust, crumbs, dirty mats, light stains, and interior buildup.',
    badge: 'Popular',
    image: '/gallery/takeout/20210629_204424.webp'
  },
  {
    id: 'interior-reset',
    categoryId: 'interior-detailing',
    name: 'Interior Restoration',
    shortDescription: 'Deep interior cleaning with hot water extraction for heavy dirt, fabric stains, pet hair, spills, and odor sources.',
    longDescription: 'Interior Restoration is for stains, spills, embedded dirt, and heavy pet hair. It includes the Signature Interior cleaning, plus shampoo and hot-water extraction. Typical heavy pet hair is included. The $75 pet-hair add-on is only for Maintenance or Signature when the hair is light to moderate. I clean a mild odor source. Heavy smoke, urine, and mildew need Odor Elimination, which includes the interior clean.',
    price: { car: 249, suv: 279, truck: 289, largeSuv: 309 },
    pricingType: 'fixed',
    squareName: 'Deep Interior Restoration',
    seo: {
      title: 'Interior Restoration Bellevue & Omaha | From $249',
      description: 'Interior restoration in Bellevue and Omaha with shampooing, hot-water extraction, heavy stain treatment, pet-hair removal, and odor-source cleaning.'
    },
    features: [
      'Everything in Signature Interior Detail',
      'Hot water extraction for fabric and carpet',
      'Steam cleaning where safe for the material',
      'Upholstery shampoo',
      'Pet hair removal',
      'Seat track and rail cleaning',
      'Headliner spot cleaning where safe',
      'Mild odor-source cleaning'
    ],
    duration: '4-6 hours',
    bestFor: 'Neglected interiors, heavy pet hair, spills, stains, used cars, and family vehicles.',
    badge: 'Deep Restoration',
    image: '/gallery/takeout/20221116_000144.webp'
  },

  // --- EXTERIOR ---
  {
    id: 'exterior-enhancement',
    categoryId: 'exterior-detailing',
    name: 'Premium Wash & Wax',
    shortDescription: 'Exterior hand wash, wheel cleaning, iron removal, clay bar treatment, and paint sealant for gloss and protection.',
    longDescription: 'I recommend Premium Wash & Wax when the paint feels rough or still looks dull after a normal wash. I foam and hand wash the vehicle, clean the wheels and tires, remove bugs and bonded contamination, clay the paint, clean the exterior glass, dress the tires and applicable trim, and finish with a durable paint sealant.',
    price: { car: 149, suv: 169, truck: 189, largeSuv: 209 },
    pricingType: 'fixed',
    squareName: 'Premium Wash & Wax',
    seo: {
      title: 'Exterior Detailing Bellevue NE | Wash & Wax Omaha',
      description: 'Exterior detailing with foam pre-wash, hand washing, wheel cleaning, iron removal, clay treatment, and paint sealant in Bellevue and Omaha.'
    },
    features: [
      'Foam pre-wash and contact hand wash',
      'Wheel face, barrel, tire, and wheel well cleaning',
      'No-sling tire dressing',
      'Clay bar treatment',
      'Iron fallout removal',
      'Paint sealant application',
      'Exterior glass cleaning',
      'Exterior trim dressing where needed'
    ],
    duration: '2-3 hours',
    bestFor: 'Vehicles with rough paint, road film, bug residue, dirty wheels, and light exterior contamination.',
    badge: 'Best-Seller',
    highlight: true,
    image: '/gallery/takeout/20220520_195826.webp'
  },
  {
    id: 'paint-enhancement-polish',
    categoryId: 'exterior-detailing',
    name: 'Paint Enhancement Polish',
    shortDescription: 'Single-stage machine polishing for dull paint, light swirl marks, wash haze, oxidation, and improved gloss.',
    longDescription: 'I recommend Paint Enhancement Polish when the paint looks dull, hazy, or lightly swirled from automatic washes or poor washing. I decontaminate the paint, clay it, perform a single-stage machine polish, inspect the finish, and apply paint sealant. The goal is better gloss and clarity, not deep scratch removal.',
    price: { car: 349, suv: 399, truck: 449, largeSuv: 499 },
    pricingType: 'fixed',
    squareName: 'Paint Enhancement Polish',
    seo: {
      title: 'Paint Polishing Bellevue NE | Restore Gloss in Omaha',
      description: 'Single-stage machine polishing in Bellevue and Omaha to reduce light swirl marks, improve clarity, and restore gloss to dull or hazy paint.'
    },
    features: [
      'Full decontamination wash included',
      'One machine-polish step for gloss',
      'Reduces light swirls and wash haze',
      'Deep scratches stay',
      'Paint sealant after the polish',
      'Prep wash, clay bar, and iron removal included'
    ],
    duration: '4-5 hours',
    bestFor: 'Vehicles with dull paint, light swirls, wash haze, oxidation, or paint that needs gloss before protection.',
    badge: 'Paint Gloss',
    image: '/gallery/takeout/20230513_182328.webp'
  },

  // --- PAINT CORRECTION ---
  {
    id: 'paint-correction-l1',
    categoryId: 'paint-correction',
    name: 'Paint Correction (Level 1)',
    shortDescription: 'A longer single polish step after a paint inspection and test spot, for moderate wash swirls on paint that is still in decent shape.',
    longDescription: 'Level 1 is one polishing step, with more time than Paint Enhancement. I inspect the paint and do a test spot first, then polish moderate wash swirls, towel marks, and haze that can be improved safely. It is for paint that is still in decent shape, not for heavy neglect. Deep scratches may improve and still be there. Heavy swirls and neglected paint need Level 2.',
    price: { car: 499, suv: 549, truck: 599, largeSuv: 649 },
    pricingType: 'custom',
    squareName: 'Paint Correction (Level 1)',
    seo: {
      title: 'Level 1 Paint Correction | Bellevue & Omaha NE',
      description: 'Level 1 paint correction in Bellevue and Omaha for moderate swirl marks, wash haze, light scratches, improved clarity, and deeper gloss.'
    },
    features: ['Single-stage machine polishing', 'Paint decontamination', 'Swirl mark reduction', 'Panel wipe inspection', 'Paint depth check where needed'],
    duration: '6-8 hours',
    bestFor: 'Moderate wash swirls on paint that is still in decent shape.',
    image: '/gallery/takeout/img_20210916_144041.webp'
  },
  {
    id: 'paint-correction-l2',
    categoryId: 'paint-correction',
    name: 'Paint Correction (Level 2)',
    shortDescription: 'Two polishing steps, cut then refine, for heavy swirls and neglected paint. Most jobs take 1–2 days at Bellevue drop-off.',
    longDescription: 'Level 2 uses two polishing steps: a cutting step, then a refining step. It is for heavy swirls, oxidation, and neglected paint, and it is done as Bellevue drop-off. On a sedan the price is close to Level 1. The real difference is the second polishing step and the extra day. Scratches through the clear coat may look better and still be there.',
    price: { car: 550, suv: 650, truck: 750, largeSuv: 850 },
    pricingType: 'custom',
    squareName: 'Paint Correction (Level 2)',
    seo: {
      title: 'Two-Stage Paint Correction | Bellevue & Omaha NE',
      description: 'Two-stage paint correction in Bellevue and Omaha for heavier swirl marks, wash scratches, oxidation, improved clarity, and gloss restoration.'
    },
    features: ['Two-stage compounding and polishing', 'Heavy swirl mark reduction', 'Finishing polish for gloss', 'Ceramic coating prep available', 'Paint inspection under lighting'],
    duration: '1-2 Days',
    bestFor: 'Heavy swirls, oxidation, and neglected paint that need a second polishing step.',
    highlight: true,
    badge: 'Heavy Correction',
    image: '/gallery/takeout/20260502_192636.webp'
  },

  // --- SYSTEM X CERAMIC COATING ---
  {
    id: 'system-x-crystal-plus',
    categoryId: 'protection',
    name: 'System X Crystal+ Essential',
    shortDescription: 'Certified entry-level System X protection with paint preparation, gloss enhancement, CARFAX registration, and a 2-year warranty.',
    longDescription: 'I recommend Crystal+ Essential as the entry point to certified System X protection. I safely wash and decontaminate the vehicle, lightly enhance the gloss, prepare the panels, and install System X Crystal+ on the painted surfaces. I register the coating with CARFAX and System X for its 2-year warranty when maintenance requirements are followed.',
    price: { car: 699, suv: 799, truck: 899, largeSuv: 999 },
    pricingType: 'fixed',
    squareName: 'System X Crystal+ Essential',
    seo: {
      title: 'System X Crystal+ Ceramic Coating | Omaha & Bellevue',
      description: 'Certified System X Crystal+ ceramic coating in Bellevue and Omaha with paint decontamination, gloss enhancement, CARFAX registration, and a 2-year warranty.'
    },
    features: [
      'System X Crystal+ on painted surfaces',
      '2-year System X warranty registration',
      'CARFAX coating registration',
      'Wash, iron removal, and clay decontamination',
      'Light gloss-enhancement polish',
      'Panel prep and coating aftercare guide'
    ],
    duration: '1 Day',
    bestFor: 'First-time coating buyers, newer daily drivers, lease vehicles, and owners who want a straightforward entry-level System X package.',
    badge: 'Best Entry Value',
    image: '/gallery/takeout/20230513_182328.webp'
  },
  {
    id: 'system-x-pro-plus',
    categoryId: 'protection',
    name: 'System X Pro+ Signature',
    shortDescription: 'System X Pro+ with paint enhancement, Glass+ windshield protection, and up to 6 years of coverage.',
    longDescription: 'This is the System X package I recommend for a daily driver you plan to keep. I fully decontaminate the vehicle, perform a single-stage paint enhancement, prepare the panels, install Pro+ on the painted surfaces, and add Glass+ to the windshield. Pro+ is an ultra-hydrophobic 9H coating offering up to 6 years of registered protection.',
    price: { car: 1099, suv: 1249, truck: 1399, largeSuv: 1549 },
    pricingType: 'fixed',
    squareName: 'System X Pro+ Signature',
    seo: {
      title: 'System X Pro+ Ceramic Coating Bellevue & Omaha | From $1,099',
      description: 'Certified System X Pro+ ceramic coating in Bellevue for Omaha-area vehicles with paint preparation, correction, Glass+, coating, and aftercare.'
    },
    features: [
      'System X Pro+ on painted surfaces',
      'Up to 6 years of System X protection',
      'CARFAX coating registration',
      'Single-stage machine paint enhancement',
      'System X Glass+ windshield coating',
      'Full decontamination, panel prep, and aftercare guide'
    ],
    duration: '1-2 Days',
    bestFor: 'Daily drivers and newer vehicles whose owners want paint improvement, longer-term coating protection, and windshield protection in one package.',
    badge: 'Most Popular',
    highlight: true,
    image: '/gallery/takeout/20260502_192629.webp'
  },
  {
    id: 'system-x-max-g-plus',
    categoryId: 'protection',
    name: 'System X MAX G+ Ultimate',
    shortDescription: 'Lifetime-warranty System X protection with MAX G+ paint coating, correction, Wheel+, and Glass+ for a complete exterior system.',
    longDescription: 'I build the MAX G+ Ultimate package as a complete exterior protection system. I decontaminate and correct the paint, then install MAX G+ on the paint, badges, and applicable trim, Wheel+ on the wheel faces, and Glass+ on the windshield. MAX G+ is System X\'s highest-gloss single-component coating and is eligible for lifetime warranty registration on automotive applications.',
    price: { car: 1599, suv: 1749, truck: 1899, largeSuv: 2099 },
    pricingType: 'fixed',
    squareName: 'System X MAX G+ Ultimate',
    seo: {
      title: 'System X MAX G+ Ceramic Coating | Omaha & Bellevue',
      description: 'System X MAX G+ ceramic coating with paint correction, Wheel+, Glass+, CARFAX registration, and lifetime-warranty eligibility in Omaha and Bellevue.'
    },
    features: [
      'System X MAX G+ on paint, badges, and applicable trim',
      'Lifetime-warranty registration eligibility',
      'Single-stage paint correction included',
      'System X Wheel+ on wheel faces',
      'System X Glass+ on the windshield',
      'CARFAX registration and coating aftercare plan'
    ],
    duration: '2 Days',
    bestFor: 'High-value vehicles, long-term ownership, maximum gloss, and customers who want paint, wheel, and windshield protection in one package.',
    badge: 'Complete Exterior',
    image: '/gallery/takeout/20230513_182328.webp'
  },
  {
    id: 'system-x-phantom-2k',
    categoryId: 'protection',
    name: 'System X Phantom 2K Bespoke',
    shortDescription: 'Two-part System X protection paired with a vehicle-specific correction plan, Wheel+, and Glass+.',
    longDescription: 'I plan Phantom 2K Bespoke around the specific vehicle and finish. After inspecting the paint, I choose the appropriate one- or two-stage correction, then install Phantom 2K on the paint, badges, and applicable trim, Wheel+ on the wheel faces, and Glass+ on the windshield. Severe defects and specialty finishes receive an individual preparation plan.',
    price: { car: 1999, suv: 2199, truck: 2399, largeSuv: 2599 },
    pricingType: 'custom',
    squareName: 'System X Phantom 2K Bespoke',
    seo: {
      title: 'System X Phantom 2K Ceramic Coating | Omaha',
      description: 'Flagship System X Phantom 2K ceramic coating with paint correction, Wheel+, Glass+, CARFAX registration, and a bespoke exterior protection plan.'
    },
    features: [
      'System X Phantom 2K two-part paint coating',
      'Vehicle-specific one- or two-stage correction plan',
      'System X Wheel+ on wheel faces',
      'System X Glass+ on the windshield',
      'Applicable badges and exterior trim coated',
      'CARFAX registration and detailed aftercare plan'
    ],
    duration: '2-3 Days',
    bestFor: 'Collector cars, specialty finishes, black vehicles, high-end builds, and owners who want the flagship System X coating rather than a one-size-fits-all package.',
    badge: 'Flagship',
    image: '/gallery/takeout/20260502_192629.webp'
  },

  // --- FULL DETAIL ---
  {
    id: 'full-detail-package',
    categoryId: 'full-detailing',
    name: 'Signature Full Detail',
    shortDescription: 'Full car detail package with interior cleaning, exterior hand wash, paint decontamination, and paint sealant.',
    longDescription: 'I recommend Signature Full Detail when you want the inside and outside handled in one appointment. I combine the Signature Interior Detail with Premium Wash & Wax so the cabin is cleaned while the exterior is hand washed, decontaminated, and protected.',
    price: { car: 279, suv: 319, truck: 359, largeSuv: 399 },
    pricingType: 'fixed',
    squareName: 'Signature Full Detail',
    seo: {
      title: 'Full Car Detailing Bellevue & Omaha | From $279',
      description: 'Complete inside-and-out car detailing in Bellevue and Omaha with interior cleaning, exterior hand wash, decontamination, wheels, tires, and protection.'
    },
    features: [
      'Signature Interior Detail',
      'Premium Wash & Wax',
      'Wheel and tire cleaning',
      'Interior and exterior bundle pricing',
      'Complete inside-and-out detail'
    ],
    duration: '4-6 hours',
    bestFor: 'Vehicles that need interior cleaning and exterior detailing in one appointment.',
    badge: 'Best Value',
    image: '/gallery/takeout/20230507_162319.webp'
  },
  {
    id: 'showroom-package',
    categoryId: 'full-detailing',
    name: 'Showroom Package',
    shortDescription: 'For a vehicle that is dirty and dull. Deep interior extraction, a one-step exterior polish, and the engine bay. Plan on a full day.',
    longDescription: 'The Showroom Package is for a vehicle that is actually dirty and dull, including one being sold that needs a real cleanup. I combine Interior Restoration with a one-step paint enhancement polish and clean the engine bay. It is not the lighter pre-sale photo package. Heavy smoke, urine, or mildew still needs Odor Elimination. Deep scratches may need Level 1 or Level 2 instead of the one-step polish. Plan on a full day.',
    price: { car: 499, suv: 549, truck: 599, largeSuv: 649 },
    pricingType: 'fixed',
    squareName: 'Showroom Package',
    seo: {
      title: 'Showroom Detail Package Bellevue & Omaha | From $499',
      description: 'A major interior and exterior improvement package in Bellevue and Omaha with interior restoration, decontamination, and machine polishing.'
    },
    features: [
      'Interior Restoration with shampoo and extraction',
      'One-step paint enhancement polish',
      'Engine bay cleaning included',
      'Mild odor-source cleaning only',
      'Headlights are not included',
      'Plan on a full day'
    ],
    duration: '1 day',
    bestFor: 'Neglected interiors and dull paint, including a vehicle being sold that needs a real cleanup.',
    highlight: true,
    image: '/gallery/takeout/20220520_195826.webp'
  },

  // --- MAINTENANCE ---
  {
    id: 'maintenance-detail',
    categoryId: 'maintenance',
    name: 'Maintenance Plan',
    shortDescription: 'Routine upkeep for vehicles I have already detailed, corrected, or ceramic coated.',
    longDescription: 'I offer the Maintenance Plan to existing clients and recently detailed vehicles. I safely hand wash the exterior, vacuum and wipe down the interior, clean the glass, dress the tires, and refresh the spray sealant so the vehicle stays easier to maintain between full details.',
    price: { car: 119, suv: 139, truck: 159, largeSuv: 179 },
    pricingType: 'fixed',
    squareName: 'Maintenance Plan',
    seo: {
      title: 'Maintenance Car Detailing | Bellevue & Omaha NE',
      description: 'Maintenance detailing for ceramic-coated or recently detailed vehicles with a safe wash, interior upkeep, glass cleaning, and protection refresh.'
    },
    features: [
      'Routine maintenance vacuum',
      'Quick interior wipe down',
      'Glass cleaned inside & out',
      'Safe, scratch-free hand wash',
      'Spray protection sealant refresh',
      'Tire dressing application'
    ],
    duration: '1.5-2 hours',
    bestFor: 'Existing clients, ceramic coated vehicles, and recently detailed vehicles.',
    image: '/gallery/takeout/20230420_162911.webp'
  },

  // --- RV & BOAT ---
  {
    id: 'rv-boat-wash-wax',
    categoryId: 'rv-boat-detailing',
    name: 'RV / Boat Wash & Wax',
    shortDescription: '$22 per foot, $250 minimum. A 25-foot camper is about $550. Heavy oxidation is a different service.',
    longDescription: 'RV / Boat Wash & Wax is $22 per foot with a $250 minimum. A 25-foot camper is about $550. I wash the exterior, remove bugs, clean the wheels and arches, wash the roof where it is safely accessible, and apply sealant. A normal wash is often half a day. A long RV can take a full day or more. The service location needs access to a standard electrical outlet and an outdoor water spigot or hose. Heavy oxidation, black streaks, mold, or excessive buildup is the oxidation service, not this wash.',
    priceNote: '$22 per foot, $250 minimum. A 25-foot camper is about $550. Heavy oxidation is a different service. Time follows the length: often half a day, and a long RV can take a full day or more.',
    price: { rv: 22 },
    pricingType: 'variable',
    squareName: 'RV / Boat Wash & Wax',
    seo: {
      title: 'RV & Boat Wash and Wax | Bellevue & Omaha',
      description: 'RV and boat wash and wax around Bellevue and Omaha with bug removal, accessible roof cleaning, wheel cleaning, and UV-resistant protection.'
    },
    features: [
      'Exterior hand wash',
      'Roof wash (where accessible)',
      'Wheels & arches cleaned',
      'Bug & insect removal',
      'Sealant or wax UV protection'
    ],
    duration: '4-6 hours',
    isSpecialty: true,
    bestFor: 'RVs, campers, trailers, and boats that need exterior cleaning, bug removal, and fresh UV-resistant protection.',
    image: '/gallery/takeout/20250421_150404.webp'
  },
  {
    id: 'rv-boat-oxidation',
    categoryId: 'rv-boat-detailing',
    name: 'Oxidation Removal (RV/Boat)',
    shortDescription: '$40 per foot, $500 minimum, for chalky gel coat. Photos required. Bad gel coat can improve and still not look new.',
    longDescription: 'Oxidation Removal is $40 per foot with a $500 minimum, for chalky RV and boat gel coat. Send photos before I quote it. After I inspect the surface, I wash, machine compound, polish, and protect the gel coat. Bad gel coat can improve and still not look new. The service location needs access to a standard electrical outlet and an outdoor water spigot or hose.',
    priceNote: '$40 per foot, $500 minimum. Photos required. Bad gel coat can improve and still not look new.',
    price: { rv: 40 },
    pricingType: 'variable',
    squareName: 'Oxidation Removal (RV/Boat)',
    seo: {
      title: 'RV & Boat Oxidation Removal | Omaha & Bellevue',
      description: 'Machine compounding and polishing for chalky, faded, oxidized RV and boat gel coat around Bellevue and the Omaha metro.'
    },
    features: [
      'Heavy compound process',
      'Machine surface restoration',
      'Gloss recovery polishing',
      'Sealant application',
      'Improvement-focused restoration'
    ],
    duration: '1-2 Days',
    isSpecialty: true,
    bestFor: 'Chalky, faded, or oxidized RV and boat gel coat that needs machine compounding and gloss restoration.',
    badge: 'Restoration',
    image: '/gallery/takeout/20250421_150404.webp'
  },

  // --- TRACTOR / FARM ---
  {
    id: 'tractor-detailing-service',
    categoryId: 'tractor-detailing',
    name: 'Tractor / Equipment Cleanup',
    shortDescription: '$250 for the first two hours, then $150 per hour. Photos required. You need a safe work area with access to a standard electrical outlet and an outdoor water spigot or hose.',
    longDescription: 'Tractor / Equipment Cleanup is done at your location. The $250 minimum covers the first two hours, then $150 for each additional hour. Send photos of the equipment, the buildup, and the work area before I confirm the job. You need a safe work area with access to a standard electrical outlet and an outdoor water spigot or hose, as with every mobile appointment.',
    priceNote: '$250 covers the first two hours, then $150 per hour. Photos required. You need a safe work area with access to a standard electrical outlet and an outdoor water spigot or hose.',
    price: { tractor: 250 },
    pricingType: 'custom',
    squareName: 'Tractor / Equipment Cleanup',
    seo: {
      title: 'Tractor & Equipment Detailing | Omaha & Bellevue',
      description: 'Mobile tractor and equipment cleaning around Bellevue and Omaha with safe degreasing, pressure washing, cab cleanup, and glass cleaning.'
    },
    features: [
      'Heavy-duty degreasing',
      'Pressure wash of all surfaces',
      'Cab interior wipe down',
      'Mud & heavy dirt removal',
      'Glass clarity restore'
    ],
    duration: '3-6 hours',
    isSpecialty: true,
    bestFor: 'Tractors, farm equipment, and work vehicles with mud, grease, dust, dirty glass, or cab buildup.',
    badge: 'Equipment Cleaning',
    image: '/gallery/takeout/20230513_100433.webp'
  },

  // --- NEW SERVICES ---
  {
    id: 'new-car-detail',
    categoryId: 'full-detailing',
    name: 'New Car Detail & Protection',
    shortDescription: 'Decontamination wash, a light polish when the paint needs it, an interior wipe-down, and a paint sealant. Ceramic coating is separate.',
    longDescription: 'New does not always mean perfect. Dealer prep, transport, and time on the lot can leave light marks and bonded dirt. I wash and decontaminate the paint, polish light dealer-prep marks when needed, wipe down the interior, and apply a paint sealant. Ceramic coating is a separate package and starts at $699. Heavier swirls are quoted as paint correction.',
    price: { car: 349, suv: 399, truck: 449, largeSuv: 499 },
    pricingType: 'custom',
    squareName: 'New Car Detail & Protection',
    seo: {
      title: 'New Car Detailing & Protection | Omaha & Bellevue',
      description: 'New-car detailing in Bellevue and Omaha with paint decontamination, light polishing, and sealant or ceramic-coating protection from day one.'
    },
    features: [
      'Full decontamination wash & clay bar',
      'Dealer prep swirl & scratch removal',
      'Paint depth & defect inspection',
      'Paint sealant. Ceramic coating is a separate package',
      'Interior wipe-down & glass detail',
      'Protect the finish and maintain the vehicle\'s appearance'
    ],
    duration: '4-6 hours',
    bestFor: 'Brand-new vehicles from the dealership that need paint prep and protection before daily driving.',
    badge: 'New Car Special',
    highlight: true,
    image: '/gallery/takeout/fb_img_1669760742808.webp'
  },
  {
    id: 'pre-sale-detail',
    categoryId: 'full-detailing',
    name: 'Pre-Sale Detail Package',
    shortDescription: 'For a vehicle that is already fairly clean and needs to photograph well. Shampoo where needed, a one-step polish, engine bay, and tire dress.',
    longDescription: 'Pre-Sale Detail is for a vehicle that is already fairly clean and needs to look right in listing photos, at trade-in, or at a private showing. I shampoo where the cabin needs it, do a one-step exterior polish, clean the engine bay, and dress the tires. Headlight restoration is a $100 add-on for the pair, not included. A neglected interior and dull paint belong in the Showroom Package. Heavy odors need Odor Elimination. Plan on a full day.',
    price: { car: 399, suv: 449, truck: 499, largeSuv: 549 },
    pricingType: 'fixed',
    squareName: 'Pre-Sale Detail Package',
    seo: {
      title: 'Pre-Sale Car Detailing | Omaha & Bellevue NE',
      description: 'Pre-sale detailing in Bellevue and Omaha with interior shampoo, extraction, exterior machine polishing, engine-bay cleaning, and photo-ready finishing.'
    },
    features: [
      'Interior shampoo where the cabin needs it',
      'One-step paint enhancement polish',
      'Engine bay clean',
      'Tire dress and a photo-ready finish',
      'Headlight restoration is $100 extra, not included',
      'Plan on a full day'
    ],
    duration: '1 day',
    bestFor: 'A fairly clean vehicle being prepared for listing photos, trade-in, or a private showing.',
    badge: 'For selling',
    image: '/gallery/takeout/20250823_084022.webp'
  },
  {
    id: 'odor-elimination',
    categoryId: 'interior-detailing',
    name: 'Odor Elimination Treatment',
    shortDescription: 'Bellevue drop-off. Includes the interior clean, then ozone. Leave the car for the day. The car stays empty during treatment and airs out before pickup.',
    longDescription: 'Odor Elimination is Bellevue drop-off only. The price includes the interior clean, enzyme treatment where it helps, and ozone. It is for smoke, pet, mildew, and food odors that a normal detail will not clear. The car stays empty during ozone and airs out before pickup. Plan on leaving it for the day. The $125 Ozone Odor Elimination add-on is ozone only, after the cabin has already been cleaned. Water leaks, mold, or active contamination must be corrected separately or the odor can return.',
    price: { car: 299, suv: 329, truck: 359, largeSuv: 389 },
    pricingType: 'fixed',
    squareName: 'Odor Elimination Treatment',
    seo: {
      title: 'Car Odor Removal | Bellevue & Omaha NE',
      description: 'Car odor treatment in Bellevue and Omaha for smoke, pets, food spills, mildew smells, and used-car odors after the source is properly cleaned.'
    },
    features: [
      'Bellevue drop-off only',
      'Interior clean included, then ozone',
      'Enzyme treatment where it helps',
      'HVAC and vent deodorizing',
      'Car stays empty during ozone and airs out before pickup',
      'Not an air freshener'
    ],
    duration: '4-5 hours',
    bestFor: 'Vehicles with smoke damage, pet accidents, mildew/flood history, or strong food odors that won\'t go away.',
    badge: 'Odor Treatment',
    image: '/gallery/takeout/20210629_204608.webp'
  },
  {
    id: 'ppf-inquiry',
    categoryId: 'protection',
    name: 'Paint Protection Film (PPF)',
    shortDescription: 'Not on the schedule yet. Send the vehicle and the panels you want covered for a later quote. This cannot be booked online today.',
    longDescription: 'Paint protection film is not on the schedule yet. If you want a later quote, send the vehicle and the panels you want covered, such as the bumper, hood, or full front. I will say when I can install it. You cannot book this online today. Film and ceramic coating do different jobs: film is a physical layer for rock chips, and ceramic coating is for gloss and easier washing.',
    price: { car: 0 },
    pricingType: 'custom',
    squareName: 'Paint Protection Film (PPF)',
    seo: {
      title: 'Paint Protection Film (PPF) | Omaha & Bellevue NE',
      description: 'Ask about paint protection film for bumpers, hoods, mirrors, fenders, and other high-impact areas in Bellevue and Omaha. Custom quote required.'
    },
    features: [
      'Not available to book online today',
      'Later quotes for a bumper, hood, full front, or other panels',
      'Film is a physical layer for rock chips',
      'Ceramic coating is a separate service',
      'Send the vehicle and the panels you want covered'
    ],
    duration: '1-3 Days',
    bestFor: 'Drivers who want a later quote for rock-chip film. This is not a service you can book online today.',
    badge: 'Not on the schedule yet',
    image: '/gallery/takeout/20260502_192711.webp'
  }
];
