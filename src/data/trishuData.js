// Authentic business data extracted directly from https://www.trishuimpex.com/
// Rebranded from "Trishu Impex" to "Trishu Group" — all other details kept as is.

export const COMPANY = {
  name: 'Trishu Group',
  formerName: 'Trishu Impex',
  shortWatermark: 'TRISHU',
  tagline: 'Crafting Excellence Across Global Trade',
  subTagline: 'Delivering Trust, Exporting Excellence Worldwide',
  locationShort: 'Sayla, Gujarat (India)',
  addressLines: [
    'Dayima Complex, Office No. 4,',
    'Paliyad Road, Sayla - 363430,',
    'Gujarat, India.',
  ],
  addressFull: 'Dayima Complex, Office No. 4, Paliyad Road, Sayla - 363430, Gujarat, India',
  phoneDisplay: '+91 98985 22905',
  phoneHref: '+919898522905',
  whatsappNumber: '919898522905',
  whatsappHref:
    'https://api.whatsapp.com/send?phone=919898522905&text=Hello%20Trishu%20Group,%20I%20am%20interested%20in%20your%20export%20products.',
  email: 'sales@trishuimpex.com',
  logo: '/images/logo.webp',
  heroImage: '/images/hero-poster.webp',
  aboutImage: '/images/about-us.webp',
  socials: {
    facebook: 'https://www.facebook.com/61592710711493/mentions/',
    instagram: 'https://www.instagram.com/trishuimpex/',
    linkedin: 'https://www.linkedin.com/company/trishu-impex/',
  },
};

export const DIVISIONS = [
  {
    id: 'spices-agro',
    kicker: 'Pure & Export-Grade',
    title: 'Spices & Agro\nCommodities',
    shortTitle: 'Spices & Agro Commodities',
    description:
      'Whole & ground spices, oil seeds, herbs, and agricultural produce sourced directly from major farming regions in Gujarat and across India.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&fm=webp&w=960&q=70',
    fallbackImage: '/images/turmeric.webp',
    items: [
      'Turmeric Powder (High Curcumin 3.5%+)',
      'Red Chilli Powder (Guntur S17 / Kashmiri)',
      'Cumin Seeds (Jeera)',
      'Black Pepper (Whole & Ground)',
      'Garam Masala & Blended Spices',
      'Kashmiri Saffron & Specialty Herbs',
      'Oil Seeds & Sesame Seeds',
    ],
    hsCode: 'HS 0904 – 0910 / 1207',
    packaging: '10kg, 25kg, 50kg PP / Jute Bags & Private Label',
  },
  {
    id: 'ceramics-bathware',
    kicker: 'Elegance & Functional',
    title: 'Ceramics, Sanitaryware\n& Tiles',
    shortTitle: 'Ceramics, Sanitaryware & Tiles',
    description:
      'Export-grade ceramic tiles, vitrified slabs, and modern sanitaryware engineered for durability, style, and international project standards.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&fm=webp&w=960&q=70',
    fallbackImage: '/images/about-us.webp',
    items: [
      'Glazed Vitrified Tiles (GVT / PGVT)',
      'Wall & Floor Ceramic Tiles',
      'Sanitaryware & Bathware Suites',
      'Porcelain Slabs & Parking Tiles',
    ],
    hsCode: 'HS 6907 / 6910',
    packaging: 'Heavy-duty Wooden Pallets & Export Cartons',
  },
  {
    id: 'hardware-pipes',
    kicker: 'Durable & Reliable',
    title: 'Hardware, PVC &\nCPVC Pipes',
    shortTitle: 'Hardware, PVC & CPVC Pipes',
    description:
      'Architectural hardware and industrial-grade PVC & CPVC piping systems designed for long-lasting infrastructure and construction needs.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&fm=webp&w=960&q=70',
    fallbackImage: '/images/hero-poster.webp',
    items: [
      'PVC & CPVC Plumbing Pipes',
      'Industrial Fittings & Valves',
      'Architectural Door & Window Hardware',
      'Construction Utility Components',
    ],
    hsCode: 'HS 3917 / 8302',
    packaging: 'Reinforced Bundles & Container-Safe Crates',
  },
  {
    id: 'chemicals',
    kicker: 'Industrial Standards',
    title: 'Chemical\nProducts',
    shortTitle: 'Chemical Products',
    description:
      'Consistent, compliance-verified chemical products sourced from audited Indian manufacturers for commercial and industrial buyers worldwide.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&fm=webp&w=960&q=70',
    fallbackImage: '/images/about-us.webp',
    items: [
      'Industrial Grade Chemicals',
      'Processing & Manufacturing Inputs',
      'Custom Bulk Drum & IBC Supply',
    ],
    hsCode: 'HS 28 / 29 Series',
    packaging: 'UN-Certified Drums, HDPE Bags & IBC Totes',
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'turmeric',
    divisionId: 'spices-agro',
    category: 'Spices & Agro Commodities',
    title: 'Turmeric Powder',
    origin: 'Erode & Sangli, India',
    hsCode: 'HS 091030',
    specs: 'Curcumin > 3.5% | Moisture < 10% | 80-Mesh Fine',
    packaging: '25kg / 50kg PP Bags, Vacuum Pouches',
    image: '/images/turmeric.webp',
    fallbackImage: '/images/turmeric.webp',
    shortDesc:
      'High-curcumin golden turmeric powder cool-milled from Erode and Sangli rhizomes for global food and spice buyers.',
    longDesc:
      'Indian Turmeric Powder (Curcuma Longa) exported by Trishu Group is celebrated globally for its rich active curcuminoid levels (3.5%+), vibrant golden tint, and warm earthy aroma. Raw turmeric rhizomes sourced directly from audited Erode and Sangli farms undergo steam boiling, sun curing, double polishing, and cool-temperature milling to preserve essential oils.\n\nFinished powder is double-sifted through 80-mesh stainless steel screens and strictly lab-tested to maintain moisture below 10% for fungal-free maritime transit. Available in 25kg/50kg PP bags, multi-layer vacuum pouches, or custom retail private-label packaging with Certificate of Analysis (COA), APEDA, FSSAI, and Phytosanitary documentation.',
  },
  {
    id: 'chilli',
    divisionId: 'spices-agro',
    category: 'Spices & Agro Commodities',
    title: 'Red Chilli Powder',
    origin: 'Guntur & Kashmir, India',
    hsCode: 'HS 090422',
    specs: 'ASTA 80–160 | SHU 20,000–50,000 | COA Certified',
    packaging: '10kg, 25kg, 50kg Export Grade Bags',
    image: '/images/chilli.webp',
    fallbackImage: '/images/chilli.webp',
    shortDesc:
      'Export-grade Guntur S17 high-heat and deep-red Kashmiri chilli powders tested for ASTA color and international MRL norms.',
    longDesc:
      'We supply both fiery Guntur S17/Teja red chilli powder (20,000–50,000 SHU) and deep-red Kashmiri chilli powder known for high extractable ASTA color (130+). Every batch is carefully cleaned, stem-removed, micro-milled, and tested in accredited laboratories for Aflatoxin B1/G1, Ochratoxin A, Sudan dye absence, and pesticide residue (MRL) compliance.\n\nMoisture-resistant food-grade packaging locks in natural pigment and pungency during long ocean voyages. Custom heat blends, mesh sizes, and private labeling are available for commercial food processors and supermarket chains worldwide.',
  },
  {
    id: 'cumin',
    divisionId: 'spices-agro',
    category: 'Spices & Agro Commodities',
    title: 'Cumin Seeds (Jeera)',
    origin: 'Gujarat, India',
    hsCode: 'HS 090931',
    specs: '99% / 99.5% Sortex Clean | Low Moisture',
    packaging: '25kg / 50kg PP & Jute Bags',
    image: '/images/cumin.webp',
    fallbackImage: '/images/cumin.webp',
    shortDesc:
      'Pure Gujarat-origin Sortex-cleaned cumin seeds delivering intense aroma, uniform size, and high essential oil content.',
    longDesc:
      'Sourced directly from Gujarat’s premier cumin belts, our Jeera (Cuminum Cyminum) undergoes multi-stage machine cleaning, gravity separation, and optical Sortex grading to achieve 99% or 99.5% purity. Known for its bold, warm fragrance and high volatile oil percentage, our cumin is preferred by importers across the Middle East, Europe, Asia, and the Americas.\n\nEach export lot is thoroughly checked for admixture, moisture, and microbial limits before packing in durable 25kg/50kg PP or jute bags designed for container transport.',
  },
  {
    id: 'pepper',
    divisionId: 'spices-agro',
    category: 'Spices & Agro Commodities',
    title: 'Black Pepper',
    origin: 'Kerala & Karnataka, India',
    hsCode: 'HS 090411',
    specs: '500–550 GL | Bold Grade | Lab Tested',
    packaging: '25kg / 50kg Moisture-Proof Bags',
    image: '/images/pepper.webp',
    fallbackImage: '/images/pepper.webp',
    shortDesc:
      'Sun-dried whole and ground black pepper offering rich piperine pungency and consistent 500–550 GL density grading.',
    longDesc:
      'Our Indian Black Pepper (Piper Nigrum) is harvested at peak maturity from Kerala and Karnataka estates, sun-dried to optimal moisture levels, and density-graded (500 GL, 550 GL, and bold grades) for consistent quality. It delivers sharp citrusy-woody aroma and high natural piperine strength.\n\nAvailable as whole peppercorns, cracked pepper, or finely ground powder with steam sterilization options upon buyer request. Shipped globally in moisture-barrier export bags with full lab COA and Phytosanitary certificates.',
  },
  {
    id: 'garam-masala',
    divisionId: 'spices-agro',
    category: 'Spices & Agro Commodities',
    title: 'Garam Masala',
    origin: 'Gujarat, India',
    hsCode: 'HS 091091',
    specs: 'Custom Blends | Private Label Ready',
    packaging: 'Retail Pouches & Bulk Cartons',
    image: '/images/garam-masala.webp',
    fallbackImage: '/images/garam-masala.webp',
    shortDesc:
      'Aromatic slow-roasted Indian spice blends formulated for HORECA kitchens, food brands, and international retail.',
    longDesc:
      'Trishu Group’s Garam Masala combines carefully selected whole spices including cardamom, cinnamon, cloves, black pepper, cumin, coriander, and nutmeg—slow-roasted and cool-ground to preserve natural essential oils and layered flavor depth.\n\nWe support custom recipe formulation, bulk HORECA packs, and retail-ready private label pouches/jars compliant with FSSAI, Halal, ISO 9001:2015, and US FDA labeling requirements.',
  },
  {
    id: 'saffron',
    divisionId: 'spices-agro',
    category: 'Spices & Agro Commodities',
    title: 'Kashmiri Saffron',
    origin: 'Kashmir, India',
    hsCode: 'HS 091020',
    specs: 'Grade A1 Mongra | High Crocin',
    packaging: 'Air-tight Glass Jars & Custom Tins',
    image: '/images/saffron.webp',
    fallbackImage: '/images/saffron.webp',
    shortDesc:
      'Hand-picked Grade A1 Mongra saffron threads prized for deep crimson color, floral aroma, and verified purity.',
    longDesc:
      'Our Kashmiri Saffron consists exclusively of hand-harvested, deep crimson stigmas (Mongra A1 grade) delivering superior crocin coloring power, picrocrocin flavor, and safranal aroma. Every batch is strictly inspected against artificial coloring or moisture adulteration.\n\nPacked in airtight UV-protected glass jars, metal tins, or luxury gift boxes to preserve delicate volatile compounds during air and sea export.',
  },
  {
    id: 'gvt-tiles',
    divisionId: 'ceramics-bathware',
    category: 'Ceramics, Sanitaryware & Tiles',
    title: 'Glazed Vitrified Tiles (GVT / PGVT)',
    origin: 'Morbi, Gujarat, India',
    hsCode: 'HS 690721',
    specs: '600x600 / 600x1200 / 800x1600 mm | Glossy & Matt',
    packaging: 'Wooden Pallets & Export Cartons',
    image: 'https://images.unsplash.com/photo-1615971677499-5467cbab01c0?auto=format&fit=crop&fm=webp&w=720&q=70',
    fallbackImage: '/images/about-us.webp',
    shortDesc:
      'Precision-crafted porcelain vitrified tiles available in marble, stone, and contemporary finishes for global projects.',
    longDesc:
      'Manufactured in Gujarat’s ceramic hub, our Glazed Vitrified Tiles (GVT/PGVT) combine ultra-low water absorption (<0.5%), high bending strength, and scratch-resistant surface glazes suited for commercial lobbies, residential floors, and architectural walls.\n\nOffered in glossy, high-gloss, matte, carving, and rustic finishes with reinforced wooden pallet wrapping and container-load bracing to prevent breakage during international transit.',
  },
  {
    id: 'sanitaryware',
    divisionId: 'ceramics-bathware',
    category: 'Ceramics, Sanitaryware & Tiles',
    title: 'Sanitaryware & Bathware Suites',
    origin: 'Gujarat, India',
    hsCode: 'HS 691010',
    specs: 'One-Piece WCs, Wash Basins & Cisterns | Anti-Bacterial Glaze',
    packaging: '5-Ply Export Cartons & Palletized Loading',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&fm=webp&w=720&q=70',
    fallbackImage: '/images/about-us.webp',
    shortDesc:
      'Modern ceramic sanitaryware including one-piece closets, designer basins, and water-saving bathware suites.',
    longDesc:
      'Our sanitaryware portfolio spans wall-hung and one-piece water closets, table-top and pedestal wash basins, urinals, and flushing systems crafted from high-density vitreous china with smooth, stain-resistant glazing.\n\nEvery piece undergoes leak, load, and surface finish inspection before packing in heavy-duty export cartons suitable for mixed or full-container shipments worldwide.',
  },
  {
    id: 'pvc-cpvc-pipes',
    divisionId: 'hardware-pipes',
    category: 'Hardware, PVC & CPVC Pipes',
    title: 'PVC & CPVC Plumbing Pipes',
    origin: 'Gujarat, India',
    hsCode: 'HS 391723',
    specs: 'SDR 11 / 13.5 & Sch 40/80 | Pressure Tested',
    packaging: 'Reinforced Bundles & Container-Safe Crates',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&fm=webp&w=720&q=70',
    fallbackImage: '/images/hero-poster.webp',
    shortDesc:
      'Corrosion-resistant PVC and hot-water-rated CPVC piping systems engineered for long-lasting infrastructure projects.',
    longDesc:
      'Trishu Group exports high-strength PVC, UPVC, and CPVC pipes along with precision-molded fittings and valves built for potable water distribution, residential plumbing, irrigation, and industrial fluid transport.\n\nAll pipes feature smooth inner walls for optimal flow efficiency, UV stabilization, and hydrostatic pressure testing, bundled securely for ocean freight and customs-ready documentation.',
  },
  {
    id: 'arch-hardware',
    divisionId: 'hardware-pipes',
    category: 'Hardware, PVC & CPVC Pipes',
    title: 'Architectural Hardware',
    origin: 'Gujarat, India',
    hsCode: 'HS 830241',
    specs: 'SS 304 / Brass Finishes | Corrosion Resistant',
    packaging: 'Individual Inner Boxes & Master Cartons',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&fm=webp&w=720&q=70',
    fallbackImage: '/images/hero-poster.webp',
    shortDesc:
      'Durable stainless steel and brass door handles, hinges, locks, and utility fittings for residential and commercial builds.',
    longDesc:
      'Engineered for strength and refined aesthetics, our architectural hardware collection includes mortise handles, tower bolts, ball-bearing hinges, door closers, cabinet pulls, and window fittings in satin, matte black, and brushed brass finishes.\n\nEvery batch is salt-spray tested for coastal durability and supplied with OEM branding options in protective master cartons.',
  },
  {
    id: 'industrial-chemicals',
    divisionId: 'chemicals',
    category: 'Chemical Products',
    title: 'Industrial Grade Chemicals',
    origin: 'Gujarat, India',
    hsCode: 'HS 28 / 29 Series',
    specs: 'COA & MSDS Verified | Custom Assay Grades',
    packaging: 'UN-Certified Drums, HDPE Bags & IBC Totes',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&fm=webp&w=720&q=70',
    fallbackImage: '/images/about-us.webp',
    shortDesc:
      'Compliance-verified industrial and processing chemicals sourced from audited Indian plants for global B2B buyers.',
    longDesc:
      'Sourced from Gujarat’s premier chemical manufacturing corridor, our industrial chemical exports serve textile, water treatment, construction, ceramic, and general processing industries across international markets.\n\nEvery shipment includes full MSDS/SDS documentation, batch-specific Certificate of Analysis (COA), and UN-approved hazardous/non-hazardous drum, HDPE bag, or IBC tote packaging tailored to destination port regulations.',
  },
];

export const WHY_CHOOSE_US = [
  {
    num: '01',
    title: 'Diverse Portfolio',
    description:
      'Multi-category merchant exports spanning spices, agro commodities, ceramics, sanitaryware, tiles, chemicals, hardware & PVC/CPVC pipes.',
    iconKey: 'layers',
  },
  {
    num: '02',
    title: 'End-to-End Sourcing',
    description:
      'Direct partnerships with audited Indian manufacturers and farming networks ensure competitive pricing and reliable supply continuity.',
    iconKey: 'sprout',
  },
  {
    num: '03',
    title: 'Quality First',
    description:
      'Multi-stage laboratory testing, cleaning, and grading backed by APEDA, FSSAI, ISO 9001:2015, US FDA, Spices Board & Halal compliance.',
    iconKey: 'shield',
  },
  {
    num: '04',
    title: 'Consolidated Shipments',
    description:
      'Flexible FCL & LCL multi-product container consolidation with transparent documentation tailored to your destination port.',
    iconKey: 'package',
  },
  {
    num: '05',
    title: 'Custom & Private Label',
    description:
      'Hygienic moisture-resistant bulk bags (10kg, 25kg, 50kg PP/Jute) as well as retail-ready private label packaging per buyer specs.',
    iconKey: 'award',
  },
  {
    num: '06',
    title: 'Global Reach',
    description:
      'Proven export network serving 30+ countries worldwide with typical ocean container dispatch within 7–12 business days.',
    iconKey: 'globe',
  },
];

export const EXPORT_WORKFLOW = [
  {
    num: '01',
    title: 'Sourcing & Selection',
    description:
      'Procuring pure, high-grade agricultural commodities and industrial products directly from audited Indian networks.',
  },
  {
    num: '02',
    title: 'Quality Assurance',
    description:
      'Multi-stage laboratory testing, cleaning, and grading ensuring 100% international compliance and COA readiness.',
  },
  {
    num: '03',
    title: 'Export Packaging',
    description:
      'Hygienic, moisture-resistant, food-grade and heavy-duty pallet packaging preserving quality during sea voyages.',
  },
  {
    num: '04',
    title: 'Global Delivery',
    description:
      'Seamless customs documentation, port dispatch, and real-time ocean freight logistics to destination ports.',
  },
];

export const GALLERY_SLIDES = [
  {
    title: 'Global Ocean Freight & Container Loading',
    subtitle: 'FCL & LCL dispatches to 30+ countries',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&fm=webp&w=760&q=70',
    fallbackImage: '/images/hero-poster.webp',
  },
  {
    title: 'Premium Spice Grading & Processing',
    subtitle: 'Gujarat, Erode & Sangli direct farm networks',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&fm=webp&w=960&q=70',
    fallbackImage: '/images/turmeric.webp',
  },
  {
    title: 'Export-Ready Warehousing & Packaging',
    subtitle: 'Humidity-controlled storage & palletizing',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&fm=webp&w=760&q=70',
    fallbackImage: '/images/about-us.webp',
  },
  {
    title: 'High-Curcumin Turmeric Milling',
    subtitle: '80-mesh sifted & lab tested',
    image: '/images/turmeric.webp',
    fallbackImage: '/images/turmeric.webp',
  },
  {
    title: 'Guntur & Kashmiri Chilli Exports',
    subtitle: 'ASTA color & SHU verified batches',
    image: '/images/chilli.webp',
    fallbackImage: '/images/chilli.webp',
  },
  {
    title: 'Clean Sortex Cumin Seeds',
    subtitle: 'Pure Gujarat origin agricultural produce',
    image: '/images/cumin.webp',
    fallbackImage: '/images/cumin.webp',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    name: 'APEDA Certified Exporter',
    code: 'APEDA / GOVT',
    tag: 'Agricultural & Processed Food Products Export Development Authority',
    logo: '/images/apeda.webp',
  },
  {
    id: 'cert-2',
    name: 'Spices Board India',
    code: 'SPICES BOARD',
    tag: 'Ministry of Commerce and Industry, Government of India',
    logo: '/images/spices-board.webp',
  },
  {
    id: 'cert-3',
    name: 'US FDA Registered Facility',
    code: 'US FDA',
    tag: 'United States Food and Drug Administration Compliance',
    logo: '/images/fda.webp',
  },
  {
    id: 'cert-4',
    name: 'ISO 9001:2015 & HACCP',
    code: 'ISO 9001:2015',
    tag: 'Certified Quality Management & Food Safety Standards',
    logo: '/images/iso.webp',
  },
  {
    id: 'cert-5',
    name: 'FSSAI License Approved',
    code: 'FSSAI',
    tag: 'Food Safety and Standards Authority of India',
    logo: '/images/fssai.webp',
  },
  {
    id: 'cert-6',
    name: 'Halal Certified Export',
    code: 'HALAL',
    tag: 'Global Dietary Compliance for Gulf & Middle East Markets',
    logo: '/images/halal.webp',
  },
];

export const STATS = [
  { value: 1000, suffix: '+ MT', label: 'Global Cargo Export Volume' },
  { value: 30, suffix: '+', label: 'Countries Served' },
  { value: 100, suffix: '%', label: 'On-Time Container Delivery' },
];

export const TESTIMONIALS = [
  {
    name: 'Rajesh Patel',
    role: 'Import Director',
    location: 'Kuala Lumpur, Malaysia',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&fm=webp&w=320&q=70',
    stars: 5,
    quote1:
      'Trishu Group has been our trusted agro supplier. Their recent container dispatch to Malaysia arrived in perfect condition with 100% purity and fast customs clearance.',
    quote2:
      'Reliable, transparent, and consistent in every shipment—our go-to export partner in India.',
  },
  {
    name: 'Sofia Martinez',
    role: 'Procurement Head',
    location: 'Valencia, Spain',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&fm=webp&w=320&q=70',
    stars: 5,
    quote1:
      'Their strict quality control and direct export management give us complete confidence in every ocean container of spices & oil seeds we receive.',
    quote2:
      'Documentation, lab reports, and packaging standards always meet European import expectations.',
  },
  {
    name: 'Ahmed Al-Mansoor',
    role: 'CEO & Founder',
    location: 'Riyadh, Saudi Arabia',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&fm=webp&w=320&q=70',
    stars: 5,
    quote1:
      'From whole ground spices to sesame seeds, every single dispatch from Trishu Group meets top international standards. Their professionalism and export speed are unmatched.',
    quote2:
      'Halal compliance and timely sea freight make working with them effortless.',
  },
];

export const FAQS = [
  {
    q: 'Are your agro products certified and quality tested?',
    a: 'Yes, all our products undergo multi-stage laboratory testing and come with necessary export certifications (FSSAI, APEDA, ISO, Phytosanitary, Spices Board, US FDA & Halal as required) to guarantee compliance with international food safety standards.',
  },
  {
    q: 'What is the typical delivery timeframe for international shipments?',
    a: 'Delivery timelines depend on the destination port and shipment size. Standard containerized ocean shipments are typically dispatched within 7–12 business days after order confirmation and customs clearance.',
  },
  {
    q: 'Can I request product samples before placing a bulk order?',
    a: 'Absolutely! We provide product samples for bulk commercial buyers upon request so you can verify our quality, color, aroma, and grading firsthand.',
  },
  {
    q: 'How do you ensure product freshness and aroma during long transit?',
    a: 'We utilize multi-layer food-grade eco packaging, vacuum sealing, and humidity-controlled storage to protect commodities against moisture, pests, and ambient degradation during sea voyages.',
  },
  {
    q: 'Do you offer private labeling and custom packaging sizes?',
    a: 'Yes, we provide customized bulk packaging (10kg, 25kg, 50kg PP/Jute bags) as well as retail-ready private label packaging per buyer specifications.',
  },
];
