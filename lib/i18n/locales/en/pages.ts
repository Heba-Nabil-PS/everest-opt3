export const pages = {
  about: {
    meta: {
      title: "About Everest Industrial | Manufacturing since 1981",
      description:
        "Over four decades of commercial refrigeration from Sharjah, UAE: our story, mission, vision and values, and the leadership behind Everest.",
    },
    hero: {
      eyebrow: "About Everest",
      headline: "Over four decades of cooling, one commitment to excellence.",
      subline:
        "Since 1981, Everest Industrial has built a legacy of quality, innovation and reliable service. Certified to international standards and driven by a commitment to excellence, we develop energy-efficient cooling solutions for leading brands around the world.",
    },
    overview: {
      eyebrow: "Company overview",
      heading: "Our story",
      paragraphs: [
        "With more than 45 years in commercial refrigeration, Everest Industrial has built a legacy founded on quality, innovation and reliable service. What began in Sharjah in 1981 has grown into a manufacturing group with factories across the Middle East, Africa and Asia, supplying leading beverage and FMCG brands worldwide.",
        "Our operations are certified to international standards for quality, environmental management and occupational health and safety (ISO 9001, ISO 14001 and ISO 45001), and our products are tested in our own accredited laboratory before they reach the market.",
        "Driven by a commitment to excellence, we continue to push the boundaries of innovation and sustainability, developing energy-efficient cooling solutions that help our partners grow while reducing their impact on the environment.",
      ],
      imageAlt: "Everest production line in Sharjah",
      stats: [
        { value: "1981", label: "Founded in Sharjah, UAE" },
        { value: "4M+", label: "Cabinets delivered" },
        { value: "86+", label: "Export markets" },
        { value: "45+", label: "Years of industry experience" },
      ],
    },
    mvv: {
      eyebrow: "Mission, vision and values",
      heading: "Our commitment extends beyond our products and services.",
      brandMessage: "Where precision meets purpose: engineering solutions that move industries forward.",
      mission: {
        label: "Our mission",
        body: "To deliver reliable, customized refrigeration and manufacturing solutions.",
      },
      vision: {
        label: "Our vision",
        body: "To be the refrigeration partner that global beverage and FMCG brands specify by default across the Middle East, Africa and Asia.",
      },
      values: {
        eyebrow: "Our values",
        heading: "What we stand for",
        intro: "Eight values guide every decision we make. Select a value to read more.",
        items: [
          { title: "Integrity", body: "We do what's right, even when no one is watching." },
          { title: "Innovation", body: "We constantly challenge the status quo to find better ways." },
          { title: "Customer focus", body: "We listen, adapt, and deliver beyond expectations." },
          { title: "Excellence", body: "We take pride in quality and precision at every step." },
          { title: "Sustainability", body: "We build with tomorrow in mind." },
          { title: "Accountability", body: "We own our work and its results." },
          { title: "Teamwork", body: "We collaborate openly and support each other's growth." },
          { title: "Reliability", body: "We deliver consistent, dependable products and service." },
        ],
      },
    },
    leadership: {
      eyebrow: "Leadership",
      heading: "Meet the Everest strategic leadership",
      intro: "The team guiding Everest's growth, partnerships and commitment to excellence across every market we serve.",
    },
    cta: {
      eyebrow: "Our products",
      heading: "Discover the range behind our reputation",
      body: "Explore our full range of chillers and freezers, built to perform and customised for your brand.",
      primary: "View Our Products",
      secondary: "Customize Your Fridge",
    },
  },

  products: {
    meta: {
      title: "Commercial Refrigeration Products | Everest Industrial",
      description:
        "Chillers and freezers for commercial refrigeration — single, double, triple and quad door, countertop, can cooler, open type, horizontal and vertical. Filter by type, capacity, doors and energy class.",
    },
    hero: {
      eyebrow: "Products",
      headline: "Built to perform, designed for your needs.",
      subline:
        "Everest chillers and freezers combine proven engineering with smart, energy-efficient technology for reliable performance in any climate. Each cabinet can be customised with your branding, lighting and shelving, turning it into a powerful point-of-sale asset. Grow your brand's presence with Everest, where quality, innovation and service are built into every cooler.",
    },
    customizationCard: {
      eyebrow: "Made to order",
      title: "Customize your fridge",
      body: "Your brand, your cooler. We tailor every detail and build it in our own factories.",
      cta: "Explore customization",
      options: ["Brand wrap", "LCD canopy", "Glass etching", "Shelving", "Smart controller", "+ more"],
      steps: ["Share your brand and outlet", "We design the cabinet", "Built and delivered by Everest"],
    },
    /* The model card's spec list (client amend P4). */
    card: {
      dimensions: "Dimensions",
      cabinType: "Cabin Type",
      capacity: "Capacity",
      range: "Range",
      learnMore: "Learn More",
    },
    /* Door-frame styles: the "Range" of a model. */
    frameStyles: {
      standard: "Standard",
      f2020: "F2020",
      frameless: "Frameless",
      "frameless-led": "Frameless LED",
    },
    categoriesHeading: "Choose a range",
    allModelsHeading: "Our range",
    allModelsIntro:
      "All {n} models across chillers and freezers, filterable in one grid.",
    filters: {
      heading: "Filter models",
      capacity: "Capacity",
      doors: "Doors",
      energyClass: "Energy class",
      refrigerant: "Refrigerant",
      width: "Cabinet width",
      any: "Any",
      applied: "{n} filter applied",
      appliedPlural: "{n} filters applied",
      type: "Type",
      allTypes: "All types",
      open: "Open front",
      hide: "Hide filters",
      show: "Show filters",
      remove: "Remove filter",
      category: "Category",
      cabinType: "Cabin Type",
      frameStyle: "Frame Style",
      clear: "Clear",
      bands: ["Up to 250 L", "251–500 L", "501–1,000 L", "Over 1,000 L"],
      button: "Filter",
      done: "Show {n} models",
      close: "Close filters",
    },
    sort: {
      featured: "Featured",
      capacityAsc: "Capacity: low to high",
      capacityDesc: "Capacity: high to low",
      energy: "Most efficient first",
      nameAsc: "Model name A–Z",
    },
    help: {
      eyebrow: "Custom solutions",
      heading: "Not sure which range fits? Customize your fridge.",
      body: "Tell us the outlet, the shelf space and the product you sell. We build a cooler around your brand — inside Everest series production, not as a one-off.",
      cta: "Customize your fridge",
      secondaryCta: "Talk to an engineer",
      features: [
        { title: "Your brand livery", body: "Canopy, door graphics and LED signage" },
        { title: "Capacity and layout", body: "Shelving, pack formats and door count" },
        { title: "Market-ready spec", body: "Voltage, climate class and refrigerant" },
      ],
    },
  },

  productPage: {
    galleryHeading: "Product gallery",
    zoomLabel: "Zoom",
    overviewHeading: "Overview",
    specHeading: "Full specification",
    specNote:
      "Specifications are nominal and measured at 25°C ambient. Tolerances and market-specific variants are confirmed on quotation.",
    featuresHeading: "Features and benefits",
    technologyHeading: "Technology in this model",
    downloadsHeading: "Downloads",
    downloadsIntro: "Spec sheet, user manual and range brochure — all direct downloads, no form.",
    quoteHeading: "Request a quote for this model",
    quoteBody:
      "Your inquiry arrives pre-filled with this model name and code, so nothing is lost in translation.",
    relatedHeading: "Related models in this range",
    retailHeading: "Buying a single unit?",
    retailBody: "This model is also listed for single-unit purchase on regional marketplaces.",
    energyNote: "Annual consumption measured over a standard 24-hour duty cycle at 25°C ambient.",
    atAGlance: "At a glance",
    storyEyebrow: "The cabinet",
    /* Simplified model page (client amend P5). */
    keyBenefits: "Key benefits",
    photosHeading: "Photos & videos",
    filesHeading: "Files",
    technicalHeading: "Technical information",
    specSheet: "Specification sheet",
    userManual: "User manual",
    rangeBrochure: "Range brochure",
    energyLabel: "Energy label",
    /* Technical information rows, as named in the client mockup. */
    externalDimensions: "External dimensions (W x D x H)",
    internalDimensions: "Internal dimensions",
    grossVolume: "Gross volume",
    netVolume: "Net volume",
    numberOfShelves: "Number of shelves",
    containerLoading: "Container loading (20ft / 40ft)",
    onRequest: "On request",
    ctaHeading: "Interested in this model?",
    ctaBody: "Get a quote or customise it with your brand.",
  },

  industries: {
    meta: {
      title: "Industries We Cool | Everest Industrial",
      description:
        "Beverage, dairy, retail and convenience, foodservice and hospitality. The Everest ranges specified for each sector, with real deployment references.",
    },
    hero: {
      eyebrow: "Industries",
      headline: "Every sector cools for a different reason.",
      subline:
        "A beverage bottler is buying visibility. A dairy is buying an unbroken cold chain. A hotel is buying silence. The cabinet changes accordingly.",
    },
    heading: "Sectors we supply",
    productsLabel: "Ranges specified here",
    referenceLabel: "Deployment reference",
    items: [
      {
        name: "Beverage",
        summary: "Chilled visibility at the point of impulse, in outlets where the door never stays shut.",
        body: "Beverage brands measure a cooler by how much cold product is visible and how fast it recovers after a rush. Everest specifies high-transparency glazing, full-height LED and demand-matched compressor control so the bottom shelf is as cold as the top at 6pm on a Thursday.",
        reference: "National bottler rollout across 2,400 outlets in the GCC, single specification, phased over eleven months.",
      },
      {
        name: "Dairy",
        summary: "Tight temperature bands and an audit trail that survives a food-safety inspection.",
        body: "Dairy tolerates far less drift than soft drinks. Everest dairy-specified units run narrower control bands, faster pull-down after door opening, and controllers that log excursions so quality teams can evidence the cold chain rather than assert it.",
        reference: "Regional dairy group standardised on Everest counter-top and visi units across depot and outlet tiers.",
      },
      {
        name: "Retail & convenience",
        summary: "Maximum facings per square metre of floor, with predictable running cost.",
        body: "In convenience retail the cabinet competes with the shelf it displaces. Everest sizes the range around common store footprints, so a buyer can raise facings without redrawing the aisle — and can forecast the energy line because consumption is published per model.",
        reference: "Convenience chain retrofit programme: 1,100 units replaced, measured energy reduction of 18% against the outgoing fleet.",
      },
      {
        name: "Foodservice",
        summary: "Frozen and chilled storage that holds through a service rush and a back-door delivery.",
        body: "Kitchens abuse equipment by design. Foodservice units are specified with heavier gasket sections, reinforced hinges and defrost cycles timed around service periods rather than a fixed clock.",
        reference: "Quick-service group deployed Everest chest and upright freezers across 300 kitchens in three markets.",
      },
      {
        name: "Hospitality",
        summary: "Quiet cabinets, clean finishes and drinking water that guests can see is filtered.",
        body: "In hotels the specification argument is noise and finish. Everest hospitality units run lower noise profiles, with countertop chillers for rooms and lounges and quiet vertical freezers for back-of-house kitchens.",
        reference: "Five-star group standardised Everest countertop chillers and vertical freezers across 46 properties.",
      },
    ],
    cta: {
      heading: "Tell us the sector and the constraint.",
      body: "We will specify against the constraint you actually have — temperature band, footprint, noise, energy line or rollout speed.",
      primary: "Request a Quote",
    },
  },

  innovation: {
    meta: {
      title: "Research & Development | Everest Industrial",
      description:
        "Independent refrigeration innovation: in-house R&D teams, laboratories in the UAE, Sri Lanka and Egypt, an ISO/IEC 17025 accredited lab, and products engineered from 50°C heat to deep cold.",
    },
    /* Full page from the client's R&D copy (client amend R1). */
    hero: {
      eyebrow: "Research & Development",
      headline: "Engineering the future of refrigeration",
      tagline: "Independent Innovation. Advanced Engineering. Global Excellence.",
      subline:
        "At Everest Industrial, innovation is at the heart of everything we do. We are an independent refrigeration technology innovator, developing advanced and reliable refrigeration solutions for diverse global markets.",
    },
    inHouse: {
      eyebrow: "In-house R&D",
      heading: "From concept to manufacturing, under one roof",
      body: "With a dedicated team of approximately 20 R&D professionals and established testing facilities across the UAE, Sri Lanka and Egypt, we have the engineering expertise and infrastructure to manage the complete product development journey, from concept and design to testing, validation and manufacturing.",
      stats: [
        { value: "~20", label: "R&D professionals" },
        { value: "3", label: "R&D labs: UAE, Sri Lanka and Egypt" },
        { value: "50°C", label: "Ambient heat our products are engineered for" },
        { value: "ISO/IEC 17025", label: "Accredited laboratory" },
      ],
    },
    capabilities: {
      eyebrow: "Our engineering capabilities",
      heading: "Multidisciplinary teams, one engineering standard",
      intro: "Our multidisciplinary engineering teams specialize in:",
      items: [
        { title: "3D CAD design and product development", body: "Using AutoCAD and Autodesk Inventor." },
        { title: "Mechanical, sheet metal and structural engineering", body: "Strong, durable cabinets built for demanding use." },
        { title: "Refrigeration system design", body: "Development and balancing of the full cooling system." },
        { title: "Electrical and control systems", body: "Electrical circuit design and control system integration." },
        { title: "Thermal engineering", body: "Product performance optimization." },
        { title: "Customized engineering solutions", body: "Independent product development tailored to each partner." },
      ],
    },
    solutions: {
      eyebrow: "Comprehensive refrigeration solutions",
      heading: "Engineered for every product and temperature",
      intro: "A comprehensive range of commercial refrigeration solutions engineered for diverse products, applications and temperature requirements.",
      cta: "View Our Products",
      items: [
        "Beverage, bottled water and juice coolers",
        "Chocolate and confectionery refrigeration",
        "Dairy and fresh product coolers",
        "Fresh meat and poultry refrigeration",
        "Vertical and horizontal ice cream freezers",
        "Chest freezers and frozen food cabinets",
        "Sub-zero and specialized refrigeration",
        "Glass door merchandisers and open-front multideck chillers",
        "Remote condensing refrigeration systems",
      ],
    },
    testing: {
      eyebrow: "Advanced testing and validation",
      heading: "Tested before it reaches the market",
      body: "Our dedicated R&D laboratories in Sharjah (UAE), Sri Lanka and Egypt are equipped to support comprehensive product development and validation.",
      labs: ["Sharjah, UAE", "Sri Lanka", "Egypt"],
      listHeading: "Our testing capabilities include:",
      items: [
        "Climatic chamber and environmental testing",
        "Energy consumption and efficiency testing",
        "Cooling performance and temperature mapping",
        "Product reliability and endurance testing",
        "Mechanical testing and durability evaluation",
        "Electrical safety testing",
      ],
    },
    recognition: {
      eyebrow: "International standards and customer recognition",
      heading: "Recognized by standards bodies and global customers",
      intro: "Our engineering and testing capabilities are supported by recognized standards, accreditation and customer-specific approvals, including:",
      items: [
        { title: "ISO/IEC 17025", body: "Laboratory accreditation" },
        { title: "ISO 22044 and BEE India", body: "Testing capabilities, within applicable scopes" },
        { title: "Global beverage brands", body: "In-house testing approvals from leading international customers" },
      ],
      outro: "These credentials reflect our commitment to engineering quality, testing competence and compliance with demanding international customer requirements.",
    },
    climates: {
      eyebrow: "Engineered for global climates",
      heading: "Reliable cooling, from desert heat to deep cold",
      paragraphs: [
        "From the extreme heat of the Middle East, with ambient temperatures reaching 50°C, to the challenging cold-climate conditions of Russia and other international markets, our engineering teams develop refrigeration products suited to diverse climatic conditions.",
        "Our focus is on maintaining reliable cooling performance, product preservation and operational efficiency across different environmental conditions.",
      ],
      cardLabel: "Designed for every market",
      cold: { value: "Cold", label: "Russia and cold-climate markets" },
      hot: { value: "50°C", label: "Middle East ambient heat" },
    },
    future: {
      eyebrow: "Driving future innovation",
      heading: "What we are building next",
      intro: "We continuously advance our R&D capabilities to develop next-generation refrigeration products, focusing on:",
      items: [
        "Improved energy efficiency and reduced operating costs",
        "Sustainable refrigeration technologies",
        "Smart and connected refrigeration systems",
        "Advanced cooling technologies and new product categories",
        "Continuous performance and reliability improvement",
      ],
    },
    closing: {
      eyebrow: "Committed to excellence",
      heading: "Pushing the boundaries of commercial refrigeration",
      body: "Through independent innovation, engineering expertise and advanced testing infrastructure, Everest Industrial continues to push the boundaries of commercial refrigeration.",
      primary: "Our Sustainability",
      secondary: "Our Certifications",
    },
  },

  excellence: {
    meta: {
      title: "Business Excellence | Everest Industrial",
      description:
        "Certified management systems (ISO 9001, ISO 14001, ISO 45001, ISO/IEC 17025), product certifications and country-specific regulatory compliance at Everest Industrial.",
    },
    sectionLabel: "Business Excellence & Sustainability",
    hero: {
      headline: "Business Excellence",
      subline:
        "At Everest, we are committed to delivering reliable products, maintaining high standards of quality, ensuring regulatory compliance and promoting responsible business practices. Through continuous improvement, certified management systems and sustainable initiatives, we strive to create long-term value for our customers, employees, business partners and the communities in which we operate.",
    },
    commitment: {
      eyebrow: "Certifications & compliance",
      heading: "Our commitment to quality, safety, environment & compliance",
      paragraphs: [
        "Quality, safety, environment and compliance are integral to our manufacturing operations and business practices. We follow internationally recognised management system standards and applicable product certification and regulatory requirements across our operations.",
        "Our certifications and approvals demonstrate our commitment to maintaining consistent standards, product safety, environmental responsibility and operational excellence.",
      ],
    },
    systems: {
      eyebrow: "Our certifications & approvals",
      heading: "Management system certifications",
      intro: "Our management systems are aligned with internationally recognised standards covering:",
      items: [
        { id: "iso-9001", standard: "ISO 9001:2015", title: "Quality Management System" },
        { id: "iso-14001", standard: "ISO 14001:2015", title: "Environmental Management System" },
        { id: "iso-45001", standard: "ISO 45001:2018", title: "Occupational Health & Safety Management System" },
        { id: "iso-17025", standard: "ISO/IEC 17025:2017", title: "Testing Laboratory Accreditation" },
      ],
    },
    product: {
      heading: "Product certifications",
      body: "Our products undergo applicable testing, evaluation and certification to meet relevant international product safety, performance and regulatory requirements.",
      badge: "IECEE CB Certification – Electrical Safety",
    },
    regulatory: {
      heading: "Country-specific regulatory compliance",
      body: "We work to ensure that our products meet applicable national and international regulatory requirements in the markets where we operate.",
    },
    closing: {
      eyebrow: "Business Excellence & Sustainability",
      heading: "Excellence today, responsibility for tomorrow",
      body: "Discover how Everest is building a more sustainable future across our operations and value chain.",
      primary: "Our Sustainability",
      secondary: "Research & Development",
    },
  },

  sustainability: {
    meta: {
      title: "Sustainability | Everest Industrial",
      description:
        "Everest's ESG approach: climate action, energy and resource efficiency, responsible manufacturing, sustainable products, people and safety, and a responsible supply chain.",
    },
    hero: {
      headline: "Building a sustainable future",
      subline:
        "At Everest, we recognise that sustainability is an important part of responsible business growth. We are progressively integrating environmental, social and governance (ESG) considerations into our business operations, decision-making and long-term strategies.",
    },
    approach: {
      eyebrow: "Our approach",
      heading: "Responsible by design",
      body: "Our approach focuses on improving environmental performance, managing our carbon footprint, promoting resource efficiency and fostering responsible business practices across our operations and value chain.",
    },
    areas: {
      eyebrow: "Our sustainability focus areas",
      heading: "Six areas, one commitment",
      items: [
        { id: "climate", title: "Climate Action & Carbon Management", body: "We are working towards understanding, measuring and managing greenhouse gas (GHG) emissions across our operations and value chain. Our initiatives include carbon footprint assessments, emissions monitoring and developing emission reduction pathways aligned with global climate objectives." },
        { id: "energy", title: "Energy & Resource Efficiency", body: "We continuously focus on improving energy and resource efficiency across our manufacturing operations, with attention to electricity, water and other resource consumption." },
        { id: "manufacturing", title: "Responsible Manufacturing & Environment", body: "We aim to minimise environmental impacts through responsible manufacturing practices, waste management, pollution prevention and efficient utilisation of resources." },
        { id: "products", title: "Sustainable Products & Innovation", body: "We recognise the importance of developing energy-efficient refrigeration solutions and exploring environmentally responsible technologies, materials and refrigerants throughout the product lifecycle." },
        { id: "people", title: "People, Health & Safety", body: "We promote a safe, healthy and inclusive working environment, supporting employee well-being, awareness, development and responsible workplace practices." },
        { id: "supply-chain", title: "Responsible Business & Supply Chain", body: "We strive to promote ethical business practices, regulatory compliance and responsible engagement with suppliers, customers and other stakeholders." },
      ],
    },
    closing: {
      eyebrow: "Our way forward",
      heading: "Sustainability is an ongoing journey",
      paragraphs: [
        "We are strengthening our ESG practices, expanding our greenhouse gas emissions assessments across our business entities, developing science-based emissions reduction targets and working towards a long-term net-zero pathway.",
        "Through continuous improvement and collective responsibility, we aim to contribute to a more sustainable future for our business, customers and communities.",
      ],
      primary: "Business Excellence",
      secondary: "Research & Development",
    },
  },

  services: {
    meta: {
      title: "Our Services | Everest Industrial",
      description:
        "After-sales maintenance, mobile service vans, refurbishment, pre-sales qualification, warranty and extended warranty, spare parts, storage and distribution, and annual maintenance contracts.",
    },
    hero: {
      eyebrow: "Our Services",
      headline: "Vertically integrated. End-to-end supported.",
      subline:
        "The goal of Everest CoolCare is simple: to give beverage and retail brands complete peace of mind. We manage the full lifecycle of your cooler fleet as a single, end-to-end solution, keeping units running, reducing costs and extending their working life. With our technical teams, mobile service and spare-parts network, your business can stay focused on growth, while Everest CoolCare remains a long-term partner you can rely on.",
    },
    intro: {
      heading: "With Everest CoolCare, every cooler is backed by service excellence you can count on.",
      paragraphs: [
        "Everest CoolCare brings every after-sales service your cooler fleet needs together in one place: maintenance and repairs, mobile service, refurbishment, warranty support, spare parts, storage and distribution, technician training and annual maintenance contracts.",
        "The result is simpler fleet management, less downtime, lower running costs and coolers that last longer in the field. Backed by decades of manufacturing experience and our own technical teams, Everest CoolCare is the trusted partner that keeps your business running smoothly.",
      ],
    },
    /* The services wheel (client amend C2). */
    offer: {
      eyebrow: "What we offer",
      heading: "Care for every cooler, from installation onwards",
      centre: "CoolCare",
      channels: [
        { title: "Service Centres", body: "Faster regional response" },
        { title: "Service Vehicles", body: "Mobile workshops" },
      ],
      channelsNote: "Delivered through our regional service centres and mobile workshop vehicles",
    },
    reach: {
      eyebrow: "Our reach",
      heading: "Where we are, and where we're going",
      home: { label: "Home base", title: "Sharjah, UAE", body: "Our headquarters, served directly by Everest's own technical teams." },
      today: {
        label: "Today",
        figure: "22+",
        title: "locations across MENA",
        body: "Everest-owned after-sales teams in the UAE, Egypt and Saudi Arabia. All other territories are managed by Everest-certified third-party partners. We serve customers of every size, from single outlets to national fleets, on Everest and non-Everest units.",
      },
      next: { label: "Next", title: "Growing beyond MENA", body: "Everest CoolCare is coming to Europe through a third-party service partner." },
      cta: "Discover our Global Presence",
    },
    detail: {
      eyebrow: "Our services in detail",
      heading: "Everything your fleet needs",
    },
    /* In wheel order. `short` labels the wheel; `body` the detail rows. */
    items: [
      { id: "logistics-installation", title: "Logistics & Installation", short: "Placement, replacement, removal", body: "Shipping, placement, replacement and removal of your coolers, scheduled around your rollout and handled by our own teams." },
      { id: "warranty-support", title: "Warranty Support", short: "Claims handled end to end", body: "Warranty claims handled from first report to repair or replacement, with one point of contact for every claim." },
      { id: "preventive-maintenance", title: "Preventive Maintenance", short: "Planned care for longer life", body: "Planned maintenance programmes that keep every cooler performing at its best and extend its working life." },
      { id: "troubleshooting-repair", title: "Troubleshooting & Repair", short: "On-call support", body: "Expert on-call support and fast repairs that keep downtime to a minimum." },
      { id: "spare-parts", title: "Genuine Spare Parts", short: "Fast, reliable supply", body: "A fast, reliable supply of genuine Everest spare parts for every model and type." },
      { id: "refurbishment", title: "Refurbishment", short: "Older coolers restored", body: "Older coolers restored to full performance and presentation, protecting the value of your fleet." },
      { id: "asset-management", title: "Asset Management", short: "Tracking, reporting, audits", body: "Tracking, reporting and audits that give you full visibility of every cooler in your fleet." },
    ],
    form: {
      eyebrow: "Request service",
      heading: "How can we help?",
      body: "Tell us about your cooler and our CoolCare team will get back to you.",
    },
    contacts: {
      heading: "Contact our customer care teams",
      body: "Prefer email? Write to the team that covers your territory.",
      teams: [
        { region: "Egypt", name: "Customer Care Egypt", email: "customercare.egypt@everestindustrial.com" },
        { region: "Saudi Arabia", name: "Customer Care KSA", email: "customercare.ksa@everestindustrial.com" },
        { region: "UAE & all other territories", name: "Customer Care HQ", email: "customercare@everestindustrial.com" },
      ],
    },
  },

  resources: {
    gallery: {
      eyebrow: "Media gallery",
      heading: "Factories, installations and products",
      intro: "Photos and video from the Sharjah plant, outlets where Everest cabinets are installed, and product showcases.",
      filters: { all: "All", factory: "Factories", installation: "Installations", product: "Products" },
      play: "Play video",
      video: "Video",
      view: "View larger",
    },
    meta: {
      title: "Resources: Brochures, Manuals and Certifications | Everest Industrial",
      description:
        "Download Everest brochures, product manuals, spec sheets and certification documents, and read the technical FAQs.",
    },
    hero: {
      eyebrow: "Resources",
      headline: "Everything a technical evaluation needs.",
      subline:
        "Individual documents download directly. Only the full product catalogue asks for an email, because we send updated editions to the people who take it.",
    },
    tabs: {
      brochures: "Brochures",
      manuals: "Manuals & spec sheets",
      certifications: "Certifications",
      faqs: "FAQs",
      gallery: "Media gallery",
    },
    documentMeta: "{type} · {size}",
    catalogue: {
      heading: "Full product catalogue",
      body: "Every model, every specification, one document. Enter a work email and the current edition is sent immediately — along with future revisions.",
      cta: "Download Catalogue",
    },
    faqs: {
      heading: "Technical FAQs",
      intro: "The questions our engineers answer most often.",
      items: [
        {
          q: "What ambient temperature are Everest cabinets rated for?",
          a: "Standard units are climate class 4, validated at 30°C and 55% relative humidity. Gulf-specification units are validated at 43°C and 65% relative humidity, and are the default for GCC, Egypt and South Asian deployments.",
        },
        {
          q: "How much energy does EMMD actually save?",
          a: "Up to 20% against a comparable fixed-speed unit, measured over a standard convenience-retail duty cycle at 25°C ambient. Savings are lower in low-traffic outlets and higher where doors open frequently, because EMMD earns most of its advantage during recovery.",
        },
        {
          q: "Which refrigerants do you supply?",
          a: "R290 is in series production across the visi and counter-top ranges. R134a and R404A platforms remain available where market regulation or servicing infrastructure requires them. Refrigerant is confirmed per model on the spec sheet.",
        },
        {
          q: "What is covered by the warranty, and for how long?",
          a: "12 months on the full unit and 60 months on the compressor, from date of commissioning, registered against the serial number at dispatch. Extended cover is available on rollout contracts.",
        },
        {
          q: "Can Everest match our brand identity on the cabinet?",
          a: "Yes. Full-cabinet wraps, canopy artwork, illuminated headers and shelf branding are applied inside series production. Send artwork as vector files and our team returns a production proof before the run.",
        },
        {
          q: "What lead times should we plan for?",
          a: "Standard models ship in 4 to 6 weeks from order confirmation. Branded and customised runs take 6 to 10 weeks depending on artwork approval and volume. Rollouts are phased to your outlet schedule.",
        },
        {
          q: "Do you supply units for markets outside your direct presence?",
          a: "Yes, through our distributor network in 86 countries. Warranty and spare-part support run through the appointed distributor, who is trained and certified by Everest.",
        },
        {
          q: "Are spare parts available after a model is discontinued?",
          a: "Critical spares — compressors, controllers, fans, gaskets and glazing — are held for a minimum of seven years after a model leaves production.",
        },
      ],
    },
  },

  news: {
    meta: {
      title: "News and Updates | Everest Industrial",
      description:
        "Product launches, certifications, market expansion and sustainability progress from Everest Industrial.",
    },
    hero: {
      eyebrow: "News & updates",
      headline: "What is happening on the factory floor.",
      subline: "Product releases, certification milestones, market openings and sustainability progress.",
    },
    filterLabel: "Filter by topic",
    allTopics: "All topics",
    topics: {
      product: "Product",
      certification: "Certification",
      market: "Markets",
      sustainability: "Sustainability",
    },
    empty: "No updates in this topic yet.",
    relatedHeading: "More updates",
    backToNews: "Back to all news",
    shareHeading: "Share this update",
  },

  careers: {
    meta: {
      title: "Careers at Everest Industrial",
      description:
        "Engineering, production, quality and commercial roles at a manufacturer that has been building in Sharjah since 1981.",
    },
    hero: {
      eyebrow: "Careers",
      headline: "Build things that have to work for ten years.",
      subline:
        "Everest is a manufacturer. The work is physical, technical and measurable — and the average tenure on our production floor is over eleven years.",
    },
    why: {
      heading: "Why people stay",
      items: [
        { title: "Real engineering, not slideware", body: "Prototypes are cut, built and tested on site. You see your decision in a cabinet within weeks." },
        { title: "Training that leads somewhere", body: "Technicians are certified in-house and progress into line leadership, quality and field service." },
        { title: "Stability", body: "Forty-five years of continuous manufacturing, and a workforce that reflects it." },
        { title: "Scale", body: "Your work ships to 86 countries under the logos of some of the largest brands in the world." },
      ],
    },
    benefits: {
      heading: "Benefits",
      eyebrow: "Life at Everest",
      intro: "Everything you would expect from a long-established UAE manufacturer — and a team that has built its careers here.",
      tenureValue: "11 yrs",
      tenureLabel: "Average production-floor tenure",
      items: [
        "Medical insurance for employees and dependants",
        "Annual air ticket and leave in line with UAE labour law",
        "In-house technical certification and sponsored external training",
        "Transport and subsidised canteen on site",
        "Performance bonus tied to line and quality metrics",
        "End-of-service gratuity per UAE regulation",
      ],
    },
    vacancies: {
      heading: "Open vacancies",
      intro: "Roles currently open in Sharjah unless stated otherwise.",
      empty: "No vacancies are open right now. Send a speculative application and we will keep it on file for six months.",
      locationLabel: "Location",
      typeLabel: "Contract",
      departmentLabel: "Department",
      roleLabel: "Role you are applying for",
      apply: "Apply for this role",
      applyHeading: "Apply for {role}",
      applyNow: "Apply now",
      viewDetails: "View details",
    },
    detail: {
      overviewHeading: "About the role",
      responsibilitiesHeading: "Responsibilities",
      requirementsHeading: "Requirements",
      summaryHeading: "Role at a glance",
      backToVacancies: "Back to all vacancies",
      otherRolesHeading: "Other open roles",
      shareNote: "Not the right fit? Browse the other open roles or send a speculative application.",
    },
    speculative: {
      heading: "Don't see your role?",
      body: "Send a speculative application with your CV. We keep every application on file for six months and contact you when a matching role opens.",
      cta: "Send a speculative application",
      pageTitle: "Speculative application",
      pageSubline: "Tell us where you would fit. Our people team reviews every CV and replies to every application.",
    },
    form: {
      heading: "Apply",
      body: "Attach a CV and tell us which role you are applying for. Our people team replies to every application.",
      speculative: "Speculative application",
    },
  },

  presence: {
    meta: {
      title: "Global Presence | Everest Industrial",
      description:
        "Where Everest manufactures, where its offices are and where Everest CoolCare services coolers: the UAE, Saudi Arabia, Egypt, Sri Lanka, India and Ireland, supplying more than 86 countries.",
    },
    hero: {
      eyebrow: "Global presence",
      headline: "Built for every market, trusted in over 86 countries.",
      subline:
        "From our headquarters in Sharjah to partners in more than 86 countries, Everest stands beside every partner with local manufacturing, regional offices and dedicated after-sales service.",
      cta: "About Us",
    },
    plants: {
      heading: "Our plants, built over four decades",
      upcomingLabel: "Coming next",
      watchFilm: "Watch the journey",
      note: "Every plant is fully integrated — sheet metal, foaming, assembly and testing under one roof — with in-house teams handling delivery, installation and servicing in each market.",
      items: [
        { year: "1981", place: "Sharjah, UAE", role: "Group HQ and first plant" },
        { year: "2003", place: "Cairo, Egypt", role: "Africa and Europe gateway" },
        { year: "2004", place: "Riyadh, KSA", role: "Expansion and refurbishment" },
        { year: "2006", place: "Katunayake, Sri Lanka", role: "Subcontinent and Asia Pacific market" },
        { year: "2027", place: "India", role: "Duwaji Family Joint Venture" },
      ],
    },
    map: {
      eyebrow: "Global presence",
      heading: "Where we manufacture, where we are, and where we service",
      intro: "Choose what you are looking for, then select a location to see the details.",
      stats: [
        { value: "4", label: "Manufacturing countries" },
        { value: "6", label: "Offices" },
        { value: "22+", label: "Service locations across MENA" },
        { value: "86+", label: "Export markets" },
      ],
      filterLabel: "Show locations",
      filters: { all: "All", mu: "MU", office: "Offices", service: "Service" },
      muHint: "MU: Manufacturing Units",
      selected: "Selected country",
      types: { mu: "Manufacturing", office: "Office", headOffice: "Head office", service: "Service" },
      comingNext: "coming",
      serviceNote: "Everest teams in the UAE, Egypt and Saudi Arabia, and Everest-certified partners across 22+ service locations in MENA.",
      locationsLabel: "Locations",
      contact: "Contact Us",
    },
    cta: {
      heading: "Talk to the Everest team near you",
      body: "Sales, after-sales or a question about your market: our regional teams are ready to help.",
      primary: "Contact Us",
    },
  },

  contact: {
    meta: {
      title: "Contact Everest Industrial",
      description:
        "Head office in Sharjah, UAE. Phone +971 6 543 9555, email everestmktg@everestindustrial.com. Send a product, service or feedback inquiry.",
    },
    hero: {
      eyebrow: "Contact",
      headline: "Get in touch with our team",
      subline:
        "Have a question, a sales inquiry or a comment? We're here to help. Submit the form below or find the contact details for our regional offices. Every inquiry matters to us, and our team is committed to giving you the information and support you need.",
    },
    formHeading: "Connect with Everest",
    formBody: "Tell us what you need and we will route it to the right team.",
    inquiryTypeLabel: "What is this about?",
    inquiryTypes: {
      quote: "Request a quote",
      product: "Product question",
      service: "Service or warranty",
      careers: "Careers",
      feedback: "Feedback",
      other: "Something else",
    },
    customOption: "Custom",
    officesHeading: "Offices",
    headOfficeLabel: "Head office and factory",
    hoursLabel: "Opening hours",
    hours: "Sunday to Thursday, 08:00–17:00 GST",
    directLabel: "Direct lines",
    mapLabel: "Everest Industrial head office location",
    mapCta: "Open in Google Maps",
    socialHeading: "Follow Everest",
    formEyebrow: "Inquiry",
    infoHeading: "Contact details",
    infoBody: "Prefer to reach us directly? Our sales desk is one call or message away.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    regionalEyebrow: "Regional offices",
    regionalHeading: "Regional contacts",
    regionalIntro: "Talk to the team that covers your market, for manufacturing and sales or for service.",
    salesGroup: "Offices and manufacturing",
    serviceGroup: "Service (Everest CoolCare)",
  },

  quote: {
    meta: {
      title: "Request a Quote | Everest Industrial",
      description:
        "Send your requirement and an Everest sales engineer replies within one business day with indicative specification, lead time and pricing.",
    },
    hero: {
      eyebrow: "Request a quote",
      headline: "Inquiry",
      subline:
        "The more detail you give, the sharper the first reply. Outlet count, pack format, target temperature and delivery window are the four that matter most.",
    },
    whatHappensHeading: "What happens next",
    whatHappens: [
      { step: "1", title: "Routed to an engineer", body: "Your request goes to the sales engineer who covers your market and sector — not to a shared inbox." },
      { step: "2", title: "Reply within one business day", body: "Indicative specification, lead time and pricing, plus anything we need clarified." },
      { step: "3", title: "Specification and sample", body: "For rollouts we confirm specification against a sample unit before the production slot is booked." },
    ],
  },

  customize: {
    meta: {
      title: "Customize Your Fridge | Everest Industrial",
      description:
        "Guided specification for branded and market-specific commercial refrigeration built inside Everest series production.",
    },
    hero: {
      eyebrow: "Customize your fridge",
      headline: "Your brand, your cooler",
      subline:
        "Every Everest cooler can be tailored to your brand and your business, from the outside look to the technology inside. Choose the options you need and our team will build the right solution for you.",
      cta: "Start your inquiry",
    },
    /* One overview page instead of a step-by-step wizard (client amend P6). */
    optionsHeading: "What we can customize",
    optionsIntro: "Mix and match the options below.",
    options: [
      { id: "brand-wrap", icon: "palette", title: "Brand wrap and graphics", chip: "Brand wrap", body: "Your colours, logo and artwork on the cabinet and doors." },
      { id: "lcd-canopy", icon: "monitor", title: "LCD canopy", body: "A digital screen on top of the cooler for promotions and brand content." },
      { id: "glass-etching", icon: "etch", title: "Glass etching", body: "Your logo etched into the glass door for a premium finish." },
      { id: "wooden-panels", icon: "panels", title: "Wooden side panels", body: "A warm, natural look for hotels, cafés and premium spaces." },
      { id: "shelves", icon: "shelves", title: "Roto and gravity shelves", chip: "Roto / gravity shelves", body: "Shelving that keeps products moving to the front and always visible." },
      { id: "smart-controller", icon: "chip", title: "Smart controller", body: "Intelligent temperature control that saves energy and protects your products." },
      { id: "asset-tracking", icon: "pin", title: "Asset tracking and connectivity", chip: "Asset tracking", body: "Know where every cooler is and how it is performing, in real time." },
      { id: "camera", icon: "camera", title: "Camera solutions", body: "Smart cameras that monitor stock and what shoppers take." },
      { id: "e-lock", icon: "lock", title: "E-Lock", body: "Electronic locking to keep stock secure in unattended locations." },
      { id: "lighting", icon: "bulb", title: "Lighting and canopy", body: "Branded canopies and LED lighting that make products stand out." },
      { id: "size-doors", icon: "door", title: "Size and door options", chip: null, body: "Choose the capacity, door count and frame style that fits your space." },
    ],
    somethingElse: { title: "Something else?", body: "Tell us what you have in mind and our engineers will make it happen." },
    howHeading: "How it works",
    how: [
      { title: "Tell us what you need", body: "Choose your options and share your brand guidelines through the form below." },
      { title: "We design and confirm", body: "Our team prepares the design and specification for your approval." },
      { title: "We build and deliver", body: "Your coolers are produced in our factories and delivered to your market." },
    ],
    formHeading: "Start your customization inquiry",
    formIntro: "Fill in the details below and our team will get back to you.",
    quantityPlaceholder: "Select",
    quantities: ["1–10", "11–50", "51–200", "201–1,000", "More than 1,000"],
    otherOption: "Other",
    submit: "Send inquiry",
  },

  distributors: {
    meta: {
      title: "Become an Everest Distributor",
      description:
        "Everest appoints one distributor per territory, with technician certification, regional spare-part stock and marketing support.",
    },
    hero: {
      eyebrow: "Partnership",
      headline: "One distributor per territory. Properly supported.",
      subline:
        "We would rather have one partner who can service what they sell than three who can only ship it.",
    },
    offerHeading: "What Everest brings",
    offer: [
      { title: "Territory exclusivity", body: "One appointed distributor per market, with agreed volume commitments on both sides." },
      { title: "Technician certification", body: "Your service team is trained and certified by Everest engineers, in market or in Sharjah." },
      { title: "Regional parts stock", body: "Critical spares held regionally so a common failure is not an import delay." },
      { title: "Marketing and specification support", body: "Product data, imagery, spec sheets and joint tender support for national accounts." },
    ],
    expectHeading: "What we look for",
    expect: [
      "An existing service capability, or a credible plan to build one",
      "Coverage of the commercial refrigeration or HVAC channel in your market",
      "Warehousing appropriate to your forecast volume",
      "Willingness to hold certified spare-part stock",
    ],
    formHeading: "Apply for a distributorship",
    formBody: "Tell us about your company, the markets you cover and the portfolio you carry today.",
  },

  notFound: {
    title: "That page is not here",
    body: "The link may be out of date, or the model may have been renamed. The product range and the search below will get you there.",
    primary: "Explore Our Products",
    secondary: "Contact Everest",
  },
} as const;
