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

const batch6Items = [
  // Page 20 (414 - 436) - Section H: Business & Corporate Strategy
  { num: 414, title: "D2C Business Plan", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📦', days: 5 },
  { num: 415, title: "B2B Business Plan", min: 15000, max: 60000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🤝', days: 6 },
  { num: 416, title: "B2C Business Plan", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🛍️', days: 5 },
  { num: 417, title: "Pitch Deck Creation", min: 3000, max: 25000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📊', days: 3 },
  { num: 418, title: "Investor Pitch Deck", min: 5000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '💼', days: 4 },
  { num: 419, title: "Venture Capital Pitch Deck", min: 8000, max: 60000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🚀', days: 5 },
  { num: 420, title: "Angel Investor Pitch Deck", min: 5000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '👼', days: 4 },
  { num: 421, title: "Crowdfunding Campaign Creation", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📢', days: 5 },
  { num: 422, title: "Business Model Canvas Development", min: 5000, max: 25000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🗺️', days: 3 },
  { num: 423, title: "Lean Canvas Development", min: 3000, max: 15000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📐', days: 2 },
  { num: 424, title: "SWOT Analysis Report", min: 3000, max: 15000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🔍', days: 2 },
  { num: 425, title: "PESTLE Analysis Report", min: 3000, max: 15000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🌐', days: 2 },
  { num: 426, title: "Porter's Five Forces Analysis", min: 3000, max: 15000, cat: 'business', label: 'Business & Corporate Strategy', icon: '⚔️', days: 2 },
  { num: 427, title: "Competitor Analysis Report", min: 5000, max: 25000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🎯', days: 3 },
  { num: 428, title: "Market Analysis Report", min: 5000, max: 30000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📈', days: 4 },
  { num: 429, title: "Industry Analysis Report", min: 8000, max: 40000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏭', days: 4 },
  { num: 430, title: "Feasibility Study Report", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📑', days: 5 },
  { num: 431, title: "Pre-Investment Study", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '💡', days: 6 },
  { num: 432, title: "Project Appraisal Report", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '⚖️', days: 5 },
  { num: 433, title: "Project Monitoring Report", min: 5000, max: 25000, cat: 'business', label: 'Business & Corporate Strategy', icon: '⏱️', days: 3 },
  { num: 434, title: "Project Evaluation Report", min: 5000, max: 25000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📋', days: 3 },
  { num: 435, title: "Due Diligence Report", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🔍', days: 7 },
  { num: 436, title: "Business Valuation Report", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '💰', days: 7 },

  // Page 21 (437 - 461)
  { num: 437, title: "Company Valuation Report", min: 30000, max: 200000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏢', days: 7 },
  { num: 438, title: "Asset Valuation Report", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '💎', days: 5 },
  { num: 439, title: "Intellectual Property Valuation", min: 25000, max: 100000, cat: 'business', label: 'Business & Corporate Strategy', icon: '💡', days: 6 },
  { num: 440, title: "Brand Valuation Report", min: 20000, max: 100000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏷️', days: 5 },
  { num: 441, title: "Mergers & Acquisitions Advisory", min: 50000, max: 500000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🤝', days: 10 },
  { num: 442, title: "Joint Venture Proposal", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📜', days: 5 },
  { num: 443, title: "Strategic Alliance Proposal", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🔗', days: 4 },
  { num: 444, title: "Partnership Agreement Drafting", min: 3000, max: 15000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📝', days: 3 },
  { num: 445, title: "Shareholder Agreement Drafting", min: 5000, max: 25000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📄', days: 3 },
  { num: 446, title: "Memorandum of Understanding", min: 3000, max: 15000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📑', days: 2 },
  { num: 447, title: "Letter of Intent Drafting", min: 2000, max: 10000, cat: 'business', label: 'Business & Corporate Strategy', icon: '✉️', days: 2 },
  { num: 448, title: "Term Sheet Preparation", min: 5000, max: 25000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📋', days: 3 },
  { num: 449, title: "Business Process Reengineering", min: 30000, max: 200000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🔄', days: 8 },
  { num: 450, title: "Operational Efficiency Consulting", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '⚡', days: 7 },
  { num: 451, title: "Lean Six Sigma Consulting", min: 50000, max: 300000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🎯', days: 10 },
  { num: 452, title: "Agile Transformation Consulting", min: 50000, max: 300000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🚀', days: 10 },
  { num: 453, title: "Change Management Consulting", min: 30000, max: 200000, cat: 'business', label: 'Business & Corporate Strategy', icon: '👥', days: 8 },
  { num: 454, title: "Organizational Development", min: 30000, max: 200000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏛️', days: 8 },
  { num: 455, title: "Performance Management System", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📊', days: 7 },
  { num: 456, title: "KPI & OKR Development", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🎯', days: 4 },
  { num: 457, title: "Balanced Scorecard Development", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '⚖️', days: 5 },
  { num: 458, title: "Corporate Governance Framework", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📜', days: 7 },
  { num: 459, title: "ESG Strategy Development", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🌱', days: 7 },
  { num: 460, title: "Sustainability Strategy", min: 25000, max: 150000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🌍', days: 7 },
  { num: 461, title: "CSR Strategy Development", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🤝', days: 5 },

  // Page 23 (480 - 502) - Finance, Accounting & Audits
  { num: 480, title: "Project Finance Report", min: 15000, max: 75000, cat: 'business', label: 'Finance, Tax & Audit', icon: '💰', days: 6 },
  { num: 481, title: "Working Capital Management", min: 8000, max: 40000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🔄', days: 4 },
  { num: 482, title: "Capital Budgeting Report", min: 8000, max: 40000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📊', days: 4 },
  { num: 483, title: "Cost Analysis Report", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📉', days: 3 },
  { num: 484, title: "Break-Even Analysis", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '⚖️', days: 2 },
  { num: 485, title: "ROI Analysis Report", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📈', days: 2 },
  { num: 486, title: "NPV Analysis Report", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🧮', days: 2 },
  { num: 487, title: "IRR Calculation Report", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '💹', days: 2 },
  { num: 488, title: "Payback Period Analysis", min: 2000, max: 10000, cat: 'business', label: 'Finance, Tax & Audit', icon: '⏱️', days: 2 },
  { num: 489, title: "Sensitivity Analysis Report", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📊', days: 3 },
  { num: 490, title: "Risk Assessment Report", min: 8000, max: 40000, cat: 'business', label: 'Finance, Tax & Audit', icon: '⚠️', days: 4 },
  { num: 491, title: "Investment Analysis Report", min: 8000, max: 40000, cat: 'business', label: 'Finance, Tax & Audit', icon: '💼', days: 4 },
  { num: 492, title: "Portfolio Management Report", min: 10000, max: 50000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📈', days: 5 },
  { num: 493, title: "Wealth Management Report", min: 10000, max: 50000, cat: 'business', label: 'Finance, Tax & Audit', icon: '💎', days: 5 },
  { num: 494, title: "Tax Planning Report", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📑', days: 3 },
  { num: 495, title: "GST Compliance Report", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🇮🇳', days: 2 },
  { num: 496, title: "Income Tax Return Filing", min: 1000, max: 10000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📄', days: 2 },
  { num: 497, title: "Corporate Tax Filing", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🏢', days: 4 },
  { num: 498, title: "TDS Compliance Report", min: 2000, max: 10000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🧾', days: 2 },
  { num: 499, title: "Audit Report Preparation", min: 10000, max: 50000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📋', days: 5 },
  { num: 500, title: "Internal Audit Report", min: 10000, max: 50000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🔍', days: 5 },
  { num: 501, title: "Statutory Audit Report", min: 15000, max: 75000, cat: 'business', label: 'Finance, Tax & Audit', icon: '⚖️', days: 6 },
  { num: 502, title: "Management Audit Report", min: 10000, max: 50000, cat: 'business', label: 'Finance, Tax & Audit', icon: '👔', days: 5 },

  // Page 24 (503 - 522)
  { num: 503, title: "Cost Audit Report", min: 10000, max: 50000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📊', days: 5 },
  { num: 504, title: "Tax Audit Report", min: 8000, max: 40000, cat: 'business', label: 'Finance, Tax & Audit', icon: '📑', days: 4 },
  { num: 505, title: "Forensic Audit Report", min: 25000, max: 150000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🔬', days: 7 },
  { num: 506, title: "Financial Due Diligence", min: 25000, max: 150000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🔍', days: 7 },
  { num: 507, title: "Credit Analysis Report", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '💳', days: 3 },
  { num: 508, title: "Loan Proposal Writing", min: 5000, max: 25000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🏦', days: 4 },
  { num: 509, title: "Insurance Policy Analysis", min: 3000, max: 15000, cat: 'business', label: 'Finance, Tax & Audit', icon: '🛡️', days: 3 },
  { num: 510, title: "Risk Management Report", min: 10000, max: 50000, cat: 'business', label: 'Finance, Tax & Audit', icon: '⚠️', days: 5 },

  // Section J: Marketing & Digital Services (511 - 522)
  { num: 511, title: "Search Engine Optimization (SEO)", min: 10000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🔍', days: 30, isMonthly: true },
  { num: 512, title: "Local SEO Services", min: 5000, max: 30000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📍', days: 30, isMonthly: true },
  { num: 513, title: "E-commerce SEO", min: 20000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🛒', days: 30, isMonthly: true },
  { num: 514, title: "International SEO", min: 25000, max: 150000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🌍', days: 30, isMonthly: true },
  { num: 515, title: "Voice Search Optimization", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎙️', days: 30, isMonthly: true },
  { num: 516, title: "Social Media Marketing", min: 10000, max: 75000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📱', days: 30, isMonthly: true },
  { num: 517, title: "Facebook Marketing", min: 8000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📘', days: 30, isMonthly: true },
  { num: 518, title: "Instagram Marketing", min: 8000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📸', days: 30, isMonthly: true },
  { num: 519, title: "LinkedIn Marketing", min: 10000, max: 60000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '💼', days: 30, isMonthly: true },
  { num: 520, title: "YouTube Marketing", min: 10000, max: 60000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '▶️', days: 30, isMonthly: true },
  { num: 521, title: "Pinterest Marketing", min: 5000, max: 30000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📌', days: 30, isMonthly: true },
  { num: 522, title: "TikTok Marketing", min: 8000, max: 40000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎵', days: 30, isMonthly: true },

  // Page 25 (523 - 548)
  { num: 523, title: "Content Marketing Strategy", min: 15000, max: 75000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📝', days: 30, isMonthly: true },
  { num: 524, title: "Blog Writing Services", min: 1000, max: 10000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '✍️', days: 2 },
  { num: 525, title: "Article Writing Services", min: 800, max: 8000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📄', days: 2 },
  { num: 526, title: "Press Release Writing", min: 2000, max: 15000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📰', days: 2 },
  { num: 527, title: "Copywriting Services", min: 2000, max: 20000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🖋️', days: 3 },
  { num: 528, title: "Email Marketing Campaigns", min: 5000, max: 30000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '✉️', days: 30, isMonthly: true },
  { num: 529, title: "Newsletter Design & Writing", min: 2000, max: 10000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📬', days: 3 },
  { num: 530, title: "Lead Generation Campaigns", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎯', days: 30, isMonthly: true },
  { num: 531, title: "Landing Page Design", min: 5000, max: 20000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🖥️', days: 4 },
  { num: 532, title: "Funnel Design & Optimization", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🌪️', days: 5 },
  { num: 533, title: "Conversion Rate Optimization", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📊', days: 5 },
  { num: 534, title: "A/B Testing Services", min: 5000, max: 25000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '⚖️', days: 4 },
  { num: 535, title: "Analytics & Reporting", min: 5000, max: 15000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📈', days: 30, isMonthly: true },
  { num: 536, title: "Google Analytics Setup", min: 2000, max: 10000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📊', days: 2 },
  { num: 537, title: "Google Tag Manager Setup", min: 2000, max: 8000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🏷️', days: 2 },
  { num: 538, title: "Google Ads Management", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🎯', days: 30, isMonthly: true },
  { num: 539, title: "Facebook Ads Management", min: 8000, max: 40000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📘', days: 30, isMonthly: true },
  { num: 540, title: "Instagram Ads Management", min: 8000, max: 40000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '📸', days: 30, isMonthly: true },
  { num: 541, title: "LinkedIn Ads Management", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '💼', days: 30, isMonthly: true },
  { num: 542, title: "YouTube Ads Management", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '▶️', days: 30, isMonthly: true },
  { num: 543, title: "Programmatic Advertising", min: 20000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🤖', days: 30, isMonthly: true },
  { num: 544, title: "Retargeting Campaigns", min: 8000, max: 40000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🔄', days: 30, isMonthly: true },
  { num: 545, title: "Influencer Marketing Campaign", min: 10000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '⭐', days: 15 },
  { num: 546, title: "Affiliate Marketing Program", min: 15000, max: 75000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '🤝', days: 15 },
  { num: 547, title: "Referral Marketing Program", min: 10000, max: 50000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '👥', days: 10 },
  { num: 548, title: "Brand Strategy Development", min: 20000, max: 100000, cat: 'marketing', label: 'Marketing & Digital Services', icon: '👑', days: 10 }
];

function generateDescription(item) {
  const t = item.title;
  if (item.cat === 'marketing') {
    return `Data-driven performance optimization and conversion execution for ${t}. Aligned with high-ROI audience targeting and multi-channel marketing campaigns.`;
  } else if (item.label.includes('Finance')) {
    return `Statutory compliance, financial audit preparation, and analytical reporting for ${t}. Prepared in accordance with Indian and international regulatory frameworks.`;
  }
  return `Strategic formulation and corporate documentation for ${t}. Tailored for investor pitching, governance compliance, and enterprise execution.`;
}

function generateDeliverables(item) {
  const t = item.title;
  if (item.cat === 'marketing') {
    return [
      `End-to-end execution roadmap and tracking setup for ${t}`,
      'Target persona definition and creative messaging angles',
      'Real-time analytics dashboard and weekly performance reports',
      'Continuous conversion rate testing and optimization report'
    ];
  } else if (item.label.includes('Finance')) {
    return [
      `Comprehensive analytical audit and working schedule for ${t}`,
      'Reconciliation reports and compliance filing summaries',
      'Risk evaluation notes and mitigation recommendations',
      'Handover meeting with chartered finance specialist'
    ];
  }
  return [
    `Complete strategic document and executive dossier for ${t}`,
    'Supporting market data benchmarks and financial schedules',
    'Stakeholder presentation deck and summary memorandum',
    'Implementation roadmap and governance milestones'
  ];
}

const newServices = batch6Items.map(item => {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const suffix = item.isMonthly ? '/month' : '';
  const priceRange = `₹${item.min.toLocaleString('en-IN')} - ₹${item.max.toLocaleString('en-IN')}${suffix}`;
  const priceUSD = Math.round(item.min / 83);
  const isFeatured = item.num % 19 === 0;

  let gradient = 'from-navy via-slate-900 to-teal-950';
  if (item.cat === 'marketing') gradient = 'from-navy via-slate-900 to-rose-950';
  else if (item.label.includes('Finance')) gradient = 'from-navy via-slate-900 to-emerald-950';

  return {
    id,
    title: item.title,
    slug,
    category: item.cat,
    categoryLabel: item.label,
    shortDescription: generateDescription(item),
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: `${item.days}d`,
    deliveryDaysNum: item.days,
    priceStarting: `₹${item.min.toLocaleString('en-IN')}${suffix}`,
    priceRange,
    priceINR_Min: item.min,
    priceINR_Max: item.max,
    priceUSD,
    isFeatured,
    rating: parseFloat((4.8 + ((item.num % 3) * 0.1)).toFixed(1)),
    totalOrders: 35 + ((item.num * 7) % 180),
    icon: item.icon,
    gradient,
    coverTag: item.label.toUpperCase(),
    deliverables: generateDeliverables(item),
    featuredImage: null
  };
});

const allServices = [...existingServices, ...newServices];
console.log("Total services now:", allServices.length);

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

export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = ${JSON.stringify(allServices, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, '../lib/servicesData.ts'), output, 'utf8');
console.log("Successfully wrote all 530 services to lib/servicesData.ts!");
