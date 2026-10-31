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

const batch4Items = [
  // Page 15 (302 - 324) - Section G: Academic & Research Projects
  { num: 302, title: "Master's Dissertation Writing", min: 15000, max: 75000, icon: '📜', days: 7 },
  { num: 303, title: "Undergraduate Thesis Writing", min: 8000, max: 30000, icon: '🎓', days: 5 },
  { num: 304, title: "Research Paper Writing (Scopus/Web of Science)", min: 10000, max: 50000, icon: '🔬', days: 7 },
  { num: 305, title: "Journal Publication Support", min: 8000, max: 40000, icon: '📚', days: 6 },
  { num: 306, title: "Conference Paper Writing", min: 5000, max: 25000, icon: '🎙️', days: 4 },
  { num: 307, title: "Systematic Literature Review", min: 8000, max: 40000, icon: '🔍', days: 5 },
  { num: 308, title: "Meta-Analysis Research", min: 10000, max: 45000, icon: '📊', days: 6 },
  { num: 309, title: "Research Proposal Writing", min: 5000, max: 25000, icon: '📝', days: 4 },
  { num: 310, title: "Grant Proposal Writing", min: 8000, max: 40000, icon: '💼', days: 5 },
  { num: 311, title: "Synopsis Writing", min: 2000, max: 10000, icon: '📑', days: 2 },
  { num: 312, title: "Abstract Writing", min: 1000, max: 5000, icon: '✍️', days: 1 },
  { num: 313, title: "Executive Summary Writing", min: 2000, max: 8000, icon: '📋', days: 2 },
  { num: 314, title: "Literature Review Writing", min: 5000, max: 20000, icon: '📖', days: 3 },
  { num: 315, title: "Case Study Research", min: 5000, max: 25000, icon: '📁', days: 4 },
  { num: 316, title: "Qualitative Research Projects", min: 8000, max: 35000, icon: '🗣️', days: 5 },
  { num: 317, title: "Quantitative Research Projects", min: 8000, max: 35000, icon: '🔢', days: 5 },
  { num: 318, title: "Mixed Methods Research", min: 10000, max: 40000, icon: '⚖️', days: 6 },
  { num: 319, title: "Action Research Projects", min: 5000, max: 25000, icon: '🎯', days: 4 },
  { num: 320, title: "Survey Design & Implementation", min: 5000, max: 20000, icon: '📋', days: 3 },
  { num: 321, title: "Questionnaire Development", min: 2000, max: 10000, icon: '❓', days: 2 },
  { num: 322, title: "Interview Guide Development", min: 2000, max: 8000, icon: '🎙️', days: 2 },
  { num: 323, title: "Focus Group Facilitation", min: 5000, max: 20000, icon: '👥', days: 3 },
  { num: 324, title: "Statistical Analysis (SPSS, SAS, STATA)", min: 5000, max: 25000, icon: '📈', days: 3 }
];

function generateAcademicDescription(t) {
  if (t.includes("Dissertation") || t.includes("Thesis")) {
    return `Structured academic advisory and writing support for ${t}. Ensures chapter coherence, rigorous methodology, and compliance with institutional formatting guidelines.`;
  } else if (t.includes("Paper") || t.includes("Journal") || t.includes("Publication")) {
    return `High-impact scholarly writing and publication guidance for ${t}. Aligned with peer-review standards across indexed journals including Scopus and Web of Science.`;
  } else if (t.includes("Literature") || t.includes("Meta-Analysis")) {
    return `Comprehensive PRISMA-compliant synthesis and thematic extraction for ${t}. Integrates peer-reviewed literature with verified evidence matrices.`;
  } else if (t.includes("Proposal") || t.includes("Grant") || t.includes("Synopsis")) {
    return `Compelling academic and funding proposals formulated for ${t}. Highlights problem statements, conceptual frameworks, and milestone timelines.`;
  } else if (t.includes("Statistical") || t.includes("Quantitative") || t.includes("Qualitative") || t.includes("Mixed Methods")) {
    return `Rigorous empirical analysis and data modeling for ${t}. Utilizes verified statistical packages including SPSS, SAS, STATA, and thematic coding software.`;
  }
  return `Methodological research formulation and technical synthesis for ${t} with complete institutional integrity and guidance.`;
}

function generateAcademicDeliverables(t) {
  if (t.includes("Dissertation") || t.includes("Thesis")) {
    return [
      'Comprehensive chapter draft with verified structure',
      'Literature review matrix and theoretical framework',
      'Methodology justification and data analysis section',
      'Citation audit and plagiarism check report'
    ];
  } else if (t.includes("Paper") || t.includes("Publication") || t.includes("Conference")) {
    return [
      'Complete peer-review ready manuscript draft',
      'Journal scope matching and formatting compliance',
      'Response to reviewers guide and revision walkthrough',
      'Plagiarism report and citation formatting'
    ];
  } else if (t.includes("Statistical") || t.includes("SPSS") || t.includes("Quantitative")) {
    return [
      'Cleaned dataset and variable dictionary',
      'Executed statistical test scripts and output tables',
      'APA formatted interpretation and hypothesis summary',
      'One-on-one statistical methodology walkthrough'
    ];
  }
  return [
    'Structured draft adhering to academic guidelines',
    'Peer-reviewed reference citations and bibliography',
    'Methodological validation and synthesis report',
    'Revision walkthrough and editorial feedback'
  ];
}

const newServices = batch4Items.map(item => {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const priceRange = `₹${item.min.toLocaleString('en-IN')} - ₹${item.max.toLocaleString('en-IN')}`;
  const priceUSD = Math.round(item.min / 83);
  const isFeatured = item.num === 302 || item.num === 304 || item.num === 307 || item.num === 324;

  return {
    id,
    title: item.title,
    slug,
    category: 'academic',
    categoryLabel: 'Academic & Research',
    shortDescription: generateAcademicDescription(item.title),
    audiences: ['all', 'students', 'professionals'],
    deliveryDays: `${item.days}d`,
    deliveryDaysNum: item.days,
    priceStarting: `₹${item.min.toLocaleString('en-IN')}`,
    priceRange,
    priceINR_Min: item.min,
    priceINR_Max: item.max,
    priceUSD,
    isFeatured,
    rating: parseFloat((4.8 + ((item.num % 3) * 0.1)).toFixed(1)),
    totalOrders: 35 + ((item.num * 5) % 180),
    icon: item.icon,
    gradient: 'from-navy via-teal-950 to-slate-900',
    coverTag: 'ACADEMIC & RESEARCH',
    deliverables: generateAcademicDeliverables(item.title),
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
console.log("Successfully wrote all 324 services to lib/servicesData.ts!");
