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

const batch5Items = [
  // Page 16 (325 - 347) - Section G: Academic & Research Projects
  { num: 325, title: "Citation & Referencing Services", min: 1000, max: 5000, cat: 'academic', label: 'Academic & Research', icon: '📎', days: 1 },
  { num: 326, title: "Bibliography Creation", min: 1500, max: 6000, cat: 'academic', label: 'Academic & Research', icon: '📚', days: 2 },
  { num: 327, title: "Plagiarism Checking & Removal", min: 1000, max: 5000, cat: 'academic', label: 'Academic & Research', icon: '🔍', days: 1 },
  { num: 328, title: "Formatting Services (APA, MLA, IEEE, Harvard)", min: 1500, max: 8000, cat: 'academic', label: 'Academic & Research', icon: '📐', days: 2 },
  { num: 329, title: "Proofreading & Editing Services", min: 2000, max: 10000, cat: 'academic', label: 'Academic & Research', icon: '✍️', days: 2 },
  { num: 330, title: "College Assignment Writing", min: 500, max: 5000, cat: 'academic', label: 'Academic & Research', icon: '📝', days: 2 },
  { num: 331, title: "University Coursework Help", min: 1000, max: 8000, cat: 'academic', label: 'Academic & Research', icon: '🎓', days: 3 },
  { num: 332, title: "Online Course Project Completion", min: 2000, max: 10000, cat: 'academic', label: 'Academic & Research', icon: '💻', days: 4 },
  { num: 333, title: "MOOC Assignment Help", min: 1000, max: 5000, cat: 'academic', label: 'Academic & Research', icon: '🖥️', days: 2 },
  { num: 334, title: "Distance Learning Project Support", min: 2000, max: 10000, cat: 'academic', label: 'Academic & Research', icon: '🌐', days: 3 },
  { num: 335, title: "Diploma Project Report", min: 3000, max: 15000, cat: 'academic', label: 'Academic & Research', icon: '📄', days: 4 },
  { num: 336, title: "Industrial Training Report", min: 2000, max: 10000, cat: 'academic', label: 'Academic & Research', icon: '🏭', days: 3 },
  { num: 337, title: "Summer Internship Report", min: 2000, max: 8000, cat: 'academic', label: 'Academic & Research', icon: '☀️', days: 3 },
  { num: 338, title: "Lab Report Writing", min: 500, max: 3000, cat: 'academic', label: 'Academic & Research', icon: '🧪', days: 1 },
  { num: 339, title: "Experiment Report Writing", min: 500, max: 3000, cat: 'academic', label: 'Academic & Research', icon: '🔬', days: 1 },
  { num: 340, title: "Practical File Preparation", min: 1000, max: 5000, cat: 'academic', label: 'Academic & Research', icon: '📁', days: 2 },
  { num: 341, title: "Portfolio Development", min: 3000, max: 15000, cat: 'academic', label: 'Academic & Research', icon: '💼', days: 4 },
  { num: 342, title: "E-Portfolio Creation", min: 2000, max: 10000, cat: 'academic', label: 'Academic & Research', icon: '🌐', days: 3 },
  { num: 343, title: "Academic Poster Design", min: 1000, max: 5000, cat: 'academic', label: 'Academic & Research', icon: '🖼️', days: 2 },
  { num: 344, title: "Research Poster Creation", min: 1500, max: 6000, cat: 'academic', label: 'Academic & Research', icon: '🎨', days: 2 },
  { num: 345, title: "Conference Presentation Design", min: 2000, max: 8000, cat: 'academic', label: 'Academic & Research', icon: '📊', days: 2 },
  { num: 346, title: "Capstone Project Development", min: 10000, max: 50000, cat: 'academic', label: 'Academic & Research', icon: '🏆', days: 7 },
  { num: 347, title: "Final Year Project Development", min: 8000, max: 40000, cat: 'academic', label: 'Academic & Research', icon: '🎓', days: 6 },

  // Page 17 (348 - 370) - Engineering & Technical Projects
  { num: 348, title: "Engineering Project Development", min: 10000, max: 50000, cat: 'technical', label: 'Technical & Engineering', icon: '⚙️', days: 6 },
  { num: 349, title: "Arduino Project Development", min: 3000, max: 15000, cat: 'technical', label: 'Technical & Engineering', icon: '🔌', days: 3 },
  { num: 350, title: "Raspberry Pi Project Development", min: 4000, max: 20000, cat: 'technical', label: 'Technical & Engineering', icon: '🍓', days: 4 },
  { num: 351, title: "IoT Project Development", min: 8000, max: 40000, cat: 'technical', label: 'Technical & Engineering', icon: '📶', days: 5 },
  { num: 352, title: "Embedded Systems Projects", min: 8000, max: 35000, cat: 'technical', label: 'Technical & Engineering', icon: '🎛️', days: 5 },
  { num: 353, title: "Robotics Projects", min: 10000, max: 50000, cat: 'technical', label: 'Technical & Engineering', icon: '🤖', days: 6 },
  { num: 354, title: "Drone Technology Projects", min: 15000, max: 75000, cat: 'technical', label: 'Technical & Engineering', icon: '🛸', days: 7 },
  { num: 355, title: "3D Printing Projects", min: 2000, max: 15000, cat: 'technical', label: 'Technical & Engineering', icon: '🖨️', days: 3 },
  { num: 356, title: "CAD Modeling (AutoCAD, SolidWorks)", min: 3000, max: 20000, cat: 'technical', label: 'Technical & Engineering', icon: '📐', days: 4 },
  { num: 357, title: "Revit Architecture Projects", min: 5000, max: 25000, cat: 'technical', label: 'Technical & Engineering', icon: '🏛️', days: 4 },
  { num: 358, title: "STAAD Pro Structural Design", min: 5000, max: 25000, cat: 'technical', label: 'Technical & Engineering', icon: '🏗️', days: 4 },
  { num: 359, title: "ETABS Building Design", min: 5000, max: 25000, cat: 'technical', label: 'Technical & Engineering', icon: '🏢', days: 4 },
  { num: 360, title: "ANSYS Simulation Projects", min: 8000, max: 35000, cat: 'technical', label: 'Technical & Engineering', icon: '🌊', days: 5 },
  { num: 361, title: "MATLAB Programming Projects", min: 5000, max: 25000, cat: 'technical', label: 'Technical & Engineering', icon: '🧮', days: 4 },
  { num: 362, title: "Python Programming Projects", min: 3000, max: 20000, cat: 'technical', label: 'Technical & Engineering', icon: '🐍', days: 3 },
  { num: 363, title: "Java Development Projects", min: 5000, max: 25000, cat: 'technical', label: 'Technical & Engineering', icon: '☕', days: 4 },
  { num: 364, title: "C++ Programming Projects", min: 3000, max: 15000, cat: 'technical', label: 'Technical & Engineering', icon: '💻', days: 3 },
  { num: 365, title: "C# Programming Projects", min: 3000, max: 15000, cat: 'technical', label: 'Technical & Engineering', icon: '🖥️', days: 3 },
  { num: 366, title: "SQL Database Projects", min: 2000, max: 10000, cat: 'technical', label: 'Technical & Engineering', icon: '🗄️', days: 2 },
  { num: 367, title: "MySQL Database Design", min: 2000, max: 10000, cat: 'technical', label: 'Technical & Engineering', icon: '🐬', days: 2 },
  { num: 368, title: "MongoDB Database Projects", min: 3000, max: 15000, cat: 'technical', label: 'Technical & Engineering', icon: '🍃', days: 3 },
  { num: 369, title: "Firebase Application Projects", min: 3000, max: 15000, cat: 'technical', label: 'Technical & Engineering', icon: '🔥', days: 3 },
  { num: 370, title: "Cloud Computing Projects", min: 5000, max: 30000, cat: 'technical', label: 'Technical & Engineering', icon: '☁️', days: 4 },

  // Page 18 (371 - 393) - Advanced Engineering, Simulation & Systems
  { num: 371, title: "Augmented Reality Applications", min: 15000, max: 75000, cat: 'technical', label: 'Technical & Engineering', icon: '👓', days: 6 },
  { num: 372, title: "Virtual Reality Applications", min: 15000, max: 75000, cat: 'technical', label: 'Technical & Engineering', icon: '🥽', days: 6 },
  { num: 373, title: "Mixed Reality Projects", min: 20000, max: 100000, cat: 'technical', label: 'Technical & Engineering', icon: '🌌', days: 7 },
  { num: 374, title: "Game Development Projects", min: 10000, max: 50000, cat: 'technical', label: 'Technical & Engineering', icon: '🎮', days: 5 },
  { num: 375, title: "Unity 3D Game Projects", min: 8000, max: 40000, cat: 'technical', label: 'Technical & Engineering', icon: '🕹️', days: 5 },
  { num: 376, title: "Unreal Engine Game Projects", min: 15000, max: 75000, cat: 'technical', label: 'Technical & Engineering', icon: '🎯', days: 6 },
  { num: 377, title: "Mobile Game Development", min: 10000, max: 50000, cat: 'technical', label: 'Technical & Engineering', icon: '📱', days: 5 },
  { num: 378, title: "Mechatronics Projects", min: 10000, max: 45000, cat: 'technical', label: 'Technical & Engineering', icon: '🤖', days: 6 },
  { num: 379, title: "Automation Projects", min: 8000, max: 40000, cat: 'technical', label: 'Technical & Engineering', icon: '⚙️', days: 5 },
  { num: 380, title: "PLC Programming Projects", min: 8000, max: 35000, cat: 'technical', label: 'Technical & Engineering', icon: '🎛️', days: 5 },
  { num: 381, title: "SCADA System Projects", min: 10000, max: 45000, cat: 'technical', label: 'Technical & Engineering', icon: '📊', days: 5 },
  { num: 382, title: "Power Electronics Projects", min: 8000, max: 35000, cat: 'technical', label: 'Technical & Engineering', icon: '⚡', days: 5 },
  { num: 383, title: "Electrical Machine Design", min: 8000, max: 35000, cat: 'technical', label: 'Technical & Engineering', icon: '🔋', days: 5 },
  { num: 384, title: "Renewable Energy Projects", min: 10000, max: 50000, cat: 'technical', label: 'Technical & Engineering', icon: '🌿', days: 5 },
  { num: 385, title: "Solar Power System Design", min: 8000, max: 40000, cat: 'technical', label: 'Technical & Engineering', icon: '☀️', days: 4 },
  { num: 386, title: "Wind Energy Projects", min: 10000, max: 45000, cat: 'technical', label: 'Technical & Engineering', icon: '💨', days: 5 },
  { num: 387, title: "Electric Vehicle Projects", min: 25000, max: 150000, cat: 'technical', label: 'Technical & Engineering', icon: '🚗', days: 8 },
  { num: 388, title: "Battery Management System Design", min: 10000, max: 50000, cat: 'technical', label: 'Technical & Engineering', icon: '🔋', days: 6 },
  { num: 389, title: "Smart Grid Projects", min: 15000, max: 75000, cat: 'technical', label: 'Technical & Engineering', icon: '🌐', days: 6 },
  { num: 390, title: "Telecommunication Projects", min: 8000, max: 35000, cat: 'technical', label: 'Technical & Engineering', icon: '📡', days: 4 },
  { num: 391, title: "5G Technology Projects", min: 15000, max: 75000, cat: 'technical', label: 'Technical & Engineering', icon: '📶', days: 6 },
  { num: 392, title: "Optical Fiber Communication Projects", min: 8000, max: 35000, cat: 'technical', label: 'Technical & Engineering', icon: '💡', days: 4 },
  { num: 393, title: "Chemistry Lab Projects", min: 3000, max: 15000, cat: 'academic', label: 'Academic & Research', icon: '⚗️', days: 3 },

  // Page 19 (394 - 400) - Life Sciences & Biotech
  { num: 394, title: "Molecular Biology Projects", min: 8000, max: 35000, cat: 'academic', label: 'Academic & Research', icon: '🧬', days: 5 },
  { num: 395, title: "Genetic Engineering Projects", min: 10000, max: 50000, cat: 'academic', label: 'Academic & Research', icon: '🧪', days: 6 },
  { num: 396, title: "Microbiology Projects", min: 5000, max: 25000, cat: 'academic', label: 'Academic & Research', icon: '🧫', days: 4 },
  { num: 397, title: "Biochemistry Projects", min: 5000, max: 25000, cat: 'academic', label: 'Academic & Research', icon: '🔬', days: 4 },
  { num: 398, title: "Environmental Science Projects", min: 5000, max: 25000, cat: 'academic', label: 'Academic & Research', icon: '🌱', days: 4 },
  { num: 399, title: "Biotechnology Projects", min: 8000, max: 35000, cat: 'academic', label: 'Academic & Research', icon: '🧫', days: 5 },
  { num: 400, title: "Bioinformatics Projects", min: 8000, max: 40000, cat: 'academic', label: 'Academic & Research', icon: '💻', days: 5 },

  // Page 19 (401 - 413) - SECTION H: BUSINESS & CORPORATE STRATEGY
  { num: 401, title: "Business Plan Writing", min: 5000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📈', days: 5 },
  { num: 402, title: "Startup Business Plan", min: 8000, max: 40000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🚀', days: 5 },
  { num: 403, title: "SME Business Plan", min: 5000, max: 30000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏪', days: 4 },
  { num: 404, title: "Corporate Business Plan", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏢', days: 6 },
  { num: 405, title: "Strategic Business Plan", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '♟️', days: 6 },
  { num: 406, title: "Operational Business Plan", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '⚙️', days: 5 },
  { num: 407, title: "Financial Business Plan", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '💰', days: 5 },
  { num: 408, title: "Marketing Business Plan", min: 8000, max: 40000, cat: 'business', label: 'Business & Corporate Strategy', icon: '📣', days: 5 },
  { num: 409, title: "Sales Business Plan", min: 8000, max: 40000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🎯', days: 5 },
  { num: 410, title: "Export Business Plan", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🚢', days: 6 },
  { num: 411, title: "Import Business Plan", min: 15000, max: 75000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🛬', days: 6 },
  { num: 412, title: "Franchise Business Plan", min: 20000, max: 100000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🏬', days: 7 },
  { num: 413, title: "E-commerce Business Plan", min: 10000, max: 50000, cat: 'business', label: 'Business & Corporate Strategy', icon: '🛒', days: 5 }
];

function generateDescription(item) {
  const t = item.title;
  if (item.cat === 'business') {
    return `Institutional-grade strategic documentation and financial projections for ${t}. Formulated for investor presentations, banking appraisals, and market execution.`;
  } else if (item.cat === 'technical') {
    return `Verified engineering implementation, mathematical simulation, and design verification for ${t}. Delivers tested source code, schematic blueprints, and benchmark reports.`;
  }
  return `Comprehensive academic synthesis, citation formatting, and technical review for ${t} tailored to institutional evaluation standards.`;
}

function generateDeliverables(item) {
  const t = item.title;
  if (item.cat === 'business') {
    return [
      'Comprehensive executive business plan document',
      '3 to 5 year financial model with cash flow projections',
      'Market opportunity and competitive landscape analysis',
      'Investor-ready pitch deck and strategy roadmap'
    ];
  } else if (item.cat === 'technical') {
    return [
      `Working source files and simulation models for ${t}`,
      'Circuit schematic, architectural blueprint, or CAD file',
      'Execution log and experimental performance report',
      'Step-by-step handover guide and methodology explanation'
    ];
  }
  return [
    `Complete verified documentation for ${t}`,
    'Institutional formatting and citation compliance check',
    'Originality verification and editorial corrections report',
    'Walkthrough guide and viva defense preparation notes'
  ];
}

const newServices = batch5Items.map(item => {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const priceRange = `₹${item.min.toLocaleString('en-IN')} - ₹${item.max.toLocaleString('en-IN')}`;
  const priceUSD = Math.round(item.min / 83);
  const isFeatured = item.num % 18 === 0;

  let gradient = 'from-navy via-slate-900 to-teal-950';
  if (item.cat === 'business') gradient = 'from-navy via-slate-900 to-amber-950';
  else if (item.cat === 'technical') gradient = 'from-navy via-cyan-950 to-slate-900';

  return {
    id,
    title: item.title,
    slug,
    category: item.cat,
    categoryLabel: item.label,
    shortDescription: generateDescription(item),
    audiences: item.cat === 'business' ? ['all', 'professionals', 'businesses'] : ['all', 'students', 'professionals'],
    deliveryDays: `${item.days}d`,
    deliveryDaysNum: item.days,
    priceStarting: `₹${item.min.toLocaleString('en-IN')}`,
    priceRange,
    priceINR_Min: item.min,
    priceINR_Max: item.max,
    priceUSD,
    isFeatured,
    rating: parseFloat((4.8 + ((item.num % 3) * 0.1)).toFixed(1)),
    totalOrders: 30 + ((item.num * 7) % 170),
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
console.log("Successfully wrote all 413 services to lib/servicesData.ts!");
