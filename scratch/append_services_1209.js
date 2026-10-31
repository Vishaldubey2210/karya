const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'lib', 'servicesData.ts');
let code = fs.readFileSync(filePath, 'utf8');

// Match ALL_MARKETPLACE_SERVICES array
const match = code.match(/export const ALL_MARKETPLACE_SERVICES: MarketplaceService\[\] = \[([\s\S]*?)\];\s*$/);
if (!match) {
  console.error('Failed to match ALL_MARKETPLACE_SERVICES array');
  process.exit(1);
}

const currentArrayText = '[' + match[1] + ']';
let existing = JSON.parse(currentArrayText);
console.log('Existing count before update:', existing.length);

if (existing.length !== 1200) {
  console.error(`Expected 1200 existing services, but found ${existing.length}`);
  process.exit(1);
}

const new9Services = [
  {
    title: 'Public Transit & Multi-Modal Mobility Planning',
    category: 'government',
    categoryLabel: 'Government & Public Sector',
    shortDescription: 'Comprehensive transit master planning, route optimization, electric bus fleet modeling, and intelligent multi-modal passenger interchange design.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹35,000',
    priceRange: '₹35,000 - ₹3,50,000',
    priceINR_Min: 35000,
    priceINR_Max: 350000,
    priceUSD: 421,
    icon: '🚍',
    coverTag: 'PUBLIC INFRASTRUCTURE',
    deliverables: [
      'Multi-modal passenger origin-destination matrix and travel demand forecasting model',
      'Electric vehicle (EV) fleet schedule and fast-charging grid capacity blueprint',
      'GIS-mapped transit route alignment with transit-oriented development (TOD) zones',
      'Comprehensive operational tariff structure and financial viability report'
    ]
  },
  {
    title: 'Urban Waste-to-Energy System Design',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Detailed engineering design and feasibility modeling for municipal biomethanation, thermal gasification, and waste-to-energy power conversion plants.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹40,000',
    priceRange: '₹40,000 - ₹4,00,000',
    priceINR_Min: 40000,
    priceINR_Max: 400000,
    priceUSD: 482,
    icon: '⚡',
    coverTag: 'SUSTAINABLE ENGINEERING',
    deliverables: [
      'Municipal solid waste calorific value and compositional mass-balance analysis',
      'Process flow diagram (PFD) and piping & instrumentation diagram (P&ID) for reactor units',
      'Flue-gas emission scrubbing and continuous emission monitoring (CEMS) layout',
      'Levelized cost of energy (LCOE) financial model and regulatory compliance dossier'
    ]
  },
  {
    title: 'Decentralized Sewage & Wastewater Treatment Planning',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Decentralized sewage treatment plant (STP) architecture and phytorid biological remediation planning for residential townships and institutional campuses.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹30,000',
    priceRange: '₹30,000 - ₹3,00,000',
    priceINR_Min: 30000,
    priceINR_Max: 300000,
    priceUSD: 361,
    icon: '💧',
    coverTag: 'ENVIRONMENTAL PLANNING',
    deliverables: [
      'Peak hydraulic flow modeling and biological oxygen demand (BOD/COD) reduction scheme',
      'Electro-mechanical equipment sizing schedule for aeration, filtration, and disinfection',
      'Treated effluent dual-piping reuse plan for landscape irrigation and cooling towers',
      'CPCB and State Pollution Control Board discharge consent documentation suite'
    ]
  },
  {
    title: 'Smart Municipal Water Distribution Management',
    category: 'government',
    categoryLabel: 'Government & Public Sector',
    shortDescription: 'SCADA-enabled water distribution network modeling, district metered area (DMA) partitioning, and automated non-revenue water (NRW) leak detection systems.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹35,000',
    priceRange: '₹35,000 - ₹3,50,000',
    priceINR_Min: 35000,
    priceINR_Max: 350000,
    priceUSD: 421,
    icon: '🚰',
    coverTag: 'SMART CITIES',
    deliverables: [
      'Hydraulic network simulation using EPANET for pressure zoning and continuous 24x7 supply',
      'IoT acoustic sensor and smart ultrasonic water meter placement topology',
      'Real-time non-revenue water (NRW) balance calculation and leak localization algorithm',
      'Municipal central supervisory dashboard prototype with anomaly alert thresholds'
    ]
  },
  {
    title: 'Urban Heat Island Mitigation & Green Corridor Design',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Satellite thermal infrared microclimate modeling, high-albedo cool roof frameworks, and interconnected urban canopy corridors to reduce ambient municipal heat.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹25,000',
    priceRange: '₹25,000 - ₹2,50,000',
    priceINR_Min: 25000,
    priceINR_Max: 250000,
    priceUSD: 301,
    icon: '🌳',
    coverTag: 'CLIMATE RESILIENCE',
    deliverables: [
      'Landsat/Sentinel thermal band surface temperature mapping and hotspot identification',
      'Computational fluid dynamics (CFD) wind-tunnel simulation for urban ventilation corridors',
      'Native drought-tolerant street tree species selection matrix and canopy density target plan',
      'Urban microclimate cooling impact projection report for city master planning'
    ]
  },
  {
    title: 'Coastal Zone Management & Sea-Level Rise Adaptation',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Integrated coastal zone management (ICZM) plans, mangrove biosphere restoration engineering, and coastal storm surge defense infrastructure modeling.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹40,000',
    priceRange: '₹40,000 - ₹4,00,000',
    priceINR_Min: 40000,
    priceINR_Max: 400000,
    priceUSD: 482,
    icon: '🌊',
    coverTag: 'COASTAL ADAPTATION',
    deliverables: [
      'Hydrodynamic wave run-up and tidal inundation bathymetric risk maps',
      'Nature-based living shoreline stabilization and mangrove reforestation blueprint',
      'Coastal setback demarcation conforming to CRZ regulations and disaster guidelines',
      'Community evacuation logistics strategy and multi-hazard early warning protocols'
    ]
  },
  {
    title: 'Participatory Watershed Development & Rainwater Harvesting',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Ridge-to-valley watershed contour bunding, check dam engineering, and village-level aquifer recharge systems for water-stressed rural landscapes.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹25,000',
    priceRange: '₹25,000 - ₹2,00,000',
    priceINR_Min: 25000,
    priceINR_Max: 200000,
    priceUSD: 301,
    icon: '🏞️',
    coverTag: 'RURAL DEVELOPMENT',
    deliverables: [
      'Digital elevation model (DEM) drainage basin delineation and runoff volume estimation',
      'Structural engineering drawings for percolation tanks, check dams, and gabion bunds',
      'Groundwater level monitoring regime with community water budget balancing sheet',
      'Farmer participatory training module on soil moisture retention techniques'
    ]
  },
  {
    title: 'Disaster-Resilient Rural Housing Architecture',
    category: 'creative',
    categoryLabel: 'Creative & Design Services',
    shortDescription: 'Low-cost seismic-resistant, flood-resilient vernacular architectural designs incorporating locally sourced bamboo, compressed earth, and stabilized masonry.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹30,000',
    priceRange: '₹30,000 - ₹3,00,000',
    priceINR_Min: 30000,
    priceINR_Max: 300000,
    priceUSD: 361,
    icon: '🏡',
    coverTag: 'SUSTAINABLE ARCHITECTURE',
    deliverables: [
      'Architectural floor plans and 3D elevations engineered for high-wind and flood resilience',
      'Structural reinforcement details for plinth bands, lintel ties, and bamboo trusses',
      'Bill of quantities (BOQ) optimized for affordable local building material procurement',
      'Self-construction pictorial manual for local masons and community self-help groups'
    ]
  },
  {
    title: 'Circular Sanitation & Resource Recovery Solutions',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Closed-loop faecal sludge management (FSM), co-composting system engineering, and circular biosolid fertilizer formulation for tier-2/3 municipalities.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹35,000',
    priceRange: '₹35,000 - ₹3,50,000',
    priceINR_Min: 35000,
    priceINR_Max: 350000,
    priceUSD: 421,
    icon: '♻️',
    coverTag: 'CIRCULAR ECONOMY',
    deliverables: [
      'Faecal sludge desludging frequency model and treatment facility capacity design',
      'Co-composting ratio guidelines and pathogen inactivation thermal validation protocol',
      'Heavy metal testing framework and organic bio-fertilizer commercialization model',
      'Standard operating procedures (SOPs) for municipal sanitation worker health and safety'
    ]
  }
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const existingSlugs = new Set(existing.map(s => s.slug));
const existingIds = new Set(existing.map(s => s.id));

const formattedNew = new9Services.map((s, idx) => {
  let baseSlug = slugify(s.title);
  let slug = baseSlug;
  let id = `ks-${slug}`;
  let count = 2;
  while (existingSlugs.has(slug) || existingIds.has(id)) {
    slug = `${baseSlug}-${count}`;
    id = `ks-${slug}`;
    count++;
  }
  existingSlugs.add(slug);
  existingIds.add(id);

  return {
    id,
    title: s.title,
    slug,
    category: s.category,
    categoryLabel: s.categoryLabel,
    shortDescription: s.shortDescription,
    audiences: s.audiences,
    deliveryDays: s.deliveryDays,
    deliveryDaysNum: s.deliveryDaysNum,
    priceStarting: s.priceStarting,
    priceRange: s.priceRange,
    priceINR_Min: s.priceINR_Min,
    priceINR_Max: s.priceINR_Max,
    priceUSD: s.priceUSD,
    isFeatured: idx === 0,
    rating: 4.8 + (idx % 2 === 0 ? 0.1 : 0),
    totalOrders: 95 + (idx * 11) % 60,
    icon: s.icon,
    gradient: 'from-[#0B2545] via-[#0E9E83] to-[#0B2545]',
    coverTag: s.coverTag,
    deliverables: s.deliverables,
    featuredImage: null
  };
});

console.log('Formatted new services:', formattedNew.length);
const combined = [...existing, ...formattedNew];
console.log('Total services after appending:', combined.length);

const newArrayText = JSON.stringify(combined, null, 2);
const updatedCode = code.slice(0, match.index) +
  'export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = ' +
  newArrayText +
  ';\n';

fs.writeFileSync(filePath, updatedCode, 'utf8');
console.log('Successfully written 1209 services to', filePath);
