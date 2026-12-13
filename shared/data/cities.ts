export interface CityProjectImage {
  src: string;
  alt: string;
}

export interface CityProject {
  title: string;
  intro: string;
  vehicle?: string;
  service: string;
  location: string;
  images: CityProjectImage[];
  links: Array<{ label: string; href: string }>;
}

export interface CityServiceSection {
  title: string;
  body: string;
  href: string;
  linkLabel: string;
}

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityPage {
  slug: string;
  name: string;
  type: 'primary' | 'secondary';
  seo: { title: string; description: string };
  content: {
    featuredServiceIds?: string[];
    title: string;
    intro: string;
    servicesLabel: string;
    whyLabel: string;
    whyPoints: string[];
    serviceAreas: string[];
    cta: string;
    serviceSections?: CityServiceSection[];
    projects?: CityProject[];
    faqs?: CityFaq[];
  };
}

export const CITIES: CityPage[] = [
  {
    slug: 'omaha-ne',
    name: 'Omaha, NE',
    type: 'primary',
    seo: {
      title: 'Car Detailing Omaha, NE | Bellevue Drop-Off & Mobile',
      description: 'Omaha car detailing with Bellevue drop-off at 1907 Arlington Cir. Mobile available at 40°F+ with your water and power. Interior, full detail and ceramic.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'full-detail-package', 'paint-enhancement-polish', 'system-x-crystal-plus', 'showroom-package'],
      title: 'Bellevue Drop-Off Car Detailing for Omaha, NE',
      intro: 'Most Omaha customers bring their car, truck or SUV to my Bellevue drop-off location at 1907 Arlington Cir, a short drive from across the metro. Drop-off is my preferred option for every service and the best fit for longer paint-correction, ceramic-coating and weather-sensitive work. Mobile detailing is also available in Omaha at 40°F and above using your outdoor water spigot and a standard electrical outlet. Services range from interior detailing and complete inside-and-out details to paint enhancement, paint correction and System X ceramic coatings.',
      servicesLabel: 'Popular Car Detailing Services in Omaha',
      whyLabel: 'Why Omaha customers choose Bryan',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir with controlled working conditions for every service',
        'Owner-operated detailing with direct communication from the person doing the work',
        'Mobile detailing available in Omaha at 40°F and above using your water spigot and a standard electrical outlet',
        'Clear starting prices with condition-related work discussed before it is added',
        'Paint correction based on inspection and a test spot, and certified System X ceramic coating prepared indoors at drop-off'
      ],
      serviceAreas: ['West Omaha', 'Midtown Omaha', 'South Omaha', 'Bellevue', 'Papillion', 'La Vista'],
      cta: 'Check Omaha Availability',
      serviceSections: [
        {
          title: 'Interior Detailing in Omaha',
          body: 'For daily-driver interiors with dust, crumbs, dirty mats and normal buildup, I match the cleaning level to the vehicle condition. Deeper restoration options are available for heavier stains, pet hair, spills and neglected interiors.',
          href: '/services/category/interior-detailing',
          linkLabel: 'Compare Interior Detailing in Omaha'
        },
        {
          title: 'Paint Correction in Omaha',
          body: 'Swirl marks, wash haze, oxidation and light scratches can reduce gloss even when the vehicle is otherwise clean. I inspect the paint and perform a test spot before recommending the appropriate level of correction.',
          href: '/services/category/paint-correction',
          linkLabel: 'Learn about Paint Correction in Omaha'
        },
        {
          title: 'Ceramic Coating in Omaha',
          body: 'I install System X ceramic coatings after completing the paint preparation appropriate for the vehicle. Depending on the condition of the paint, preparation may include decontamination, polishing or paint correction before the coating is applied.',
          href: '/ceramic-coating',
          linkLabel: 'Compare Ceramic Coating in Omaha'
        },
        {
          title: 'Bellevue Drop-Off or Mobile Detailing for Omaha',
          body: 'Bellevue drop-off at 1907 Arlington Cir is my main option for Omaha customers and the best fit for paint correction, ceramic coating and weather-sensitive work. Mobile detailing is also available at your Omaha location at 40°F and above when I can use your outdoor water spigot and a standard electrical outlet, with a safe place to work.',
          href: '/services',
          linkLabel: 'View all detailing services'
        }
      ],
      projects: [
        {
          title: 'Ram 1500 Exterior Detailing in Omaha',
          vehicle: 'Ram 1500 Big Horn',
          service: 'Exterior detailing',
          location: 'Omaha, Nebraska',
          intro: 'This Ram 1500 Big Horn received exterior detailing focused on cleaning up the paint, wheels, trim and exterior surfaces while restoring a cleaner, glossier overall appearance. Trucks can accumulate substantial road film, dirt and contamination around the lower panels, wheel areas and bodywork, so those areas received particular attention during the detail. The finished truck had a noticeably cleaner and more reflective exterior while maintaining the paint and trim appropriately.',
          images: [
            { src: '/omaha/omaha-truck-detailing-before.jpg', alt: 'Ram 1500 Big Horn before exterior detailing in Omaha Nebraska' },
            { src: '/omaha/omaha-truck-detailing-before-2.jpg', alt: 'Ram 1500 Big Horn paint and wheel condition before detailing in Omaha' },
            { src: '/omaha/omaha-truck-detailing-after.jpg', alt: 'Ram 1500 Big Horn after exterior detailing in Omaha Nebraska' },
            { src: '/omaha/omaha-truck-detailing-after-2.jpg', alt: 'Ram 1500 Big Horn finished exterior after Omaha detailing' }
          ],
          links: [{ label: 'View Exterior Detailing', href: '/services/category/exterior-detailing' }]
        },
        {
          title: 'Mazda CX-9 Interior Detailing in Omaha',
          vehicle: 'Mazda CX-9',
          service: 'Interior detailing',
          location: 'Omaha, Nebraska',
          intro: 'This Mazda CX-9 received interior detailing throughout the passenger compartment. The service focused on the seating areas, carpeting, floor mats, center console, door panels and other high-contact surfaces that collect dirt during normal family use. The lighter interior makes contamination especially noticeable, so careful cleaning around the seats, carpeting and trim helped restore a fresher, more uniform appearance.',
          images: [
            { src: '/omaha/omaha-interior-detailing-before.jpg', alt: 'Mazda CX-9 interior before detailing in Omaha Nebraska' },
            { src: '/omaha/omaha-interior-cleaning-before.jpg', alt: 'Mazda CX-9 interior and floor mats before cleaning in Omaha' },
            { src: '/omaha/omaha-interior-detailing-after.jpg', alt: 'Mazda CX-9 interior after professional detailing in Omaha Nebraska' },
            { src: '/omaha/omaha-interior-cleaning-after.jpg', alt: 'Mazda CX-9 cleaned interior after Omaha detailing' }
          ],
          links: [{ label: 'View Interior Detailing in Omaha', href: '/services/category/interior-detailing' }]
        },
        {
          title: 'Omaha Car Detailing Results',
          service: 'Professional car detailing',
          location: 'Omaha, Nebraska',
          intro: 'These photos show additional vehicles after professional detailing work in Omaha. They are included as visual proof of finished work rather than presented as a dramatic before-and-after claim. Every vehicle gets a process matched to its materials, condition and the owner’s goals.',
          images: [
            { src: '/omaha/omaha-auto-detailing-finished-vehicle.jpg', alt: 'Finished vehicle after auto detailing in Omaha Nebraska' },
            { src: '/omaha/omaha-car-detailing-finished.jpg', alt: 'Professional car detailing result in Omaha Nebraska' },
            { src: '/omaha/omaha-detailing-results.jpg', alt: 'Vehicle after professional detailing service in Omaha' }
          ],
          links: [{ label: 'View Car Detailing Services', href: '/services' }]
        },
        {
          title: 'Premium and Performance Vehicle Detailing in Omaha',
          vehicle: 'Aston Martin Vantage S and Subaru WRX',
          service: 'Premium vehicle detailing',
          location: 'Omaha, Nebraska',
          intro: 'These Omaha projects show experience with enthusiast and premium vehicles, including an Aston Martin Vantage S and Subaru WRX. The work focused on safely cleaning and refining paint, wheels, trim and detailed interior surfaces. I adjust the process to the specific vehicle rather than applying the same procedure to every car, and I only recommend paint correction or ceramic coating when the actual condition and service call for it.',
          images: [
            { src: '/omaha/omaha-premium-car-detailing.jpg', alt: 'Subaru WRX wheel after professional detailing in Omaha' },
            { src: '/omaha/omaha-performance-car-detailing.jpg', alt: 'Premium vehicle interior detail from an Omaha detailing project' },
            { src: '/omaha/omaha-exterior-detailing-result.jpg', alt: 'Aston Martin Vantage S after exterior detailing in Omaha Nebraska' },
            { src: '/omaha/omaha-car-detailing-paint-finish.jpg', alt: 'Clean paint finish after premium Omaha car detailing' }
          ],
          links: [
            { label: 'View Exterior Detailing', href: '/services/category/exterior-detailing' },
            { label: 'View Paint Correction', href: '/services/category/paint-correction' },
            { label: 'View Ceramic Coating', href: '/ceramic-coating' }
          ]
        },
        {
          title: 'Deep Interior Cleaning in Omaha',
          service: 'Deep interior detailing',
          location: 'Omaha, Nebraska',
          intro: 'This Omaha interior started with visible debris and buildup around the carpeting, seat mounting areas, center console and other difficult-to-reach spaces. For interiors in this condition, the service goes beyond simply wiping down visible surfaces. Detailed cleaning focuses on the areas where dirt collects over time, including around and beneath seating areas, along carpet edges, inside cup holders and around interior trim. The result is a substantially cleaner cabin and a better starting point for maintaining the vehicle going forward.',
          images: [
            { src: '/omaha/omaha-deep-interior-cleaning-before.jpg', alt: 'Vehicle interior before deep interior detailing in Omaha Nebraska' },
            { src: '/omaha/omaha-deep-interior-cleaning-after.jpg', alt: 'Interior after deep detailing service in Omaha Nebraska' },
            { src: '/omaha/omaha-interior-restoration-result.jpg', alt: 'Finished interior after professional restoration in Omaha' }
          ],
          links: [{ label: 'View Deep Interior', href: '/services/category/interior-detailing' }]
        }
      ],
      faqs: [
        { question: 'Do you offer mobile car detailing in Omaha?', answer: 'Yes, mobile detailing is available in Omaha at 40°F and above. I use your outdoor water spigot and a standard electrical outlet, and I need a safe work area. Bellevue drop-off at 1907 Arlington Cir is my main option and is better for longer or weather-sensitive services.' },
        { question: 'How much does car detailing cost in Omaha?', answer: 'Pricing depends on the service, vehicle size and condition. Current starting prices are shown on each service page, with additional restoration work discussed before it is performed.' },
        { question: 'Do you offer interior detailing in Omaha?', answer: 'Yes. Interior services range from maintenance cleaning for regularly maintained vehicles to deeper restoration for stains, pet hair, spills and heavily soiled interiors.' },
        { question: 'Do you offer paint correction in Omaha?', answer: 'Yes. Paint correction is available for eligible swirl marks, wash haze, oxidation and light scratches. I inspect the paint and perform a test spot before determining the appropriate correction process.' },
        { question: 'Do you install ceramic coatings for Omaha customers?', answer: 'Yes. I am a System X certified installer and offer several ceramic-coating packages. Paint preparation is determined by the vehicle’s condition before coating installation.' },
        { question: 'Should I choose Bellevue drop-off or mobile detailing?', answer: 'Bellevue drop-off is my main option and the best choice for paint correction, ceramic coating and cold-weather work. Mobile service works well for interior and general detailing at 40°F and above when you have a water spigot and standard electrical outlet available.' }
      ]
    }
  },
  {
    slug: 'bellevue-ne',
    name: 'Bellevue, NE',
    type: 'primary',
    seo: {
      title: 'Car Detailing Bellevue, NE | Drop-Off & Mobile',
      description: 'Car detailing in Bellevue, NE with drop-off at 1907 Arlington Cir and mobile available. Interior detailing, full details, paint correction and ceramic coatings.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'full-detail-package', 'paint-enhancement-polish', 'system-x-crystal-plus', 'maintenance-detail'],
      title: 'Car Detailing in Bellevue, NE',
      intro: 'Bryan\'s Showroom Quality Mobile Detailing is based in Bellevue and has served Bellevue and the Omaha metro since 2017. Drop-off is at 1907 Arlington Cir. I provide interior detailing, full details, exterior detailing, paint correction and certified System X ceramic coatings. Drop-off at my Bellevue location is the main option, and mobile service is also available for qualifying appointments at 40°F and above using your water spigot and a standard electrical outlet.',
      servicesLabel: 'Car Detailing Services in Bellevue',
      whyLabel: 'Why Bellevue drivers choose Bryan',
      whyPoints: [
        'Based in Bellevue and owner-operated since 2017',
        'Appointment-only Bellevue drop-off at 1907 Arlington Cir, with mobile service also available',
        'Interior detailing for normal daily use through heavier restoration work',
        'Professional paint correction and certified System X ceramic coating installation',
        'Clear recommendations based on the actual condition of the vehicle'
      ],
      serviceAreas: ['Bellevue', 'Offutt AFB', 'Fontenelle Hills', 'Papillion', 'La Vista'],
      cta: 'Check Bellevue Availability'
    }
  },
  {
    slug: 'papillion-ne',
    name: 'Papillion, NE',
    type: 'secondary',
    seo: {
      title: 'Car Detailing Papillion, NE | Bellevue Drop-Off & Mobile',
      description: 'Papillion car detailing with Bellevue drop-off at 1907 Arlington Cir. Mobile available at 40°F+ with your water and power. Interior, full detail and ceramic.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'full-detail-package', 'paint-enhancement-polish', 'maintenance-detail'],
      title: 'Bellevue Drop-Off Car Detailing for Papillion, NE',
      intro: 'Papillion is a short drive from my Bellevue drop-off location at 1907 Arlington Cir, where I handle interior cleaning, complete details, paint correction and ceramic coating. Mobile detailing is also available at a qualifying Papillion home or workplace at 40°F and above using your outdoor water spigot and a standard electrical outlet. Paint correction and ceramic coating are best done at drop-off.',
      servicesLabel: 'Detailing Services for Papillion Vehicles',
      whyLabel: 'What Papillion customers can expect',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir, a short drive from Papillion',
        'Interior services matched to the actual condition of the vehicle',
        'Full-detail options for customers who want the inside and outside handled together',
        'New-car paint preparation, correction and coating options',
        'Mobile detailing available in Papillion at 40°F and above using your water spigot and a standard electrical outlet'
      ],
      serviceAreas: ['Papillion', 'Shadow Lake area', 'La Vista', 'Bellevue', 'Sarpy County'],
      cta: 'Check Papillion Availability'
    }
  },
  {
    slug: 'la-vista-ne',
    name: 'La Vista, NE',
    type: 'secondary',
    seo: {
      title: 'Car Detailing La Vista, NE | Bellevue Drop-Off & Mobile',
      description: 'La Vista car detailing with Bellevue drop-off at 1907 Arlington Cir. Mobile available at 40°F+ with your water and power. Interior, odor and exterior care.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'full-detail-package', 'maintenance-detail', 'odor-elimination'],
      title: 'Bellevue Drop-Off Car Detailing for La Vista, NE',
      intro: 'La Vista is a few minutes from my Bellevue drop-off location at 1907 Arlington Cir, where I provide interior cleaning, complete details, exterior paint care, odor treatment, paint correction and ceramic coating. Mobile detailing is also available at a qualifying La Vista location at 40°F and above using your outdoor water spigot and a standard electrical outlet. Odor treatment, paint correction and ceramic coating are best done at drop-off.',
      servicesLabel: 'Interior, Full and Exterior Detailing in La Vista',
      whyLabel: 'Why La Vista customers choose Bryan',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir, minutes from La Vista',
        'Interior detailing for family vehicles, pet hair, stains and everyday buildup',
        'Complete full-detail packages for interior and exterior work together',
        'Odor-source cleaning and treatment when a normal detail is not enough',
        'Mobile detailing available in La Vista at 40°F and above using your water spigot and a standard electrical outlet'
      ],
      serviceAreas: ['La Vista', 'Papillion', 'Ralston', 'Bellevue', 'South Omaha'],
      cta: 'Check La Vista Availability'
    }
  },
  {
    slug: 'ralston-ne',
    name: 'Ralston, NE',
    type: 'secondary',
    seo: {
      title: 'Car Detailing Ralston, NE | Bellevue Drop-Off & Mobile',
      description: 'Ralston car detailing with Bellevue drop-off at 1907 Arlington Cir. Mobile available at 40°F+ with your water and power. Interior, full detail and paint care.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'interior-reset', 'full-detail-package', 'paint-enhancement-polish'],
      title: 'Bellevue Drop-Off Car Detailing for Ralston, NE',
      intro: 'Ralston is a short drive from my Bellevue drop-off location at 1907 Arlington Cir, where interior services range from a maintenance wipe-down to restoration and paint work is chosen after I look at the finish. Mobile detailing is also available at a qualifying Ralston location at 40°F and above using your outdoor water spigot and a standard electrical outlet. Paint correction and ceramic coating are best done at drop-off.',
      servicesLabel: 'Car Detailing Services for Ralston Drivers',
      whyLabel: 'What Ralston customers get',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir, a short drive from Ralston',
        'Interior detailing from routine cleaning through heavier restoration',
        'Full-detail packages for inside-and-out vehicle care',
        'Paint correction based on inspection, defect depth and a test spot',
        'Mobile detailing available in Ralston at 40°F and above using your water spigot and a standard electrical outlet'
      ],
      serviceAreas: ['Ralston', 'Bellevue', 'La Vista', 'South Omaha'],
      cta: 'Check Ralston Availability'
    }
  },
  {
    slug: 'gretna-ne',
    name: 'Gretna, NE',
    type: 'secondary',
    seo: {
      title: 'Car Detailing Gretna, NE | Bellevue Drop-Off & Mobile',
      description: 'Gretna car detailing with Bellevue drop-off at 1907 Arlington Cir. Mobile available at 40°F+ with your water and power. Interior, polish and ceramic coating.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'full-detail-package', 'paint-enhancement-polish', 'system-x-crystal-plus'],
      title: 'Bellevue Drop-Off Car Detailing for Gretna, NE',
      intro: 'Gretna customers usually bring their vehicle to my Bellevue drop-off location at 1907 Arlington Cir for interior detailing, full details, new-car protection, paint correction and ceramic coating. Mobile detailing is also available at a qualifying Gretna home or workplace at 40°F and above using your outdoor water spigot and a standard electrical outlet, mainly for interior detailing and full details.',
      servicesLabel: 'Detailing Services for Gretna and Sarpy County',
      whyLabel: 'Why Gretna customers choose Bryan',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir with indoor, controlled working conditions',
        'Interior and full-detail options for family vehicles, SUVs and trucks',
        'New-car paint preparation before sealant or ceramic coating',
        'System X ceramic coating with preparation based on the paint condition',
        'Mobile detailing available in Gretna at 40°F and above using your water spigot and a standard electrical outlet'
      ],
      serviceAreas: ['Gretna', 'Springfield', 'Papillion', 'Bellevue', 'Sarpy County'],
      cta: 'Check Gretna Availability'
    }
  },
  {
    slug: 'elkhorn-ne',
    name: 'Elkhorn, NE',
    type: 'secondary',
    seo: {
      title: 'Car Detailing Elkhorn, NE | Bellevue Drop-Off & Mobile',
      description: 'Elkhorn car detailing with Bellevue drop-off at 1907 Arlington Cir. Mobile available at 40°F+ with your water and power. Paint correction and ceramic.'
    },
    content: {
      featuredServiceIds: ['paint-enhancement-polish', 'paint-correction-l2', 'system-x-pro-plus', 'interior-detail'],
      title: 'Bellevue Drop-Off Car Detailing for Elkhorn, NE',
      intro: 'Elkhorn and West Omaha customers bring their vehicles to my Bellevue drop-off location at 1907 Arlington Cir for paint correction, ceramic coating, new-car protection and full details after I inspect the finish. Mobile interior detailing is also available at qualifying Elkhorn locations at 40°F and above using your outdoor water spigot and a standard electrical outlet.',
      servicesLabel: 'Paint Care, Protection and Detailing in Elkhorn',
      whyLabel: 'Why Elkhorn customers choose Bryan',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir for correction and coating appointments',
        'Certified System X ceramic coating with vehicle-specific paint preparation',
        'Paint correction selected after inspection and a test spot',
        'New-car detailing for bonded contamination and dealer-prep defects',
        'Mobile interior detailing available in Elkhorn at 40°F and above using your water spigot and a standard electrical outlet'
      ],
      serviceAreas: ['Elkhorn', 'West Omaha', 'Waterloo', 'Valley', 'Douglas County'],
      cta: 'Request Elkhorn Availability'
    }
  },
  {
    slug: 'council-bluffs-ia',
    name: 'Council Bluffs, IA',
    type: 'secondary',
    seo: {
      title: 'Car Detailing Council Bluffs, IA | Bellevue Drop-Off',
      description: 'Council Bluffs car detailing with Bellevue drop-off at 1907 Arlington Cir. Mobile available at 40°F+ with your water and power. Interior and exterior care.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'full-detail-package', 'exterior-enhancement', 'paint-enhancement-polish'],
      title: 'Bellevue Drop-Off Car Detailing for Council Bluffs, IA',
      intro: 'Council Bluffs customers can bring their vehicle across the river to my Bellevue drop-off location at 1907 Arlington Cir for interior and exterior detailing, paint correction and ceramic coating. Mobile detailing is also available in Council Bluffs at 40°F and above using your outdoor water spigot and a standard electrical outlet, with enough safe working space for the vehicle.',
      servicesLabel: 'Car Detailing Services in Council Bluffs',
      whyLabel: 'What Council Bluffs customers can expect',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir, the main option for paint and protection services',
        'Interior detailing for daily buildup, stains, spills and pet hair',
        'Exterior decontamination for road film, bonded contamination and winter residue',
        'Paint correction for eligible swirls, haze and wash damage',
        'Mobile detailing available in Council Bluffs at 40°F and above using your water spigot and a standard electrical outlet'
      ],
      serviceAreas: ['Council Bluffs', 'Carter Lake', 'Omaha border area', 'Bellevue'],
      cta: 'Check Council Bluffs Availability'
    }
  },
  {
    slug: 'offutt-afb-ne',
    name: 'Offutt AFB',
    type: 'secondary',
    seo: {
      title: 'Car Detailing Offutt AFB, NE | Bellevue Drop-Off & Mobile',
      description: 'Car detailing for Offutt AFB drivers with Bellevue drop-off at 1907 Arlington Cir minutes away. Mobile available where allowed with your water and power.'
    },
    content: {
      featuredServiceIds: ['interior-detail', 'full-detail-package', 'showroom-package', 'paint-enhancement-polish'],
      title: 'Bellevue Drop-Off Car Detailing Near Offutt AFB, NE',
      intro: 'Bryan\'s Showroom Quality Mobile Detailing is based in Bellevue near Offutt AFB, and drop-off at 1907 Arlington Cir is the simplest option for base personnel. Interior details, full details, Showroom Detail for selling, new-car protection and longer paint jobs are all available at drop-off. Mobile detailing is also available at 40°F and above using your outdoor water spigot and a standard electrical outlet, but only where base rules allow a safe work area.',
      servicesLabel: 'Detailing Services Near Offutt AFB',
      whyLabel: 'Why Offutt-area customers choose Bryan',
      whyPoints: [
        'Bellevue drop-off at 1907 Arlington Cir, minutes from Offutt AFB',
        'Bellevue-based owner-operated detailing close to the base',
        'Interior and full-detail packages for daily drivers and family vehicles',
        'Showroom Detail and One-Step Paint Polish for vehicles being sold, traded or recently purchased',
        'Mobile detailing available at 40°F and above using your water spigot and a standard electrical outlet where base rules allow'
      ],
      serviceAreas: ['Offutt AFB', 'Bellevue', 'Papillion', 'La Vista'],
      cta: 'Check Offutt-Area Availability'
    }
  }
];
