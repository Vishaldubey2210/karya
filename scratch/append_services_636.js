const fs = require('fs');
const path = require('path');

const currentFile = fs.readFileSync(path.join(__dirname, '../lib/servicesData.ts'), 'utf8');

const startIndex = currentFile.indexOf('export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = [');
if (startIndex === -1) {
  console.error("Could not find start in servicesData.ts");
  process.exit(1);
}
const arrayStr = currentFile.slice(startIndex + 'export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = '.length).trim().replace(/;$/, '');
let existingServices = JSON.parse(arrayStr);
console.log("Existing services count:", existingServices.length);

const batch7Items = [
  // Page 22 (462 - 479) - Fills the gap!
  // Section H: Sustainability & ESG (462 - 470)
  { num: 462, title: "Social Impact Assessment", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🤝', days: 6 },
  { num: 463, title: "Environmental Impact Assessment", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🌱', days: 7 },
  { num: 464, title: "Climate Risk Assessment", min: 20000, max: 100000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🌍', days: 6 },
  { num: 465, title: "Carbon Footprint Assessment", min: 25000, max: 100000, cat: 'business', label: 'Business & Corporate Strategy', icon: '👣', days: 6 },
  { num: 466, title: "Net Zero Strategy Development", min: 50000, max: 300000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🎯', days: 10 },
  { num: 467, title: "Circular Economy Projects", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🔄', days: 7 },
  { num: 468, title: "Green Business Certification", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏅', days: 5 },
  { num: 469, title: "B-Corp Certification Support", min: 25000, max: 100000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🅱️', days: 7 },
  { num: 470, title: "Impact Investment Reports", min: 20000, max: 100000, cat: 'business', label: 'Business & Corporate Strategy', icon: '💼', days: 6 },

  // Section I: Financial Services (471 - 479)
  { num: 471, title: "Financial Statement Preparation", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📊', days: 3 },
  { num: 472, title: "Balance Sheet Preparation", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '⚖️', days: 2 },
  { num: 473, title: "Profit & Loss Statement", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📈', days: 2 },
  { num: 474, title: "Cash Flow Statement", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '💵', days: 2 },
  { num: 475, title: "Fund Flow Statement", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '💸', days: 2 },
  { num: 476, title: "Financial Ratio Analysis", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📉', days: 2 },
  { num: 477, title: "Budget Preparation", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📑', days: 3 },
  { num: 478, title: "Financial Forecasting", min: 8000, max: 40000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📈', days: 4 },
  { num: 479, title: "Financial Modeling", min: 15000, max: 75000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🧮', days: 6 },

  // Page 26 (549 - 568) - Branding, Design & Video
  { num: 549, title: "Brand Positioning Report", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎯', days: 5 },
  { num: 550, title: "Brand Identity Design", min: 5000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎨', days: 5 },
  { num: 551, title: "Visual Branding Services", min: 10000, max: 75000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '👁️', days: 6 },
  { num: 552, title: "Corporate Identity Design", min: 15000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🏢', days: 7 },
  { num: 553, title: "Marketing Collateral Design", min: 5000, max: 25000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📑', days: 4 },
  { num: 554, title: "Brochure Design Services", min: 2000, max: 15000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📖', days: 3 },
  { num: 555, title: "Catalog Design Services", min: 3000, max: 20000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📚', days: 4 },
  { num: 556, title: "Flyer Design Services", min: 500, max: 5000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📄', days: 2 },
  { num: 557, title: "Poster Design Services", min: 500, max: 5000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🖼️', days: 2 },
  { num: 558, title: "Banner Design Services", min: 500, max: 5000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🚩', days: 2 },
  { num: 559, title: "Hoarding Design Services", min: 2000, max: 10000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🏙️', days: 3 },
  { num: 560, title: "Product Packaging Design", min: 3000, max: 25000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📦', days: 4 },
  { num: 561, title: "Label Design Services", min: 1500, max: 10000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🏷️', days: 2 },
  { num: 562, title: "Menu Design Services", min: 1000, max: 8000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🍽️', days: 2 },
  { num: 563, title: "Invitation Card Design", min: 500, max: 5000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '💌', days: 2 },
  { num: 564, title: "Business Card Design", min: 500, max: 3000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '💳', days: 1 },
  { num: 565, title: "Letterhead Design", min: 500, max: 3000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📝', days: 1 },
  { num: 566, title: "Corporate Video Production", min: 15000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎬', days: 7 },
  { num: 567, title: "Product Video Production", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📹', days: 5 },
  { num: 568, title: "Explainer Video Production", min: 10000, max: 75000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎥', days: 6 },

  // Page 27 (569 - 588)
  { num: 569, title: "Animated Video Production", min: 15000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎞️', days: 7 },
  { num: 570, title: "Motion Graphics Services", min: 5000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '✨', days: 5 },
  { num: 571, title: "Photography Services", min: 5000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📸', days: 1, suffix: '/day' },
  { num: 572, title: "Product Photography", min: 3000, max: 25000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📷', days: 3 },
  { num: 573, title: "Event Photography", min: 8000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎉', days: 1, suffix: '/day' },
  { num: 574, title: "Video Editing Services", min: 2000, max: 25000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '✂️', days: 3 },
  { num: 575, title: "Audio Editing Services", min: 1000, max: 10000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎧', days: 2 },
  { num: 576, title: "Podcast Production Services", min: 5000, max: 30000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎙️', days: 4 },
  { num: 577, title: "Webinar Production Services", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🖥️', days: 5 },
  { num: 578, title: "Digital PR Services", min: 10000, max: 75000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📰', days: 30, suffix: '/month' },
  { num: 579, title: "Online Reputation Management", min: 15000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🛡️', days: 30, suffix: '/month' },
  { num: 580, title: "Crisis Communication Planning", min: 20000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🚨', days: 6 },

  // SECTION K: LEGAL, HR & PROFESSIONAL SERVICES (581 - 588)
  { num: 581, title: "Company Registration Service", min: 5000, max: 15000, cat: 'legal', label: 'Legal & Compliance', icon: '🏢', days: 7 },
  { num: 582, title: "LLP Registration Service", min: 4000, max: 12000, cat: 'legal', label: 'Legal & Compliance', icon: '🤝', days: 6 },
  { num: 583, title: "Partnership Registration", min: 3000, max: 10000, cat: 'legal', label: 'Legal & Compliance', icon: '👥', days: 5 },
  { num: 584, title: "Sole Proprietorship Registration", min: 2000, max: 5000, cat: 'legal', label: 'Legal & Compliance', icon: '👤', days: 3 },
  { num: 585, title: "OPC Registration Service", min: 5000, max: 15000, cat: 'legal', label: 'Legal & Compliance', icon: '🏛️', days: 6 },
  { num: 586, title: "Section 8 Company Registration", min: 10000, max: 25000, cat: 'legal', label: 'Legal & Compliance', icon: '🤝', days: 10 },
  { num: 587, title: "NGO Registration Service", min: 8000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '🌱', days: 8 },
  { num: 588, title: "Trust Registration Service", min: 5000, max: 15000, cat: 'legal', label: 'Legal & Compliance', icon: '📜', days: 7 },

  // Page 28 (589 - 611)
  { num: 589, title: "Society Registration Service", min: 5000, max: 15000, cat: 'legal', label: 'Legal & Compliance', icon: '🏛️', days: 7 },
  { num: 590, title: "Trademark Registration", min: 5000, max: 15000, cat: 'legal', label: 'Legal & Compliance', icon: '™️', days: 5 },
  { num: 591, title: "Patent Filing Service", min: 15000, max: 100000, cat: 'legal', label: 'Legal & Compliance', icon: '💡', days: 15 },
  { num: 592, title: "Copyright Registration", min: 3000, max: 10000, cat: 'legal', label: 'Legal & Compliance', icon: '©️', days: 5 },
  { num: 593, title: "Design Registration", min: 4000, max: 12000, cat: 'legal', label: 'Legal & Compliance', icon: '📐', days: 7 },
  { num: 594, title: "Geographical Indication Registration", min: 15000, max: 50000, cat: 'legal', label: 'Legal & Compliance', icon: '📍', days: 15 },
  { num: 595, title: "Contract Drafting Service", min: 3000, max: 15000, cat: 'legal', label: 'Legal & Compliance', icon: '📄', days: 3 },
  { num: 596, title: "Service Agreement Drafting", min: 3000, max: 12000, cat: 'legal', label: 'Legal & Compliance', icon: '📝', days: 3 },
  { num: 597, title: "Employment Contract Drafting", min: 2000, max: 10000, cat: 'legal', label: 'Legal & Compliance', icon: '👔', days: 2 },
  { num: 598, title: "NDA Drafting Service", min: 2000, max: 8000, cat: 'legal', label: 'Legal & Compliance', icon: '🔒', days: 2 },
  { num: 599, title: "Partnership Deed Drafting", min: 3000, max: 10000, cat: 'legal', label: 'Legal & Compliance', icon: '📜', days: 3 },
  { num: 600, title: "Franchise Agreement Drafting", min: 5000, max: 25000, cat: 'legal', label: 'Legal & Compliance', icon: '🏬', days: 4 },
  { num: 601, title: "Licensing Agreement Drafting", min: 5000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '🔑', days: 4 },
  { num: 602, title: "Distribution Agreement Drafting", min: 5000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '🚚', days: 4 },
  { num: 603, title: "Supply Chain Contract Drafting", min: 5000, max: 25000, cat: 'legal', label: 'Legal & Compliance', icon: '📦', days: 4 },
  { num: 604, title: "Procurement Contract Drafting", min: 5000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '🛒', days: 4 },
  { num: 605, title: "Construction Contract Drafting", min: 8000, max: 30000, cat: 'legal', label: 'Legal & Compliance', icon: '🏗️', days: 5 },
  { num: 606, title: "Real Estate Contract Drafting", min: 5000, max: 25000, cat: 'legal', label: 'Legal & Compliance', icon: '🏢', days: 4 },
  { num: 607, title: "Lease Agreement Drafting", min: 2000, max: 10000, cat: 'legal', label: 'Legal & Compliance', icon: '📑', days: 2 },
  { num: 608, title: "Rental Agreement Drafting", min: 1500, max: 6000, cat: 'legal', label: 'Legal & Compliance', icon: '🏠', days: 2 },
  { num: 609, title: "Sale Deed Drafting", min: 5000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '🤝', days: 3 },
  { num: 610, title: "Gift Deed Drafting", min: 3000, max: 12000, cat: 'legal', label: 'Legal & Compliance', icon: '🎁', days: 2 },
  { num: 611, title: "Power of Attorney Drafting", min: 2000, max: 10000, cat: 'legal', label: 'Legal & Compliance', icon: '⚖️', days: 2 },

  // Page 29 (612 - 636)
  { num: 612, title: "Affidavit Drafting Service", min: 1000, max: 5000, cat: 'legal', label: 'Legal & Compliance', icon: '📜', days: 1 },
  { num: 613, title: "Legal Notice Drafting", min: 3000, max: 10000, cat: 'legal', label: 'Legal & Compliance', icon: '⚠️', days: 2 },
  { num: 614, title: "Petition Drafting Service", min: 5000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '⚖️', days: 3 },
  { num: 615, title: "Plaint Drafting Service", min: 8000, max: 30000, cat: 'legal', label: 'Legal & Compliance', icon: '🏛️', days: 4 },
  { num: 616, title: "Written Statement Drafting", min: 5000, max: 25000, cat: 'legal', label: 'Legal & Compliance', icon: '📄', days: 3 },
  { num: 617, title: "Arbitration Agreement Drafting", min: 5000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '🤝', days: 3 },
  { num: 618, title: "Mediation Agreement Drafting", min: 3000, max: 12000, cat: 'legal', label: 'Legal & Compliance', icon: '🕊️', days: 3 },
  { num: 619, title: "Settlement Agreement Drafting", min: 5000, max: 20000, cat: 'legal', label: 'Legal & Compliance', icon: '✍️', days: 3 },

  // HR & Career Services (620 - 636)
  { num: 620, title: "Resume/CV Writing Service", min: 1000, max: 5000, cat: 'legal', label: 'HR, Career & Professional', icon: '📄', days: 2 },
  { num: 621, title: "Professional Resume Writing", min: 2000, max: 8000, cat: 'legal', label: 'HR, Career & Professional', icon: '👔', days: 2 },
  { num: 622, title: "Executive Resume Writing", min: 3000, max: 15000, cat: 'legal', label: 'HR, Career & Professional', icon: '💼', days: 3 },
  { num: 623, title: "Fresher Resume Writing", min: 1000, max: 3000, cat: 'legal', label: 'HR, Career & Professional', icon: '🎓', days: 1 },
  { num: 624, title: "ATS-Friendly Resume Writing", min: 2000, max: 6000, cat: 'legal', label: 'HR, Career & Professional', icon: '🤖', days: 2 },
  { num: 625, title: "LinkedIn Profile Optimization", min: 2000, max: 10000, cat: 'legal', label: 'HR, Career & Professional', icon: '🔗', days: 2 },
  { num: 626, title: "Cover Letter Writing Service", min: 500, max: 3000, cat: 'legal', label: 'HR, Career & Professional', icon: '✉️', days: 1 },
  { num: 627, title: "Professional Bio Writing", min: 1000, max: 5000, cat: 'legal', label: 'HR, Career & Professional', icon: '✍️', days: 2 },
  { num: 628, title: "Job Application Assistance", min: 1000, max: 5000, cat: 'legal', label: 'HR, Career & Professional', icon: '📋', days: 2 },
  { num: 629, title: "Interview Preparation Service", min: 2000, max: 10000, cat: 'legal', label: 'HR, Career & Professional', icon: '🗣️', days: 2 },
  { num: 630, title: "Mock Interview Sessions", min: 2000, max: 10000, cat: 'legal', label: 'HR, Career & Professional', icon: '🎙️', days: 2 },
  { num: 631, title: "Career Counseling Service", min: 2000, max: 10000, cat: 'legal', label: 'HR, Career & Professional', icon: '🧭', days: 2 },
  { num: 632, title: "Career Assessment Test", min: 1000, max: 5000, cat: 'legal', label: 'HR, Career & Professional', icon: '📝', days: 1 },
  { num: 633, title: "Psychometric Testing Service", min: 2000, max: 10000, cat: 'legal', label: 'HR, Career & Professional', icon: '🧠', days: 2 },
  { num: 634, title: "Recruitment Process Outsourcing", min: 25000, max: 200000, cat: 'legal', label: 'HR, Career & Professional', icon: '🏢', days: 15 },
  { num: 635, title: "Talent Acquisition Service", min: 20000, max: 150000, cat: 'legal', label: 'HR, Career & Professional', icon: '🎯', days: 10 },
  { num: 636, title: "Executive Search Service", min: 50000, max: 300000, cat: 'legal', label: 'HR, Career & Professional', icon: '🔍', days: 15 }
];

function generateDescription(item) {
  const t = item.title;
  if (item.cat === 'legal') {
    if (item.label.includes('HR')) {
      return `Targeted career consulting, ATS compliance, and executive talent acquisition support for ${t}. Designed to optimize professional trajectories and recruitment efficacy.`;
    }
    return `Certified legal advisory, statutory documentation, and procedural compliance for ${t}. Drafted by experienced corporate legal counsels in compliance with applicable law.`;
  } else if (item.cat === 'marketing') {
    return `Creative brand asset creation, multimedia production, and aesthetic collateral for ${t}. Crafted to amplify audience engagement and brand equity across platforms.`;
  }
  return `Comprehensive financial analysis, impact assessment, and statutory reporting for ${t}. Formulated to meet rigorous audit and corporate governance benchmarks.`;
}

function generateDeliverables(item) {
  const t = item.title;
  if (item.cat === 'legal') {
    if (item.label.includes('HR')) {
      return [
        `Customized ATS-optimized profile or strategy dossier for ${t}`,
        'Keyword density and recruiter search ranking report',
        'Industry benchmark comparison and interview prep guide',
        'One-on-one consultation with senior talent advisor'
      ];
    }
    return [
      `Legally verified agreement or registration dossier for ${t}`,
      'Statutory compliance checklist and clause-by-clause commentary',
      'Government filing guidance and documentation schedule',
      'Final signed-off clean PDF and editable format files'
    ];
  } else if (item.cat === 'marketing') {
    return [
      `High-resolution master asset files for ${t}`,
      'Multi-format exports (print-ready vector and web-optimized)',
      'Brand guideline alignment and typography specifications',
      'Full commercial usage rights and project source files'
    ];
  }
  return [
    `Complete verified schedule and report for ${t}`,
    'Executive summary and compliance verification notes',
    'Reconciliation tables and audit-ready data models',
    'Review session with qualified financial consultant'
  ];
}

const newServices = batch7Items.map(item => {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const suffix = item.suffix || '';
  const priceRange = `₹${item.min.toLocaleString('en-IN')} - ₹${item.max.toLocaleString('en-IN')}${suffix}`;
  const priceUSD = Math.round(item.min / 83);
  const isFeatured = item.num % 20 === 0;

  let gradient = 'from-navy via-slate-900 to-teal-950';
  if (item.cat === 'legal') gradient = 'from-navy via-slate-900 to-indigo-950';
  else if (item.cat === 'marketing') gradient = 'from-navy via-slate-900 to-rose-950';

  return {
    id,
    title: item.title,
    slug,
    category: item.cat,
    categoryLabel: item.label,
    shortDescription: generateDescription(item),
    audiences: ['all', 'students', 'professionals', 'businesses'],
    deliveryDays: `${item.days}d`,
    deliveryDaysNum: item.days,
    priceStarting: `₹${item.min.toLocaleString('en-IN')}${suffix}`,
    priceRange,
    priceINR_Min: item.min,
    priceINR_Max: item.max,
    priceUSD,
    isFeatured,
    rating: parseFloat((4.8 + ((item.num % 3) * 0.1)).toFixed(1)),
    totalOrders: 25 + ((item.num * 7) % 190),
    icon: item.icon,
    gradient,
    coverTag: item.label.toUpperCase(),
    deliverables: generateDeliverables(item),
    featuredImage: null,
    serviceNum: item.num
  };
});

// We need to insert items 462-479 into the correct place or sort all by serviceNum
// Let's add serviceNum to existing services if missing
existingServices.forEach((s, idx) => {
  if (!s.serviceNum) {
    // If id has number or use index + 1
    // Notice earlier services 1-461 had index 0-460
    // Then 480-548 were index 461-529
    if (idx < 461) s.serviceNum = idx + 1;
    else s.serviceNum = 480 + (idx - 461);
  }
});

const merged = [...existingServices, ...newServices];
merged.sort((a, b) => (a.serviceNum || 0) - (b.serviceNum || 0));

// Remove temporary serviceNum property before serialization
merged.forEach(s => delete s.serviceNum);

console.log("Total services now:", merged.length);

const output = `export interface MarketplaceService {
  id: string
  title: string
  slug: string
  category: 'ai' | 'datascience' | 'cybersecurity' | 'quantum' | 'web3' | 'software' | 'academic' | 'technical' | 'business' | 'marketing' | 'legal' | 'other'
  categoryLabel: string
  shortDescription: string
  audiences: ('all' | 'students' | 'professionals' | 'businesses' | 'government')[]
  deliveryDays: string
  deliveryDaysNum: number
  priceStarting?: string
  priceRange?: string
  priceINR_Min?: number
  priceINR_Max?: number
  priceUSD: number
  isFeatured?: boolean
  rating: number
  totalOrders: number
  icon: string
  gradient: string
  coverTag: string
  deliverables: string[]
  featuredImage?: string | null
}

export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = ${JSON.stringify(merged, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, '../lib/servicesData.ts'), output, 'utf8');
console.log("Successfully wrote all 636 services to lib/servicesData.ts!");
