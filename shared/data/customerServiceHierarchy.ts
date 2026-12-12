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
    description: 'Two choices. Interior Detail is for normal daily mess. Deep Interior adds shampoo and hot-water extraction for stains, spills, and heavy pet hair.',
    services: [
      {
        serviceId: 'interior-detail',
        fitLabel: 'Normal daily mess',
        customerDescription: 'Vacuum, air blowout, wipe-down, cupholders, doors, mats, glass, and light stain spots. No full carpet extraction.',
        customerHighlights: [
          'Thorough vacuum and compressed-air blowout',
          'Detailed cupholders, console, door panels, pockets, and jambs',
          'Light stain spot treatment; no full fabric extraction',
        ],
        recommended: true,
      },
      {
        serviceId: 'interior-reset',
        fitLabel: 'Stains, spills, heavy pet hair',
        customerDescription: 'Everything in Interior Detail plus shampoo and hot-water extraction. Typical heavy pet hair is included. Heavy smoke, urine, and mildew need Odor Removal.',
        customerHighlights: [
          'Includes every Interior Detail step',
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
    description: 'Exterior Detail is the outside-only wash, decontamination, and sealant. It does not remove swirl marks; that is One-Step Paint Polish.',
    services: [
      {
        serviceId: 'exterior-enhancement',
        fitLabel: 'Wash, clay, and sealant',
        customerDescription: 'Foam wash, wheels and tires, iron removal, clay, and a paint sealant for rough paint, road film, bugs, and dirty wheels.',
        recommended: true,
      },
    ],
  },
  {
    id: 'full-detail',
    label: 'Full Details',
    title: 'Full Details (Inside & Out)',
    description: 'Full Detail is the normal inside-and-out visit. Showroom Detail is for a dirty, dull vehicle or one you are selling.',
    services: [
      {
        serviceId: 'full-detail-package',
        fitLabel: 'Inside and outside',
        customerDescription: 'Interior Detail plus Exterior Detail in one appointment.',
        recommended: true,
      },
      {
        serviceId: 'showroom-package',
        fitLabel: 'Dirty, dull, or selling it',
        customerDescription: 'Deep Interior, a one-step machine polish, and the engine bay. Also the pre-sale package for listing photos or trade-in. Plan on a full day.',
      },
    ],
  },
  {
    id: 'paint',
    label: 'Paint',
    title: 'Paint Correction',
    description: 'One-Step Paint Polish is for dull paint, light to moderate swirls, and new-car prep. Two-Step Paint Correction is for heavy swirls and neglected paint.',
    services: [
      {
        serviceId: 'paint-enhancement-polish',
        fitLabel: 'Dull paint, swirls, new cars',
        customerDescription: 'Decontamination, one machine-polish step, and sealant. From $349; heavier single-step swirl work is quoted after inspection, up to $499 on a sedan.',
        recommended: true,
      },
      {
        serviceId: 'paint-correction-l2',
        fitLabel: 'Heavy swirls, 1–2 days',
        customerDescription: 'Cut, then refine, for heavy swirls, oxidation, and neglected paint. Bellevue drop-off.',
      },
    ],
  },
  {
    id: 'ceramic',
    label: 'Ceramic',
    title: 'Ceramic Coating',
    description: 'Crystal+ is the 2-year entry coating. Pro+ adds a one-step polish and windshield coating. MAX G+ adds wheel faces. Phantom starts with an inspection. Paint protection film is quote-only and not on the schedule yet.',
    services: [
      {
        serviceId: 'system-x-crystal-plus',
        fitLabel: '2-year entry coating',
        customerDescription: 'Wash, decontamination, light polish, and Crystal+ on the paint. Windshield Glass+ can be added for $149. Wheel-face protection starts at $299.',
      },
      {
        serviceId: 'system-x-pro-plus',
        fitLabel: 'Up to 6 years, most daily drivers',
        customerDescription: 'One-step machine polish, Pro+ on the paint, and Glass+ on the windshield. The package I recommend for most daily drivers and new cars.',
        recommended: true,
      },
      {
        serviceId: 'system-x-max-g-plus',
        fitLabel: 'Paint, wheels, and windshield',
        customerDescription: 'One correction step, MAX G+ on the paint, Wheel+ on the wheel faces, and Glass+ on the windshield. Lifetime warranty only if the required maintenance is kept up.',
      },
      {
        serviceId: 'system-x-phantom-2k',
        fitLabel: 'Flagship two-part coating',
        customerDescription: 'Inspection decides one polish step or two, then Phantom 2K, wheel faces, and the windshield. From $1,999.',
      },
    ],
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    title: 'Returning Client Maintenance',
    description: 'For vehicles I have already detailed, corrected, or ceramic coated. Nothing is billed automatically. Book the next visit when you want it.',
    services: [
      {
        serviceId: 'maintenance-detail',
        fitLabel: 'Already detailed by me',
        customerDescription: 'A safe wash, quick interior wipe-down, glass, tires, and a protection refresh. Sedans start at $119. A first visit starts with Interior Detail or Full Detail.',
        recommended: true,
      },
    ],
  },
];

export const SPECIALTY_SERVICE_OPTIONS: readonly SpecialtyServiceOption[] = [
  {
    id: 'odor-treatment',
    title: 'Odor Removal (Clean + Ozone)',
    description: 'From $299, Bellevue drop-off. Includes the interior clean, then ozone. The $125 Ozone Only add-on is for a cabin that is already clean.',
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
    description: 'Send photos when pet hair is deeply embedded or far beyond a typical Deep Interior appointment.',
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
