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

const batch8Items = [
  // Page 30 (637 - 654)
  { num: 637, title: "Headhunting Service", min: 50000, max: 500000, cat: 'legal', label: 'HR, Career & Professional', icon: '🎯', days: 15 },
  { num: 638, title: "Campus Recruitment Service", min: 25000, max: 100000, cat: 'legal', label: 'HR, Career & Professional', icon: '🎓', days: 10 },
  { num: 639, title: "Job Description Writing", min: 2000, max: 10000, cat: 'legal', label: 'HR, Career & Professional', icon: '📝', days: 2 },
  { num: 640, title: "Employee Handbook Creation", min: 10000, max: 50000, cat: 'legal', label: 'HR, Career & Professional', icon: '📖', days: 5 },
  { num: 641, title: "HR Policy Development", min: 15000, max: 75000, cat: 'legal', label: 'HR, Career & Professional', icon: '⚖️', days: 6 },
  { num: 642, title: "Training Needs Assessment", min: 10000, max: 50000, cat: 'legal', label: 'HR, Career & Professional', icon: '📊', days: 5 },
  { num: 643, title: "Training Program Design", min: 15000, max: 75000, cat: 'legal', label: 'HR, Career & Professional', icon: '🎓', days: 6 },
  { num: 644, title: "Employee Engagement Survey", min: 5000, max: 25000, cat: 'legal', label: 'HR, Career & Professional', icon: '👥', days: 4 },
  { num: 645, title: "Exit Interview Analysis", min: 3000, max: 15000, cat: 'legal', label: 'HR, Career & Professional', icon: '🚪', days: 3 },
  { num: 646, title: "Technical Writing Services", min: 5000, max: 50000, cat: 'legal', label: 'HR, Career & Professional', icon: '✍️', days: 5 },
  { num: 647, title: "User Manual Writing", min: 5000, max: 30000, cat: 'legal', label: 'HR, Career & Professional', icon: '📘', days: 4 },
  { num: 648, title: "Product Documentation", min: 5000, max: 40000, cat: 'legal', label: 'HR, Career & Professional', icon: '📑', days: 4 },
  { num: 649, title: "Grant Writing Services", min: 10000, max: 75000, cat: 'legal', label: 'HR, Career & Professional', icon: '💼', days: 6 },
  { num: 650, title: "Proposal Writing Services", min: 5000, max: 30000, cat: 'legal', label: 'HR, Career & Professional', icon: '📋', days: 4 },

  // SECTION L: CREATIVE & DESIGN SERVICES (651 - 654)
  { num: 651, title: "Graphic Design Services", min: 1000, max: 20000, cat: 'design', label: 'Creative & Design Services', icon: '🎨', days: 3 },
  { num: 652, title: "Illustration Services", min: 1500, max: 25000, cat: 'design', label: 'Creative & Design Services', icon: '🖌️', days: 4 },
  { num: 653, title: "Digital Illustration", min: 1500, max: 20000, cat: 'design', label: 'Creative & Design Services', icon: '💻', days: 4 },
  { num: 654, title: "Infographic Design", min: 2000, max: 15000, cat: 'design', label: 'Creative & Design Services', icon: '📊', days: 3 },

  // Page 31 (655 - 677)
  { num: 655, title: "Icon Design Services", min: 500, max: 5000, cat: 'design', label: 'Creative & Design Services', icon: '✨', days: 2 },
  { num: 656, title: "Typography Design Services", min: 1000, max: 8000, cat: 'design', label: 'Creative & Design Services', icon: '🔤', days: 2 },
  { num: 657, title: "UI/UX Design Services", min: 15000, max: 200000, cat: 'design', label: 'Creative & Design Services', icon: '📱', days: 8 },
  { num: 658, title: "User Research Services", min: 10000, max: 75000, cat: 'design', label: 'Creative & Design Services', icon: '🔬', days: 6 },
  { num: 659, title: "Usability Testing Services", min: 10000, max: 50000, cat: 'design', label: 'Creative & Design Services', icon: '🧪', days: 5 },
  { num: 660, title: "Wireframing Services", min: 5000, max: 30000, cat: 'design', label: 'Creative & Design Services', icon: '📐', days: 4 },
  { num: 661, title: "Prototyping Services", min: 10000, max: 75000, cat: 'design', label: 'Creative & Design Services', icon: '⚡', days: 5 },
  { num: 662, title: "Motion Graphics Design", min: 5000, max: 50000, cat: 'design', label: 'Creative & Design Services', icon: '🎞️', days: 5 },
  { num: 663, title: "2D Animation Services", min: 5000, max: 75000, cat: 'design', label: 'Creative & Design Services', icon: '🎬', days: 6 },
  { num: 664, title: "3D Modeling Services", min: 5000, max: 50000, cat: 'design', label: 'Creative & Design Services', icon: '🧊', days: 5 },
  { num: 665, title: "3D Rendering Services", min: 3000, max: 30000, cat: 'design', label: 'Creative & Design Services', icon: '🖼️', days: 4 },
  { num: 666, title: "Character Design Services", min: 2000, max: 20000, cat: 'design', label: 'Creative & Design Services', icon: '🦸', days: 4 },
  { num: 667, title: "Storyboard Creation", min: 1000, max: 25000, cat: 'design', label: 'Creative & Design Services', icon: '📋', days: 3 },
  { num: 668, title: "Video Production Services", min: 15000, max: 150000, cat: 'design', label: 'Creative & Design Services', icon: '🎥', days: 7 },
  { num: 669, title: "Photo Editing Services", min: 200, max: 2000, cat: 'design', label: 'Creative & Design Services', icon: '📷', days: 1, suffix: '/image' },
  { num: 670, title: "Retouching Services", min: 300, max: 3000, cat: 'design', label: 'Creative & Design Services', icon: '✨', days: 1, suffix: '/image' },
  { num: 671, title: "Architectural Scale Models", min: 10000, max: 100000, cat: 'design', label: 'Creative & Design Services', icon: '🏛️', days: 8 },
  { num: 672, title: "Township Layout Design", min: 25000, max: 200000, cat: 'design', label: 'Creative & Design Services', icon: '🗺️', days: 10 },
  { num: 673, title: "Building Elevation Design", min: 5000, max: 30000, cat: 'design', label: 'Creative & Design Services', icon: '🏢', days: 4 },
  { num: 674, title: "3D Architectural Visualization", min: 10000, max: 75000, cat: 'design', label: 'Creative & Design Services', icon: '🏙️', days: 6 },
  { num: 675, title: "Interior Design Projects", min: 25000, max: 500000, cat: 'design', label: 'Creative & Design Services', icon: '🛋️', days: 10 },
  { num: 676, title: "Landscape Architecture Design", min: 25000, max: 300000, cat: 'design', label: 'Creative & Design Services', icon: '🌳', days: 10 },
  { num: 677, title: "Urban Design Projects", min: 50000, max: 500000, cat: 'design', label: 'Creative & Design Services', icon: '🌆', days: 12 },

  // Page 32 (678 - 700)
  { num: 678, title: "Sustainable Architecture Design", min: 30000, max: 300000, cat: 'design', label: 'Creative & Design Services', icon: '🌱', days: 10 },
  { num: 679, title: "Green Building Design", min: 30000, max: 200000, cat: 'design', label: 'Creative & Design Services', icon: '🌿', days: 8 },
  { num: 680, title: "LEED Certification Projects", min: 25000, max: 150000, cat: 'design', label: 'Creative & Design Services', icon: '🏅', days: 8 },
  { num: 681, title: "Building Information Modeling", min: 25000, max: 300000, cat: 'design', label: 'Creative & Design Services', icon: '📐', days: 10 },
  { num: 682, title: "Structural Design Projects", min: 15000, max: 150000, cat: 'design', label: 'Creative & Design Services', icon: '🏗️', days: 7 },
  { num: 683, title: "Bridge Design Projects", min: 50000, max: 500000, cat: 'design', label: 'Creative & Design Services', icon: '🌉', days: 14 },
  { num: 684, title: "Highway Design Projects", min: 30000, max: 300000, cat: 'design', label: 'Creative & Design Services', icon: '🛣️', days: 10 },
  { num: 685, title: "Water Supply System Design", min: 20000, max: 150000, cat: 'design', label: 'Creative & Design Services', icon: '🚰', days: 7 },
  { num: 686, title: "Drainage System Design", min: 15000, max: 100000, cat: 'design', label: 'Creative & Design Services', icon: '🌊', days: 6 },
  { num: 687, title: "Sewage Treatment Plant Design", min: 25000, max: 200000, cat: 'design', label: 'Creative & Design Services', icon: '🏭', days: 8 },
  { num: 688, title: "HVAC System Design", min: 15000, max: 100000, cat: 'design', label: 'Creative & Design Services', icon: '❄️', days: 6 },
  { num: 689, title: "Plumbing System Design", min: 10000, max: 75000, cat: 'design', label: 'Creative & Design Services', icon: '🔧', days: 5 },
  { num: 690, title: "Electrical Layout Design", min: 10000, max: 75000, cat: 'design', label: 'Creative & Design Services', icon: '⚡', days: 5 },
  { num: 691, title: "Fire Safety System Design", min: 15000, max: 100000, cat: 'design', label: 'Creative & Design Services', icon: '🧯', days: 6 },
  { num: 692, title: "Acoustic Design Projects", min: 15000, max: 100000, cat: 'design', label: 'Creative & Design Services', icon: '🔊', days: 6 },
  { num: 693, title: "Lighting Design Projects", min: 10000, max: 75000, cat: 'design', label: 'Creative & Design Services', icon: '💡', days: 5 },
  { num: 694, title: "Furniture Design Projects", min: 5000, max: 50000, cat: 'design', label: 'Creative & Design Services', icon: '🪑', days: 5 },
  { num: 695, title: "Product Design Projects", min: 15000, max: 200000, cat: 'design', label: 'Creative & Design Services', icon: '📦', days: 8 },
  { num: 696, title: "Industrial Design Projects", min: 20000, max: 200000, cat: 'design', label: 'Creative & Design Services', icon: '🏭', days: 8 },
  { num: 697, title: "Exhibition Design Projects", min: 25000, max: 300000, cat: 'design', label: 'Creative & Design Services', icon: '🎪', days: 8 },
  { num: 698, title: "Stage Design Projects", min: 15000, max: 150000, cat: 'design', label: 'Creative & Design Services', icon: '🎭', days: 7 },
  { num: 699, title: "Set Design Projects", min: 20000, max: 200000, cat: 'design', label: 'Creative & Design Services', icon: '🎬', days: 8 },
  { num: 700, title: "Fashion Design Projects", min: 10000, max: 100000, cat: 'design', label: 'Creative & Design Services', icon: '👗', days: 6 },

  // Page 33 (701 - 720) - SECTION M: HANDMADE & CREATIVE PROJECTS
  { num: 701, title: "Handmade Paper Crafts", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📜', days: 2 },
  { num: 702, title: "Origami Art Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🦢', days: 2 },
  { num: 703, title: "Quilling Art Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🌀', days: 2 },
  { num: 704, title: "Paper Mache Crafts", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🎭', days: 3 },
  { num: 705, title: "Scrapbooking Services", min: 1000, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📖', days: 3 },
  { num: 706, title: "Card Making Services", min: 200, max: 2000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '💌', days: 1 },
  { num: 707, title: "Invitation Card Making", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '✉️', days: 2 },
  { num: 708, title: "Wedding Card Design", min: 1000, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '💍', days: 3 },
  { num: 709, title: "Greeting Card Design", min: 200, max: 2000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🎉', days: 1 },
  { num: 710, title: "Bookmark Design & Craft", min: 100, max: 1000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🔖', days: 1 },
  { num: 711, title: "Journal Making Services", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📔', days: 2 },
  { num: 712, title: "Diary Decoration Services", min: 500, max: 3000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📕', days: 2 },
  { num: 713, title: "Photo Album Creation", min: 1000, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📸', days: 3 },
  { num: 714, title: "Memory Book Creation", min: 1500, max: 15000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📚', days: 4 },
  { num: 715, title: "Handmade Jewelry Design", min: 500, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '💍', days: 3 },
  { num: 716, title: "Beaded Jewelry Making", min: 300, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📿', days: 2 },
  { num: 717, title: "Wire Jewelry Design", min: 500, max: 8000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '➰', days: 2 },
  { num: 718, title: "Polymer Clay Jewelry", min: 500, max: 8000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '📿', days: 2 },
  { num: 719, title: "Resin Jewelry Art", min: 800, max: 15000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '💎', days: 3 },
  { num: 720, title: "Handmade Soap Making", min: 200, max: 2000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧼', days: 2 },

  // Page 34 (721 - 743)
  { num: 721, title: "Candle Making Services", min: 200, max: 3000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🕯️', days: 2 },
  { num: 722, title: "Scented Candle Design", min: 300, max: 3000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🕯️', days: 2 },
  { num: 723, title: "Pottery & Ceramics", min: 500, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🏺', days: 4 },
  { num: 724, title: "Clay Modeling Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🗿', days: 3 },
  { num: 725, title: "Terracotta Craft Design", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🏺', days: 3 },
  { num: 726, title: "Macrame Wall Hangings", min: 800, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🪢', days: 4 },
  { num: 727, title: "Knitting & Crochet Projects", min: 500, max: 8000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧶', days: 3 },
  { num: 728, title: "Embroidery Art Projects", min: 500, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🪡', days: 4 },
  { num: 729, title: "Cross-Stitch Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧵', days: 3 },
  { num: 730, title: "Handmade Textile Art", min: 1000, max: 15000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧣', days: 4 },
  { num: 731, title: "Fabric Painting Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🎨', days: 2 },
  { num: 732, title: "Tie-Dye Projects", min: 300, max: 3000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '👕', days: 2 },
  { num: 733, title: "Block Printing Services", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🪵', days: 2 },
  { num: 734, title: "Screen Printing Services", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🖼️', days: 2 },
  { num: 735, title: "Batik Art Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🎨', days: 3 },
  { num: 736, title: "Patchwork Quilt Making", min: 1000, max: 15000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧵', days: 5 },
  { num: 737, title: "Applique Art Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '✂️', days: 3 },
  { num: 738, title: "Embroidery Hoop Art", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '⭕', days: 3 },
  { num: 739, title: "Fabric Collage Art", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🖼️', days: 3 },
  { num: 740, title: "Woven Wall Hangings", min: 800, max: 10000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧶', days: 4 },
  { num: 741, title: "Hand-Dyed Fabric Art", min: 500, max: 8000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧣', days: 3 },
  { num: 742, title: "Crochet Amigurumi Projects", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🧸', days: 3 },
  { num: 743, title: "Handmade Stuffed Animals", min: 500, max: 5000, cat: 'other', label: 'Handmade & Creative Crafts', icon: '🐰', days: 3 }
];

function generateDescription(item) {
  const t = item.title;
  if (item.cat === 'design') {
    return `Specialized architectural, industrial, and visual design execution for ${t}. Crafted using industry-standard CAD, 3D modeling, and creative software suites.`;
  } else if (item.cat === 'other') {
    return `Bespoke artisanal design, handcrafted customization, and meticulous project fabrication for ${t}. Made with high-quality materials and creative craftsmanship.`;
  }
  return `Executive corporate documentation, talent assessment, and structured HR advisory for ${t} formulated to enhance workforce capability.`;
}

function generateDeliverables(item) {
  const t = item.title;
  if (item.cat === 'design') {
    return [
      `High-precision design files and master renders for ${t}`,
      'Technical blueprints or production-ready vector specifications',
      'Material schedule and dimensional guidelines',
      'Full commercial usage rights and handover walkthrough'
    ];
  } else if (item.cat === 'other') {
    return [
      `Customized design sample or completed craft work for ${t}`,
      'Material sourcing list and step-by-step preservation guide',
      'High-resolution photo documentation and progress logs',
      'Care instructions and packaging verification'
    ];
  }
  return [
    `Comprehensive policy, survey, or documentation dossier for ${t}`,
    'Institutional compliance check and statutory review',
    'Implementation roadmap and stakeholder presentation notes',
    'Follow-up review meeting with qualified HR specialist'
  ];
}

const newServices = batch8Items.map(item => {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const suffix = item.suffix || '';
  const priceRange = `₹${item.min.toLocaleString('en-IN')} - ₹${item.max.toLocaleString('en-IN')}${suffix}`;
  const priceUSD = Math.round(item.min / 83);
  const isFeatured = item.num % 22 === 0;

  let gradient = 'from-navy via-slate-900 to-teal-950';
  if (item.cat === 'design') gradient = 'from-navy via-slate-900 to-sky-950';
  else if (item.cat === 'other') gradient = 'from-navy via-slate-900 to-amber-950';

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
    totalOrders: 20 + ((item.num * 7) % 180),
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
  category: 'ai' | 'datascience' | 'cybersecurity' | 'quantum' | 'web3' | 'software' | 'academic' | 'technical' | 'business' | 'marketing' | 'legal' | 'design' | 'other'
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
console.log("Successfully wrote all 743 services to lib/servicesData.ts!");
