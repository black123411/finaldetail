export type ServicePageSection = {
  title: string;
  body: string;
};

export type ServicePageFaq = {
  question: string;
  answer: string;
};

export type ServicePageContent = {
  headline: string;
  intro: string;
  sections: ServicePageSection[];
  processTitle: string;
  process: string[];
  buyerNotes: string[];
  faq: ServicePageFaq[];
  internalServiceIds: string[];
};

export const SERVICE_PAGE_CONTENT: Record<string, ServicePageContent> = {
  "interior-detail": {
    headline: "Interior Detail for maintained daily drivers",
    intro: "The Interior Detail is for normal dirt, crumbs, dust, fingerprints, light staining, and everyday interior buildup. I clean the touch points, cracks, plastics, mats, glass, and other areas that need attention without automatically charging for a full restoration.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It removes normal daily-driver mess: dust in vents, crumbs in seat seams, film on glass, sticky cupholders, dirty mats, and light fabric staining. It is built for the vehicle you still care about and want to keep comfortable."
      },
      {
        title: "What makes it different",
        body: "I work through the cabin one area at a time instead of stopping at a quick vacuum and wipe. I blow out tight areas, use detail brushes, clean the mats, and finish the surfaces that need attention."
      },
      {
        title: "When to book it",
        body: "Book this before road trips, after winter, before family visits, or any time the inside has started to feel dusty, sticky, or stale but does not need heavy extraction."
      }
    ],
    processTitle: "Signature interior process",
    process: [
      "Inspect the cabin, stains, materials, mats, and high-touch areas before cleaning begins.",
      "Air purge and vacuum seats, carpet, trunk, cracks, crevices, cupholders, pockets, and seat tracks.",
      "Clean plastics, vinyl, panels, console areas, door jambs, mats, glass, and visible trim.",
      "Treat light stains, apply interior protection where needed, and do a final detail check."
    ],
    buyerNotes: [
      "Choose Deep Interior instead if you have heavy pet hair, major spills, or severe stains.",
      "Remove personal items before the appointment so I can clean storage pockets and compartments.",
      "Light stains are treated, but dyed or permanently damaged fabric may not fully return to new."
    ],
    faq: [
      {
        question: "Is Interior Detail enough for a family vehicle?",
        answer: "Yes if the vehicle has normal daily buildup, crumbs, dust, dirty mats, and light stains. If the vehicle has heavy food spills, pet hair, smoke odor, or deep fabric staining, Deep Interior is the better choice."
      },
      {
        question: "Does this include shampooing every seat and carpet?",
        answer: "This service includes spot treatment for high-traffic staining. Full hot-water extraction and intensive shampooing are part of Deep Interior or can be quoted separately when needed."
      },
      {
        question: "Can you clean leather safely?",
        answer: "Yes. I use safe cleaners and avoid harsh scrubbing that can damage leather, vinyl, plastics, or delicate trim."
      },
      {
        question: "Will the interior smell better after this detail?",
        answer: "Most vehicles smell fresher because dirt, dust, spills, and grime are removed. Strong smoke, mildew, pet, or food odors may need Odor Removal (Clean + Ozone)."
      },
      {
        question: "Can this be done mobile?",
        answer: "Many interior details can be done mobile around Bellevue, Omaha, Papillion, La Vista, and nearby areas when weather, space, and vehicle condition allow it and the location has a standard electrical outlet and water access."
      }
    ],
    internalServiceIds: ["maintenance-detail", "interior-reset", "odor-elimination", "full-detail-package"]
  },
  "interior-reset": {
    headline: "Deep Interior for stains, pet hair, spills, and neglected cabins",
    intro: "Deep Interior is for interiors that need more than a tidy-up. It is built for family vehicles, used-car purchases, pet vehicles, work vehicles, and cabins with embedded dirt, heavy staining, odor sources, or years of buildup.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It targets the mess that sits below the surface: pet hair woven into carpet, sticky spills, deep fabric stains, dirty seat tracks, grime around buttons, and odors trapped in upholstery."
      },
      {
        title: "Extraction and steam matter",
        body: "Hot water extraction, steam, brushing, vacuuming, and safe chemical treatment help lift contamination instead of just wiping over it. This is the service for getting the cabin back under control."
      },
      {
        title: "When to book it",
        body: "Book it after buying a used car, before selling a vehicle, after a spill, after pet use, or when the interior has reached the point where regular cleaning no longer works."
      }
    ],
    processTitle: "Deep restoration process",
    process: [
      "Inspect problem areas including pet hair, stains, odor, fabric, carpet, headliner, and seat tracks.",
      "Dry remove loose debris and embedded pet hair before wet cleaning starts.",
      "Steam, shampoo, extract, scrub, and sanitize interior surfaces according to material type.",
      "Finish glass, plastics, mats, panels, jambs, and odor-prone areas with a final quality check."
    ],
    buyerNotes: [
      "Severe biohazard, mold, or water damage may need a custom quote before work starts.",
      "Some stains permanently dye fibers and can improve without disappearing completely.",
      "Send photos when possible so I can estimate the time and tell you which service I would use."
    ],
    faq: [
      {
        question: "Can you remove all pet hair?",
        answer: "I remove heavy pet hair with specialized tools and repeated vacuum passes. Some deeply woven hair in worn carpet may remain slightly visible, but the improvement is usually dramatic."
      },
      {
        question: "Does this remove smoke smell?",
        answer: "It removes a lot of odor-causing soil, but heavy smoke usually needs Odor Removal (Clean + Ozone) because smoke particles can live in fabric, foam, headliners, and vents."
      },
      {
        question: "How dry will the seats and carpets be afterward?",
        answer: "Dry time depends on the fabric, temperature, humidity, and how much extraction is needed. I avoid over-soaking and will tell you how much drying time to expect."
      },
      {
        question: "Is this safe for older interiors?",
        answer: "Yes, but older fabric, weak headliners, peeling coatings, and brittle trim need extra care. I will point out any risky areas before stronger cleaning begins."
      },
      {
        question: "Should I book this before selling my car?",
        answer: "Yes. A clean cabin changes buyer perception immediately. If you also need exterior gloss for listing photos, compare the Showroom Detail."
      }
    ],
    internalServiceIds: ["odor-elimination", "showroom-package", "interior-detail", "maintenance-detail"]
  },
  "exterior-enhancement": {
    headline: "Exterior Detail for smooth paint, gloss, and seasonal protection",
    intro: "Exterior Detail is for vehicles that need more than a drive-through wash. It removes road film, bug residue, bonded contamination, brake dust, and rough paint feel, then adds hydrophobic protection for Nebraska weather.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It addresses rough paint, dull shine, dirty wheels, trim fade, bug residue, and contamination that normal soap does not remove. The goal is clean, smooth, protected paint."
      },
      {
        title: "Why decontamination matters",
        body: "Iron fallout and bonded grit can make paint feel sandpapery and reduce gloss. Chemical decontamination and clay treatment help clean the surface before sealant is applied."
      },
      {
        title: "When to book it",
        body: "Book it before winter salt, after spring pollen, before a road trip, or any time the paint feels rough after washing."
      }
    ],
    processTitle: "Exterior enhancement process",
    process: [
      "Pre-rinse, foam, and hand wash the paint, wheels, barrels, arches, trim, and exterior glass.",
      "Use iron remover and clay treatment to pull bonded contamination from the paint.",
      "Dry safely and inspect the surface for remaining roughness, bug residue, or trim issues.",
      "Apply a hydrophobic sealant, dress tires, finish glass, and wipe final details."
    ],
    buyerNotes: [
      "This improves gloss, but it does not remove swirl marks like machine polishing does.",
      "If paint looks hazy under sun, compare One-Step Paint Polish.",
      "Best maintenance is safe hand washing after the sealant is applied."
    ],
    faq: [
      {
        question: "Is Exterior Detail the same as paint correction?",
        answer: "No. This service cleans and protects the exterior. Paint correction uses machine polishing to remove swirls, haze, oxidation, and light scratches."
      },
      {
        question: "How long does the sealant last?",
        answer: "Durability depends on washing habits, weather, storage, and mileage. The package is designed as seasonal protection, not a multi-year ceramic coating."
      },
      {
        question: "Will the paint feel smooth after this?",
        answer: "Yes, the decontamination and clay step are designed to remove bonded grit so the paint feels much smoother than a normal wash."
      },
      {
        question: "Can this be done before ceramic coating?",
        answer: "It is a good first step, but ceramic coating may also need polishing or panel prep depending on the paint condition."
      },
      {
        question: "Does it include interior cleaning?",
        answer: "No. Pair it with Interior Detail or book Full Detail if you want both inside and outside cleaned."
      }
    ],
    internalServiceIds: ["paint-enhancement-polish", "full-detail-package", "system-x-crystal-plus", "system-x-pro-plus"]
  },
  "paint-enhancement-polish": {
    "headline": "One-Step Paint Polish for dull paint, swirls, and new-car prep",
    "intro": "One-Step Paint Polish is my single-stage machine polish. It brings back gloss and clarity on paint with wash haze, light to moderate swirls, and light oxidation, and it is the prep I recommend for a new vehicle with dealer-prep marks. It starts at $349 for a sedan. Heavier single-step swirl work is quoted after an inspection and test spot, up to $499 on a sedan.",
    "sections": [
      {
        "title": "When this service makes sense",
        "body": "Choose it when the paint looks dull, hazy, or swirled in the sun but is still in decent shape. Heavy swirls, deeper wash scratches, and neglected paint need Two-Step Paint Correction."
      },
      {
        "title": "New vehicles",
        "body": "Dealer prep, transport, and time on the lot often leave light marks and bonded dirt on a new vehicle. This polish removes what can safely come out and seals the paint. For long-term protection, compare the System X ceramic packages, which include their own paint prep."
      },
      {
        "title": "How the price is set",
        "body": "The listed price covers a normal one-step polish. When the inspection shows heavier wash swirls that need more polishing time, I quote it before starting, up to $499 for a sedan, $549 for a small SUV, $599 for a truck, and $649 for an XL vehicle."
      }
    ],
    "processTitle": "One-step polish process",
    "process": [
      "Wash, iron removal, and clay decontamination.",
      "Paint inspection and a test spot to choose the pad and polish.",
      "One machine-polish step across the painted panels.",
      "Wipe-down inspection and paint sealant."
    ],
    "buyerNotes": [
      "Deep scratches may improve and still be there.",
      "Usually done as a Bellevue drop-off appointment.",
      "Ceramic coating is a separate package, from $699."
    ],
    "faq": [
      {
        "question": "What happened to Paint Enhancement and Level 1 Paint Correction?",
        "answer": "They are now one service, One-Step Paint Polish. A normal polish starts at $349 on a sedan. Heavier single-step swirl work is quoted after inspection, up to $499 on a sedan."
      },
      {
        "question": "Is this the right service for a new car?",
        "answer": "Yes. It replaces the old New Car Detail. It removes light dealer-prep marks and seals the paint. Add a System X ceramic coating if you want years of protection instead of months."
      },
      {
        "question": "Will it remove every scratch?",
        "answer": "No. It improves gloss and reduces swirls. Scratches you can catch with a fingernail may improve and still be visible. Heavy defects need Two-Step Paint Correction."
      }
    ],
    "internalServiceIds": [
      "paint-correction-l2",
      "system-x-crystal-plus",
      "system-x-pro-plus",
      "showroom-package"
    ]
  },
  "paint-correction-l2": {
    headline: "Two-Step Paint Correction for heavy swirls, deeper scratches, and serious gloss recovery",
    intro: "Two-Step Paint Correction is for paint that needs a more intensive restoration process. It combines a cutting step and a finishing step to reduce heavier defects while bringing back clarity, depth, and gloss.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It targets severe wash swirls, oxidation haze, deeper marring, neglected paint, and the dull finish that makes a vehicle look older in sunlight."
      },
      {
        title: "Two stages for better finish",
        body: "The first stage cuts defects; the second stage refines the paint so the finish is not left hazy. That extra step is why Two-Step is reserved for vehicles that need real restoration."
      },
      {
        title: "When to book it",
        body: "Book it for older vehicles, black paint with heavy swirls, pre-ceramic restoration, or any vehicle where One-Step Paint Polish is not enough."
      }
    ],
    processTitle: "Two-step correction process",
    process: [
      "Wash, decontaminate, clay, inspect, and test the paint before correction starts.",
      "Compound the paint with a controlled cutting step to reduce heavier defects.",
      "Refine the finish with a second polishing step to restore depth and clarity.",
      "Panel wipe, inspect under lighting, and protect the corrected surface."
    ],
    buyerNotes: [
      "This is usually a drop-off service because it needs extra time, consistent lighting, and protection from the weather.",
      "Not every defect can be safely removed if it is through the clear coat.",
      "Best paired with ceramic coating because the corrected surface deserves durable protection."
    ],
    faq: [
      {
        question: "Is Two-step correction worth it for black paint?",
        answer: "Often yes. Dark paint shows swirls and haze more clearly, and the two-stage process can dramatically improve depth and reflection."
      },
      {
        question: "Can Two-Step remove deep scratches?",
        answer: "It can reduce many deeper clear-coat scratches, but scratches through the clear or into base coat cannot be safely polished away."
      },
      {
        question: "How long does Two-Step take?",
        answer: "Most Two-Step jobs require one to two days depending on vehicle size, paint hardness, defect level, and protection choice."
      },
      {
        question: "Do I need a paint inspection first?",
        answer: "Yes. I inspect the paint first and explain whether One-Step Paint Polish, Two-Step Paint Correction, or a lighter service is the better choice."
      },
      {
        question: "What should I do after correction?",
        answer: "Avoid automatic brush washes, use safe wash methods, and strongly consider ceramic coating to protect the corrected finish."
      }
    ],
    internalServiceIds: ["system-x-crystal-plus", "system-x-pro-plus", "paint-enhancement-polish", "showroom-package"]
  },
  "ceramic-3yr": {
    headline: "3-Year Ceramic Coating for easier washing, gloss, and long-term protection",
    intro: "The 3-Year Ceramic Coating is for drivers who want a cleaner-looking vehicle with less work. It adds durable hydrophobic protection after the paint is properly washed, decontaminated, inspected, and prepared.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It helps protect against UV exposure, road grime, salt, bug residue, water spotting risk, and the constant dirt that sticks to unprotected paint."
      },
      {
        title: "Prep is the difference",
        body: "Ceramic coating is only as good as the surface underneath it. I clean and prepare the paint first so the coating is not applied over bonded dirt or haze."
      },
      {
        title: "When to book it",
        body: "Book it for new vehicles, freshly corrected paint, daily drivers you plan to keep, or any vehicle you want to maintain with easier washes."
      }
    ],
    processTitle: "Ceramic coating process",
    process: [
      "Wash, decontaminate, clay, and inspect the paint before coating prep begins.",
      "Polish or correct the paint as needed so the coating locks in a cleaner surface.",
      "Panel prep the paint to remove oils and residue that could affect coating bond.",
      "Apply, level, inspect, and cure the coating according to product requirements."
    ],
    buyerNotes: [
      "Ceramic coating is not scratch-proof, but it does make cleaning easier and adds chemical resistance.",
      "Avoid harsh washing during the cure period I explain after the service.",
      "Best results come from safe maintenance washes after coating."
    ],
    faq: [
      {
        question: "Is ceramic coating better than wax?",
        answer: "Yes, if you want longer-lasting protection and easier washing. Wax is short term; ceramic coating bonds to the paint and lasts much longer when it is cared for correctly."
      },
      {
        question: "Does ceramic coating stop scratches?",
        answer: "No coating makes paint scratch-proof. Ceramic helps with slickness, gloss, hydrophobic behavior, UV resistance, and easier cleaning, but safe wash habits still matter."
      },
      {
        question: "Do you polish before coating?",
        answer: "I inspect the paint first and explain what preparation it needs. Many vehicles benefit from at least a light polish because the coating locks in the finish underneath."
      },
      {
        question: "How do I wash a coated car?",
        answer: "Use pH-neutral soap, clean wash media, gentle drying, and avoid automatic brush washes. Maintenance Detail is available for coated vehicles."
      },
      {
        question: "Can new cars be coated?",
        answer: "Yes, and new cars are often the best candidates because protection starts before road wear and wash damage build up."
      }
    ],
    internalServiceIds: ["paint-enhancement-polish", "system-x-pro-plus", "maintenance-detail"]
  },
  "protection-package": {
    headline: "Protection Package for corrected paint sealed under ceramic coating",
    intro: "The Protection Package combines paint correction and ceramic coating so your paint is not just protected, but prepared correctly first. It is the right package when you want a serious exterior result in one plan.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It avoids the common mistake of coating over swirled or contaminated paint. I improve the finish first, then apply the ceramic coating."
      },
      {
        title: "Why bundling works",
        body: "Correction and coating belong together because coating locks in the surface. Bundling gives the job enough time for decontamination, polishing, prep, coating, and inspection."
      },
      {
        title: "When to book it",
        body: "Book it for a new vehicle you want protected, a corrected daily driver, or a vehicle you plan to keep looking sharp for years."
      }
    ],
    processTitle: "Correction and coating process",
    process: [
      "Wash, decontaminate, clay, inspect, and prepare the exterior for correction.",
      "Machine correct or polish the paint to improve gloss and reduce defects.",
      "Panel prep the corrected paint so the ceramic coating can bond cleanly.",
      "Apply ceramic coating, inspect the finish, and review maintenance instructions."
    ],
    buyerNotes: [
      "This is a premium exterior package and is usually best as a drop-off job.",
      "The exact correction level depends on paint condition and vehicle goals.",
      "Ask about maintenance washing so the protected finish stays looking right."
    ],
    faq: [
      {
        question: "Why not just ceramic coat without correction?",
        answer: "Because coating locks in what is underneath. If the paint is swirled, hazy, or contaminated, correcting first produces a cleaner and more valuable result."
      },
      {
        question: "Is this better for new cars or used cars?",
        answer: "Both can benefit. New cars often have dealer prep marks, and used cars may need correction first. I inspect the paint and explain what should be done before coating."
      },
      {
        question: "How long should I leave the car with you?",
        answer: "Plan on a longer drop-off window because correction, coating, leveling, and curing cannot be rushed."
      },
      {
        question: "Does this include wheels and windshield?",
        answer: "The package includes the preparation and protection listed on the service page. I can confirm the exact coating coverage before you book."
      },
      {
        question: "How do I maintain it?",
        answer: "Use safe wash methods, avoid brush washes, remove bugs and bird droppings quickly, and consider the Returning Client Maintenance for routine upkeep."
      }
    ],
    internalServiceIds: ["system-x-pro-plus", "paint-enhancement-polish", "paint-correction-l2"]
  },
  "full-detail-package": {
    headline: "Full Detail for a complete inside-and-out vehicle refresh",
    intro: "Full Detail is the practical full reset for most Bellevue and Omaha drivers. It combines the interior clean people notice when they sit down with the exterior wash, decontamination, and protection people notice from the curb.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It handles the vehicle as a whole: dusty cabin, dirty mats, glass film, road grime, wheels, rough paint feel, dull tires, and the lack of protection after months of driving."
      },
      {
        title: "Why it is the best everyday package",
        body: "Most customers do not need a separate interior and exterior visit. Bundling them gives better value and a cleaner, more balanced result."
      },
      {
        title: "When to book it",
        body: "Book it twice a year, before a road trip, after winter, before a special event, or whenever the whole vehicle needs a thorough cleanup."
      }
    ],
    processTitle: "Full detail process",
    process: [
      "Inspect vehicle size, interior condition, exterior contamination, wheels, glass, and paint feel.",
      "Complete the Interior Detail process for the cabin and trunk.",
      "Wash, decontaminate, and protect the exterior with a premium sealant.",
      "Finish trim, tires, glass, jambs, and final presentation details."
    ],
    buyerNotes: [
      "Choose Showroom Detail for deep interior extraction plus machine polishing.",
      "Add Odor Removal if the cabin has smoke, mildew, pet, or food smells.",
      "Returning Client Maintenance is best after a full detail if you want to keep it clean."
    ],
    faq: [
      {
        question: "Is Full Detail good for most vehicles?",
        answer: "Yes. It is the right choice for normal daily-driver buildup where both interior and exterior need attention."
      },
      {
        question: "Does it include paint correction?",
        answer: "No. It includes exterior cleaning and protection. If the paint is dull or swirled, compare One-Step Paint Polish or Showroom Detail."
      },
      {
        question: "Does it include shampooing?",
        answer: "It includes the Interior Detail level of cleaning. Heavy fabric shampooing and extraction are part of Deep Interior or Showroom Detail."
      },
      {
        question: "How often should I book it?",
        answer: "Many customers book a full detail seasonally or twice per year, then use Returning Client Maintenance visits in between."
      },
      {
        question: "Can this be mobile?",
        answer: "Often yes, depending on weather, space, vehicle condition, and whether the location has a standard electrical outlet and an outdoor water spigot or hose."
      }
    ],
    internalServiceIds: ["showroom-package", "maintenance-detail", "paint-enhancement-polish", "interior-reset"]
  },
  "showroom-package": {
    "headline": "Showroom Detail for dirty, dull vehicles and vehicles you are selling",
    "intro": "Showroom Detail is the biggest inside-and-out improvement I offer. It combines Deep Interior with a one-step machine polish and an engine-bay cleaning, and it is also my pre-sale package for listing photos, trade-in, or a private showing. Plan on a full day.",
    "sections": [
      {
        "title": "When this service makes sense",
        "body": "Choose it when the cabin needs extraction and the paint looks dull, or when you want the vehicle to photograph and show well for a sale."
      },
      {
        "title": "What is included",
        "body": "Deep Interior with shampoo and hot-water extraction, a one-step machine polish and sealant, and an engine-bay cleaning."
      },
      {
        "title": "What is extra",
        "body": "Headlight restoration is a $100 add-on for the pair. Heavy smoke, urine, or mildew needs Odor Removal (Clean + Ozone). Deep scratches may need Two-Step Paint Correction."
      }
    ],
    "processTitle": "Showroom detail process",
    "process": [
      "Walk around the vehicle and confirm priorities.",
      "Deep Interior cleaning with shampoo and hot-water extraction.",
      "Wash, decontaminate, and machine polish the paint, then seal it.",
      "Clean the engine bay and finish the tires, trim, and glass."
    ],
    "buyerNotes": [
      "Plan on a full day; usually a Bellevue drop-off.",
      "Replaces the old Pre-Sale Detail Package.",
      "Headlight restoration is a $100 add-on."
    ],
    "faq": [
      {
        "question": "Is Showroom Detail better than Full Detail?",
        "answer": "It is a bigger job. Full Detail is the everyday inside-and-out reset. Showroom Detail adds extraction, a machine polish, and the engine bay."
      },
      {
        "question": "I am selling my car. Which service should I book?",
        "answer": "Showroom Detail. It replaced the Pre-Sale Detail Package. If the vehicle is already clean inside, text me photos and I can tell you whether a Full Detail or One-Step Paint Polish is enough."
      },
      {
        "question": "Does it remove deep scratches?",
        "answer": "No. It includes a one-step polish, not two-step correction. Heavy defects may need Two-Step Paint Correction."
      }
    ],
    "internalServiceIds": [
      "full-detail-package",
      "paint-enhancement-polish",
      "odor-elimination",
      "interior-reset"
    ]
  },
  "maintenance-detail": {
    "headline": "Returning Client Maintenance for vehicles I have already detailed",
    "intro": "Returning Client Maintenance is upkeep after I have already detailed, corrected, or coated the vehicle. It keeps the finish cleaner and stops the interior from sliding backward. Nothing is billed automatically. Book the next visit when you want it.",
    "sections": [
      {
        "title": "Who it is for",
        "body": "Returning clients, ceramic-coated vehicles, and vehicles I have detailed recently."
      },
      {
        "title": "What is included",
        "body": "A safe hand wash, a maintenance vacuum and wipe-down, glass inside and out, tire dressing, and a spray sealant refresh."
      },
      {
        "title": "When to book it",
        "body": "Book it every few weeks or months after a full detail, paint polish, or ceramic coating."
      }
    ],
    "processTitle": "Maintenance visit process",
    "process": [
      "Safe pre-rinse and hand wash.",
      "Vacuum and quick interior wipe-down.",
      "Glass inside and out and tire dressing.",
      "Spray sealant refresh."
    ],
    "buyerNotes": [
      "Sedans start at $119, small SUVs $139, trucks $159, XL $179.",
      "Nothing is billed automatically.",
      "Bellevue drop-off, or mobile at 40°F and above using your water and power."
    ],
    "faq": [
      {
        "question": "Can this be my first service?",
        "answer": "Usually not. A vehicle that has not been detailed recently starts with Interior Detail or Full Detail so the maintenance visit has a clean baseline."
      },
      {
        "question": "Is this a subscription?",
        "answer": "No. Nothing is billed automatically. Book the next visit when you want it."
      },
      {
        "question": "What happened to Maintenance Interior?",
        "answer": "It was folded into this visit and Interior Detail to keep the menu simpler. Returning clients book this visit; everyone else starts with Interior Detail."
      }
    ],
    "internalServiceIds": [
      "full-detail-package",
      "interior-detail",
      "system-x-pro-plus",
      "exterior-enhancement"
    ]
  },
  "rv-boat-wash-wax": {
    headline: "RV and Boat Wash and Wax for large-surface cleaning and UV protection",
    intro: "RV and Boat Wash and Wax is quoted by size, access, exterior material, bug buildup, road grime, water spotting, and sun exposure. Large vehicles take more time and need a careful process.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It cleans large exterior surfaces, removes road film and bugs, improves appearance, and adds UV-focused wax or sealant protection."
      },
      {
        title: "Why photos help",
        body: "RV and boat condition varies widely. Photos help me account for height, oxidation, length, access, decals, and the condition of the surface."
      },
      {
        title: "When to book it",
        body: "Book before storage, after travel season, before lake season, or when the surface feels dirty, chalky, or unprotected."
      }
    ],
    processTitle: "RV and boat exterior process",
    process: [
      "Confirm size, access, water and power access, height, surface condition, and safety requirements.",
      "Wash accessible exterior surfaces, wheels, arches, roof areas where safe, and bug-heavy zones.",
      "Address road film, water spots, grime, and surface contamination according to condition.",
      "Apply wax or sealant protection and review any oxidation concerns for future restoration."
    ],
    buyerNotes: [
      "Pricing is usually based on length, condition, height, and access.",
      "Heavy oxidation requires Oxidation Removal, not a standard wash and wax.",
      "Weather and safe working access can affect scheduling."
    ],
    faq: [
      {
        question: "Why is RV and boat pricing by foot?",
        answer: "Large vehicles vary by length, height, surface area, and access. Per-foot pricing keeps the quote fair instead of treating them like cars."
      },
      {
        question: "Can you wash the roof?",
        answer: "Roof cleaning depends on safe access, material, condition, and weather. I will confirm what I can safely clean before the job."
      },
      {
        question: "Does this remove oxidation?",
        answer: "No, not heavy oxidation. Oxidation Removal uses machine compounding and polishing to restore chalky gel coat or faded surfaces."
      },
      {
        question: "Do I need to provide water or power?",
        answer: "Yes. Like every mobile appointment, RV and boat work needs access to a standard electrical outlet and an outdoor water spigot or hose at the service location. If water and power are not available there, the Bellevue drop-off location at 1907 Arlington Cir, Bellevue, NE 68123 may be an option."
      },
      {
        question: "Should I send photos?",
        answer: "Yes. Photos of all sides, problem areas, height, and oxidation help produce a better quote."
      }
    ],
    internalServiceIds: ["rv-boat-oxidation", "exterior-enhancement", "system-x-crystal-plus", "paint-enhancement-polish"]
  },
  "rv-boat-oxidation": {
    headline: "RV and Boat Oxidation Removal for chalky gel coat and faded surfaces",
    intro: "Oxidation Removal is for RVs and boats that no longer respond to a normal wash. It uses machine compounding and polishing to restore color, gloss, and a cleaner surface before sealing.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It targets chalky gel coat, faded color, cloudy reflection, sun damage, and the white residue that returns after simple washing."
      },
      {
        title: "Why restoration takes time",
        body: "Oxidized surfaces need cutting, polishing, and protection. The worse the oxidation, the more testing and controlled passes are needed."
      },
      {
        title: "When to book it",
        body: "Book it before selling, before boating season, after long outdoor storage, or when wash and wax no longer improves the surface."
      }
    ],
    processTitle: "Oxidation restoration process",
    process: [
      "Inspect oxidation level, gel coat condition, decals, access, height, and surface sensitivity.",
      "Wash and prepare the surface so compound can work cleanly.",
      "Machine compound and polish faded areas to restore gloss and color where safely possible.",
      "Seal the restored surface and recommend maintenance to slow future oxidation."
    ],
    buyerNotes: [
      "Severe oxidation may require multiple stages or may only improve, not fully restore.",
      "Decals, older gel coat, and failing surfaces may limit how much improvement is possible.",
      "Photos are important before quoting."
    ],
    faq: [
      {
        question: "Can you fully restore badly oxidized gel coat?",
        answer: "Many oxidized surfaces improve significantly, but extremely weathered or failing gel coat may not return to a new look. I will explain what improvement is realistic after I inspect it."
      },
      {
        question: "How is this different from wash and wax?",
        answer: "Wash and wax cleans and protects. Oxidation Removal uses machine compounding and polishing to cut through chalky dead surface material."
      },
      {
        question: "Will oxidation come back?",
        answer: "Oxidation can return over time with UV exposure and poor maintenance. Sealant, covered storage, and regular cleaning slow it down."
      },
      {
        question: "Is this priced by foot?",
        answer: "Pricing depends on length, height, condition, oxidation severity, and access because labor can vary dramatically."
      },
      {
        question: "Can you work on boats and RVs mobile?",
        answer: "Often yes, as long as there is safe access and space, suitable weather, and access to a standard electrical outlet and an outdoor water spigot or hose at the location."
      }
    ],
    internalServiceIds: ["rv-boat-wash-wax", "paint-enhancement-polish", "system-x-pro-plus", "exterior-enhancement"]
  },
  "tractor-detailing-service": {
    headline: "Tractor and Equipment Cleanup for heavy-duty work vehicles",
    intro: "I offer Tractor and Equipment Cleanup for agricultural and work equipment that needs mud, grease, grime, cab dirt, glass film, and buildup removed so it looks better and is easier to inspect.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It cleans the mess that comes from real work: mud, grease, dust, dirty cabs, cloudy glass, and exterior buildup around machinery surfaces."
      },
      {
        title: "Why equipment cleaning matters",
        body: "Clean equipment is easier to inspect, nicer to operate, and better presented for resale, trade-in, or seasonal maintenance."
      },
      {
        title: "Best time to request a quote",
        body: "Request a quote after harvest, before sale, before storage, after field work, or when cab visibility and comfort need attention."
      }
    ],
    processTitle: "Equipment cleanup process",
    process: [
      "Review equipment type, access, grease level, mud, cab condition, and sensitive components.",
      "Degrease and pressure clean exterior surfaces where it is safe to do so.",
      "Clean cab touch points, glass, floor areas, panels, and visible interior surfaces.",
      "Inspect remaining buildup and recommend any extra labor for severe contamination."
    ],
    buyerNotes: [
      "Heavy grease, mud, and access issues can change the quote.",
      "Sensitive components are handled carefully and discussed before stronger cleaning.",
      "Photos help estimate time before scheduling."
    ],
    faq: [
      {
        question: "Can you clean farm equipment on site?",
        answer: "Often yes, depending on location, access, weather, the type of equipment, and whether there is access to a standard electrical outlet and an outdoor water spigot or hose."
      },
      {
        question: "Does this include engine degreasing?",
        answer: "Heavy-duty degreasing is included where it can be done safely. I check sensitive areas before cleaning."
      },
      {
        question: "Can you clean the cab interior?",
        answer: "Yes. Cab wipe-down, glass cleaning, dust removal, and visible interior cleanup are included."
      },
      {
        question: "How do you quote equipment?",
        answer: "Quotes depend on size, contamination, grease, mud, access, and the depth of cleaning needed."
      },
      {
        question: "Should I send photos?",
        answer: "Yes. Photos make it much easier to estimate labor accurately."
      }
    ],
    internalServiceIds: ["rv-boat-wash-wax", "exterior-enhancement", "interior-detail", "showroom-package"]
  },
  "odor-elimination": {
    headline: "Odor Removal (Clean + Ozone) for smoke, pet, mildew, and food smells",
    intro: "Odor Removal is Bellevue drop-off only. The price includes the interior clean, then ozone. The car stays empty during treatment and airs out before pickup. Plan on leaving it for the day.",
    sections: [
      {
        title: "When this service makes sense",
        body: "It targets smoke, pet accidents, mildew, food spills, musty carpet, and stale cabin smells that live in fabric, foam, vents, headliners, and hidden debris."
      },
      {
        title: "Why source removal matters",
        body: "Odor treatment works best after the physical source is cleaned. I combine cleaning, enzyme treatment when needed, and ozone treatment instead of covering the smell with fragrance."
      },
      {
        title: "When to book it",
        body: "Book after buying a used car, after smoke exposure, after pet accidents, after leaks or mildew smell, or before selling a vehicle with odor history."
      }
    ],
    processTitle: "Odor removal process",
    process: [
      "Inspect odor type, likely source, fabric condition, HVAC smell, carpet, seats, and headliner risk.",
      "Vacuum and clean interior surfaces to remove odor-causing residue before treatment.",
      "Use enzyme or targeted treatment on problem areas when appropriate.",
      "Run controlled ozone treatment and air out the vehicle before final inspection."
    ],
    buyerNotes: [
      "This service is Bellevue drop-off only because the vehicle must remain unoccupied during ozone treatment and be aired out before pickup.",
      "The listed price includes the interior clean, then ozone.",
      "Water leaks, mold, or active contamination must be corrected or smells can return.",
      "Ozone treatment requires the vehicle to be empty of people, pets, and sensitive items during the process."
    ],
    faq: [
      {
        question: "Does ozone permanently remove smoke smell?",
        answer: "Ozone can destroy many odor compounds, but smoke is difficult if residue remains in fabric, headliner, vents, or foam. Cleaning the source first gives the best result."
      },
      {
        question: "Is ozone safe?",
        answer: "Ozone is only used while the vehicle is unoccupied and then aired out. That is why this service must be completed as a Bellevue drop-off appointment. I follow a controlled process before the vehicle is ready for pickup."
      },
      {
        question: "Will odor come back?",
        answer: "Odor can return if the source remains, such as a water leak, mold, or ongoing smoking. I will point out anything I find that could make the smell return."
      },
      {
        question: "Does this price include the interior clean?",
        answer: "Yes. Odor Removal includes the interior clean, then ozone. The $125 ozone add-on is ozone only, after the cabin has already been cleaned."
      },
      {
        question: "Can you treat pet odor?",
        answer: "Yes, pet odor can often be improved with cleaning, enzyme treatment, and ozone depending on severity and whether urine or moisture reached foam or carpet backing."
      }
    ],
    internalServiceIds: ["interior-reset", "showroom-package", "interior-detail"]
  },
  "ppf-inquiry": {
    headline: "Paint Protection Film inquiry for rock-chip protection and high-impact areas",
    intro: "Paint protection film is not on the schedule yet. Send the vehicle and the panels you want covered, such as the bumper, hood, or full front, for a later quote. You cannot book this online today.",
    sections: [
      {
        title: "When this service makes sense",
        body: "PPF helps protect bumpers, hoods, mirrors, fenders, and other high-impact areas from chips, scuffs, and road debris."
      },
      {
        title: "PPF and ceramic are different",
        body: "Ceramic coating adds slickness and chemical resistance. PPF adds a physical film barrier. The best protection often combines both."
      },
      {
        title: "Best time to inquire",
        body: "Ask about PPF for new vehicles, highway commuters, performance cars, dark paint, and vehicles you want to keep chip-free as long as possible."
      }
    ],
    processTitle: "PPF inquiry process",
    process: [
      "Review the vehicle, paint condition, desired coverage areas, and driving habits.",
      "Discuss partial-front, full-front, mirror, bumper, or custom coverage needs.",
      "Confirm whether paint correction or coating should happen before or after film.",
      "Provide a custom recommendation based on protection goals and budget."
    ],
    buyerNotes: [
      "PPF pricing depends on vehicle, coverage area, film choice, and paint condition.",
      "Paint should be corrected before film if defects would be trapped underneath.",
      "Ceramic coating can be added over film for easier cleaning."
    ],
    faq: [
      {
        question: "Is PPF better than ceramic coating?",
        answer: "They solve different problems. PPF protects against physical impacts like rock chips. Ceramic coating helps with slickness, gloss, chemical resistance, and easier washing."
      },
      {
        question: "Can PPF be installed on a used car?",
        answer: "Yes, but the paint should be inspected and often corrected first so defects are not trapped under the film."
      },
      {
        question: "What areas should I protect?",
        answer: "Common areas include front bumper, hood, fenders, mirrors, door cups, and high-impact zones. Coverage depends on driving habits and budget."
      },
      {
        question: "Can ceramic coating go over PPF?",
        answer: "Yes. Coating over film can make it easier to clean and maintain."
      },
      {
        question: "Is this available for instant online booking?",
        answer: "PPF should start with an inquiry because coverage, vehicle shape, and paint condition affect the quote."
      }
    ],
    internalServiceIds: ["system-x-crystal-plus", "system-x-pro-plus", "paint-enhancement-polish"]
  }
};

Object.assign(SERVICE_PAGE_CONTENT, {
  "system-x-crystal-plus": {
    headline: "System X Crystal+ protection without paying for correction you do not need",
    intro: "Crystal+ Essential is the entry point to certified System X protection. It pairs careful decontamination and light gloss enhancement with a registered 2-year coating package for newer or well-kept daily drivers.",
    sections: [
      { title: "What is included", body: "A safe wash, iron removal, clay decontamination, light gloss-enhancement polish, panel prep, System X Crystal+ on painted surfaces, warranty registration, and a clear aftercare guide." },
      { title: "Good fit for", body: "Choose Crystal+ when the paint is already in good condition and you want easier washing, stronger gloss, and longer-lasting protection at the lowest System X package price." }
    ],
    processTitle: "How Crystal+ Essential is installed",
    process: ["Inspect the paint and agree on the prep plan", "Wash and chemically decontaminate the exterior", "Clay and lightly polish the paint", "Panel-wipe and install Crystal+", "Cure, inspect, register, and explain aftercare"],
    buyerNotes: ["Starting price assumes average paint condition.", "Deeper swirl or scratch removal is quoted before work begins."],
    faq: [
      { question: "How long is Crystal+ covered?", answer: "Crystal+ carries a 2-year System X warranty when installed, registered, and maintained according to the manufacturer requirements." },
      { question: "Does it include paint correction?", answer: "It includes light gloss enhancement. Paint that needs meaningful defect removal is better suited to Pro+, MAX G+, or a separate correction service." }
    ],
    internalServiceIds: ["system-x-pro-plus", "paint-enhancement-polish", "maintenance-detail"]
  },
  "system-x-pro-plus": {
    headline: "System X Pro+ for daily drivers that need paint improvement and longer-term protection",
    intro: "Pro+ Signature is a good fit when you plan to keep the vehicle and want more than an entry-level coating. I prep and machine-polish the paint, coat it with Pro+, and add Glass+ to the windshield.",
    sections: [
      { title: "What is included", body: "Full decontamination, single-stage paint enhancement, panel prep, System X Pro+ on painted surfaces, Glass+ on the windshield, CARFAX registration, and aftercare guidance." },
      { title: "Why people choose Pro+", body: "It includes the paint enhancement most daily drivers need and adds a longer coating term without moving all the way to the MAX G+ package." }
    ],
    processTitle: "How Pro+ Signature is installed",
    process: ["Inspect paint and document existing defects", "Wash, iron-decontaminate, and clay", "Machine-polish for gloss and defect reduction", "Panel-wipe and install Pro+ and Glass+", "Cure, inspect, register, and review aftercare"],
    buyerNotes: ["Up to 6 years of protection depends on registration and required maintenance.", "Deep defects may require a correction upgrade."],
    faq: [
      { question: "Is Pro+ the best package for a daily driver?", answer: "For most owners, yes. It combines visible paint improvement, long-term protection, and windshield coating at the strongest value point in the lineup." },
      { question: "Is the windshield included?", answer: "Yes. System X Glass+ on the windshield is included in Pro+ Signature." }
    ],
    internalServiceIds: ["system-x-crystal-plus", "system-x-max-g-plus", "maintenance-detail"]
  },
  "system-x-max-g-plus": {
    headline: "MAX G+ Ultimate for long-term exterior protection",
    intro: "MAX G+ Ultimate is for long-term owners who want paint correction plus coordinated protection for paint, wheel faces, and windshield in one certified System X package.",
    sections: [
      { title: "What is included", body: "Single-stage paint correction, System X MAX G+ on paint and applicable exterior surfaces, Wheel+ on wheel faces, Glass+ on the windshield, registration, and a tailored aftercare plan." },
      { title: "Good fit for MAX G+", body: "It makes sense for long-term ownership, black paint, and vehicles where you want the paint, wheel faces, and windshield handled together." }
    ],
    processTitle: "How MAX G+ Ultimate is installed",
    process: ["Inspect and measure the finish", "Deep-clean and decontaminate", "Complete single-stage paint correction", "Install MAX G+, Wheel+, and Glass+", "Cure, inspect, register, and hand off the care plan"],
    buyerNotes: ["Lifetime-warranty eligibility is subject to System X registration and maintenance requirements.", "Large vehicles or severe defects may require additional product or correction time."],
    faq: [
      { question: "Are wheels and glass included?", answer: "Yes. Wheel faces receive Wheel+ and the windshield receives Glass+." },
      { question: "Does MAX G+ remove every scratch?", answer: "No safe correction can guarantee every deep defect. The included single-stage correction targets broad gloss and swirl improvement; deeper work is discussed after inspection." }
    ],
    internalServiceIds: ["system-x-pro-plus", "system-x-phantom-2k", "paint-correction-l2"]
  },
  "system-x-phantom-2k": {
    headline: "Phantom 2K for specialty finishes and vehicles that need a more involved correction plan",
    intro: "Phantom 2K Bespoke starts with a paint inspection. Depending on the finish, I use one or two polishing stages before installing the two-part coating system.",
    sections: [
      { title: "What is included", body: "A vehicle-specific correction plan, Phantom 2K on paint and applicable exterior surfaces, Wheel+ on wheel faces, Glass+ on the windshield, registration, cure inspection, and detailed aftercare." },
      { title: "Why the plan is tailored", body: "Collector cars, black paint, repainted panels, and specialty finishes do not all need the same polishing process. Inspection protects the finish and keeps the quote honest." }
    ],
    processTitle: "How Phantom 2K Bespoke is installed",
    process: ["Inspect paint history, defects, and finish type", "Decontaminate and perform test spots", "Complete the agreed one- or two-stage correction", "Install Phantom 2K, Wheel+, and Glass+", "Cure, inspect, register, and deliver the care plan"],
    buyerNotes: ["The final correction plan is confirmed after inspection.", "The starting price assumes a standard-size sedan with correctable paint."],
    faq: [
      { question: "Why does Phantom 2K require an inspection?", answer: "Its buyers usually expect the highest finish quality. Inspection determines the safe correction steps before coating locks in the final appearance." },
      { question: "Can I book it online?", answer: "Yes. You can start the booking request online, and I will confirm the paint condition, polishing steps, and price before the appointment." }
    ],
    internalServiceIds: ["system-x-max-g-plus", "paint-correction-l2", "maintenance-detail"]
  }
} satisfies Record<string, ServicePageContent>);
