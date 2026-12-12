export interface CustomerServiceOption {
  serviceId: string;
  displayName?: string;
  fitLabel: string;
  customerDescription: string;
  customerHighlights?: string[];
  recommended?: boolean;
}

export interface CustomerServiceGroup {
  id: string;
  label: string;
  title: string;
  description: string;
  services: CustomerServiceOption[];
}

export interface SpecialtyServiceOption {
  id: string;
  title: string;
  description: string;
  serviceId?: string;
}

export const CUSTOMER_SERVICE_GROUPS: CustomerServiceGroup[] = [
  {
    id: 'interior',
    label: 'Interior',
    title: 'Interior Detailing',
    description: 'Maintenance is for a cabin that is already in good shape. Signature is for normal daily mess. Restoration is for stains, extraction, spills, and heavy pet hair.',
    services: [
      {
        serviceId: 'maintenance-interior',
        fitLabel: 'Already clean',
        customerDescription: 'The cabin is already in good shape. Vacuum, wipe-down, glass, and light spots. No shampoo and no extraction.',
        customerHighlights: [
          'Thorough vacuum and compressed-air blowout',
          'Dash, console, doors, plastics, mats, and glass wiped clean',
          'No shampoo, extraction, or heavy-condition cleanup',
        ],
      },
      {
        serviceId: 'interior-detail',
        fitLabel: 'Normal daily mess',
        customerDescription: 'More time on cupholders, doors, mats, and light stains than a maintenance wipe-down. Still no full carpet extraction.',
        customerHighlights: [
          'Everything needed for normal dust, crumbs, dirty mats, and buildup',
          'Detailed cupholders, console, door panels, pockets, and jambs',
          'Light stain spot treatment; no full fabric extraction',
        ],
        recommended: true,
      },
      {
        serviceId: 'interior-reset',
        fitLabel: 'Stains, spills, heavy pet hair',
        customerDescription: 'Shampoo and hot-water extraction for stains, spills, embedded dirt, and heavy pet hair. Typical heavy pet hair is included. A mild odor source is cleaned. Heavy smoke, urine, and mildew need Odor Elimination.',
        customerHighlights: [
          'Includes the Signature Interior Detail cleaning steps',
          'Carpet and upholstery shampoo with hot-water extraction',
          'Heavy stains, spills, embedded dirt, and typical heavy pet hair',
        ],
      },
    ],
  },
  {
    id: 'exterior',
    label: 'Exterior',
    title: 'Exterior Detailing',
    description: 'Premium Wash & Wax is the exterior clean and sealant for rough paint, road film, bugs, and dirty wheels. It does not remove swirl marks.',
    services: [
      {
        serviceId: 'exterior-enhancement',
        fitLabel: 'Wash, decontamination, and sealant',
        customerDescription: 'Foam wash, wheels, iron removal, clay, and a paint sealant. Choose Paint Enhancement if the paint looks dull or lightly swirled in the sun.',
        recommended: true,
      },
    ],
  },
  {
    id: 'full-detail',
    label: 'Full Details',
    title: 'Full Details',
    description: 'Signature Full Detail is a normal inside-and-out visit. Showroom is for a dirty, dull vehicle. Pre-Sale is for a fairly clean vehicle that needs to photograph well. New Car Detail adds a sealant, not a ceramic coating.',
    services: [
      {
        serviceId: 'full-detail-package',
        fitLabel: 'Inside and outside',
        customerDescription: 'Signature interior cleaning plus Premium Wash & Wax in one appointment.',
        recommended: true,
      },
      {
        serviceId: 'showroom-package',
        fitLabel: 'Dirty and dull',
        customerDescription: 'Deep interior extraction, a one-step exterior polish, and the engine bay. Plan on a full day. Headlights are not included.',
      },
      {
        serviceId: 'pre-sale-detail',
        fitLabel: 'Already fairly clean',
        customerDescription: 'For listing photos, trade-in, or a showing. Shampoo where needed, a one-step polish, engine bay, and tire dress. Headlight restoration is $100 extra.',
      },
      {
        serviceId: 'new-car-detail',
        fitLabel: 'Just purchased',
        customerDescription: 'Decontamination wash, a light polish when the paint needs it, an interior wipe-down, and a paint sealant. Ceramic coating starts at $699 and is booked separately.',
      },
    ],
  },
  {
    id: 'paint',
    label: 'Paint',
    title: 'Paint Correction',
    description: 'Paint Enhancement is one polish step for light swirls and haze. Level 1 is a longer single step for moderate wash swirls. Level 2 is two steps for heavy swirls and neglected paint.',
    services: [
      {
        serviceId: 'paint-enhancement-polish',
        fitLabel: 'Light swirls and haze',
        customerDescription: 'One polishing step for dull paint, wash haze, and light swirls. It improves gloss. Deep scratches stay.',
      },
      {
        serviceId: 'paint-correction-l1',
        fitLabel: 'Moderate wash swirls',
        customerDescription: 'A longer single step after a paint inspection and test spot. For moderate wash swirls on paint that is still in decent shape.',
        recommended: true,
      },
      {
        serviceId: 'paint-correction-l2',
        fitLabel: 'Heavy swirls, 1–2 days',
        customerDescription: 'Two steps, cut then refine, for heavy swirls and neglected paint. Bellevue drop-off. On a sedan the price is close to Level 1. The real difference is the second step and the extra day.',
      },
    ],
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    title: 'Maintenance Visits',
    description: 'For vehicles I have already detailed, corrected, or ceramic coated. Nothing is billed automatically. Book the next visit when you want it.',
    services: [
      {
        serviceId: 'maintenance-detail',
        fitLabel: 'Already detailed',
        customerDescription: 'A safe wash, quick interior wipe-down, glass, tires, and a protection refresh. Sedans start at $119. This is not a first detail for a neglected vehicle.',
        recommended: true,
      },
    ],
  },
  {
    id: 'ceramic',
    label: 'Ceramic',
    title: 'Ceramic Coating',
    description: 'Crystal+ is the 2-year entry coating on paint that is already in good shape. Pro+ adds a one-step polish and windshield coating. MAX G+ adds wheel faces. Phantom starts with an inspection and does not publish a warranty length here.',
    services: [
      {
        serviceId: 'system-x-crystal-plus',
        fitLabel: '2-year entry coating',
        customerDescription: 'Wash, decontamination, light polish, and Crystal+ on the paint. Glass and wheels are not included. Windshield Glass+ can be added for $149. Wheel-face protection starts at $299.',
      },
      {
        serviceId: 'system-x-pro-plus',
        fitLabel: 'Up to 6 years, most daily drivers',
        customerDescription: 'One-step machine polish, Pro+ on the paint, and Glass+ on the windshield. The package I recommend for most daily drivers.',
        recommended: true,
      },
      {
        serviceId: 'system-x-max-g-plus',
        fitLabel: 'Paint, wheels, and windshield',
        customerDescription: 'One correction step, not two. MAX G+ on the paint, Wheel+ on the wheel faces, and Glass+ on the windshield. Lifetime warranty only if the required maintenance is kept up.',
      },
      {
        serviceId: 'system-x-phantom-2k',
        fitLabel: 'Flagship two-part coating',
        customerDescription: 'Inspection decides one polish step or two, then Phantom 2K, wheel faces, and the windshield. From $1,999.',
      },
    ],
  },
];

export const SPECIALTY_SERVICE_OPTIONS: readonly SpecialtyServiceOption[] = [
  {
    id: 'odor-treatment',
    title: 'Odor Elimination',
    description: 'From $299, Bellevue drop-off. Includes the interior clean, then ozone. The $125 ozone add-on is ozone only, after the cabin is already clean.',
    serviceId: 'odor-elimination',
  },
  {
    id: 'water-intrusion-mold',
    title: 'Water intrusion / mold',
    description: 'Photo review is required so active leaks, moisture, mold, and material condition can be addressed responsibly.',
  },
  {
    id: 'biohazard-contamination',
    title: 'Biohazard / severe contamination',
    description: 'The condition and safety requirements must be reviewed before scope, acceptance, and price can be confirmed.',
  },
  {
    id: 'unusual-pet-hair',
    title: 'Unusual heavy pet hair',
    description: 'Send photos when pet hair is deeply embedded or far beyond a typical interior-restoration appointment.',
  },
  {
    id: 'rv-boat',
    title: 'RV / boat wash and wax',
    description: '$22 per foot, $250 minimum. A 25-foot camper is about $550. A normal wash is often half a day. A long RV can take a full day or more. The service location needs access to a standard electrical outlet and an outdoor water spigot or hose.',
    serviceId: 'rv-boat-wash-wax',
  },
  {
    id: 'tractor-equipment',
    title: 'Tractor / equipment',
    description: '$250 for the first two hours, then $150 per hour. Photos required. You need a safe work area with access to a standard electrical outlet and an outdoor water spigot or hose.',
    serviceId: 'tractor-detailing-service',
  },
  {
    id: 'unusual-restoration',
    title: 'RV / boat oxidation removal',
    description: '$40 per foot, $500 minimum, for chalky gel coat. Photos required. Bad gel coat can improve and still not look new.',
    serviceId: 'rv-boat-oxidation',
  },
] as const;
