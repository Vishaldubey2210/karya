const fs = require('fs');
const path = require('path');

// Read existing servicesData to get items 1-195
const currentFile = fs.readFileSync(path.join(__dirname, '../lib/servicesData.ts'), 'utf8');

const startIndex = currentFile.indexOf('export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = [');
if (startIndex === -1) {
  console.error("Could not find start in servicesData.ts");
  process.exit(1);
}
const arrayStr = currentFile.slice(startIndex + 'export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = '.length).trim().replace(/;$/, '');
let existingServices = JSON.parse(arrayStr);
console.log("Existing services count:", existingServices.length);

const batch3Items = [
  // Page 10 (196 - 215)
  // Section D (Quantum completion)
  { num: 196, title: "Quantum Optimization Algorithms (QAOA)", min: 40000, max: 600000, cat: 'quantum', label: 'Quantum Computing', icon: '⚡' },
  { num: 197, title: "Quantum Approximate Optimization", min: 35000, max: 500000, cat: 'quantum', label: 'Quantum Computing', icon: '🧮' },
  { num: 198, title: "Quantum Annealing Projects", min: 30000, max: 400000, cat: 'quantum', label: 'Quantum Computing', icon: '🔥' },
  { num: 199, title: "Quantum Error Correction", min: 40000, max: 600000, cat: 'quantum', label: 'Quantum Computing', icon: '🛡️' },
  { num: 200, title: "Quantum Cryptography & QKD", min: 50000, max: 800000, cat: 'quantum', label: 'Quantum Computing', icon: '🔐' },
  { num: 201, title: "Quantum Key Distribution Protocols", min: 45000, max: 700000, cat: 'quantum', label: 'Quantum Computing', icon: '🔑' },
  { num: 202, title: "Post-Quantum Cryptography", min: 40000, max: 600000, cat: 'quantum', label: 'Quantum Computing', icon: '🔒' },
  { num: 203, title: "Quantum Teleportation Experiments", min: 30000, max: 400000, cat: 'quantum', label: 'Quantum Computing', icon: '🌀' },
  { num: 204, title: "Quantum Entanglement Studies", min: 25000, max: 300000, cat: 'quantum', label: 'Quantum Computing', icon: '🔗' },
  { num: 205, title: "Quantum Chemistry Simulations", min: 40000, max: 600000, cat: 'quantum', label: 'Quantum Computing', icon: '🧪' },
  { num: 206, title: "Quantum Material Science Projects", min: 40000, max: 600000, cat: 'quantum', label: 'Quantum Computing', icon: '💎' },
  { num: 207, title: "Quantum Drug Discovery Support", min: 75000, max: 1500000, cat: 'quantum', label: 'Quantum Computing', icon: '💊' },
  { num: 208, title: "Quantum Finance & Portfolio Optimization", min: 50000, max: 800000, cat: 'quantum', label: 'Quantum Computing', icon: '📈' },
  { num: 209, title: "Quantum Logistics Optimization", min: 50000, max: 800000, cat: 'quantum', label: 'Quantum Computing', icon: '🚚' },
  { num: 210, title: "Quantum Cloud Services (AWS Braket, IBM Q)", min: 30000, max: 500000, cat: 'quantum', label: 'Quantum Computing', icon: '☁️' },

  // Section E (Web3, Blockchain & Cryptocurrency)
  { num: 211, title: "Blockchain Development (Ethereum, Solana)", min: 50000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '⛓️' },
  { num: 212, title: "Smart Contract Development", min: 30000, max: 500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '📜' },
  { num: 213, title: "Decentralized Application (DApp) Development", min: 75000, max: 1000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '📱' },
  { num: 214, title: "Tokenomics Design & Development", min: 40000, max: 500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🪙' },
  { num: 215, title: "Cryptocurrency Research & Analysis", min: 10000, max: 100000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '📊' },

  // Page 11 (216 - 238)
  { num: 216, title: "DeFi Protocol Development", min: 100000, max: 2000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🏦' },
  { num: 217, title: "NFT Marketplace Development", min: 75000, max: 1000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🖼️' },
  { num: 218, title: "NFT Art & Design Services", min: 2000, max: 50000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🎨' },
  { num: 219, title: "Metaverse Development Projects", min: 150000, max: 3000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🥽' },
  { num: 220, title: "Web3 Application Development", min: 75000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🌐' },
  { num: 221, title: "DAO Formation & Governance Support", min: 30000, max: 500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🏛️' },
  { num: 222, title: "Crypto Wallet Development", min: 50000, max: 800000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '👛' },
  { num: 223, title: "Exchange Platform Development", min: 200000, max: 5000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '💱' },
  { num: 224, title: "Staking & Yield Farming Protocols", min: 40000, max: 800000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🌾' },
  { num: 225, title: "Cross-Chain Bridge Development", min: 75000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🌉' },
  { num: 226, title: "Oracle Integration (Chainlink)", min: 25000, max: 400000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🔮' },
  { num: 227, title: "Zero-Knowledge Proof Implementation", min: 50000, max: 1000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🕵️' },
  { num: 228, title: "Layer 2 Scaling Solutions", min: 75000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '⚡' },
  { num: 229, title: "Blockchain Interoperability Solutions", min: 60000, max: 1200000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🔄' },
  { num: 230, title: "Decentralized Identity Solutions", min: 40000, max: 800000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🆔' },
  { num: 231, title: "Supply Chain Blockchain Solutions", min: 75000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '📦' },
  { num: 232, title: "Healthcare Blockchain Solutions", min: 100000, max: 2000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🏥' },
  { num: 233, title: "Voting & Governance Blockchain Solutions", min: 50000, max: 1000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🗳️' },
  { num: 234, title: "Real Estate Tokenization", min: 75000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🏢' },
  { num: 235, title: "Asset Tokenization Projects", min: 50000, max: 1000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '💼' },
  { num: 236, title: "Security Token Offerings", min: 100000, max: 2500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '📜' },
  { num: 237, title: "Blockchain Audit & Security Review", min: 40000, max: 800000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🔍' },
  { num: 238, title: "Cryptocurrency Tax Compliance", min: 10000, max: 100000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '📑' },

  // Page 12 (239 - 258)
  { num: 239, title: "Blockchain Legal & Regulatory Advisory", min: 15000, max: 200000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '⚖️' },
  { num: 240, title: "Web3 Community Management", min: 10000, max: 150000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '👥' },
  { num: 241, title: "DAO Treasury Management", min: 25000, max: 400000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '💰' },
  { num: 242, title: "Blockchain Scalability Solutions", min: 60000, max: 1200000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '📈' },
  { num: 243, title: "Privacy-Preserving Blockchain Solutions", min: 50000, max: 1000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🛡️' },
  { num: 244, title: "Sustainable Blockchain Solutions", min: 40000, max: 800000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🌱' },
  { num: 245, title: "Blockchain Education & Training", min: 10000, max: 200000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🎓' },
  { num: 246, title: "Web3 Gaming Development", min: 75000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🎮' },
  { num: 247, title: "NFT Gaming Projects", min: 60000, max: 1200000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🕹️' },
  { num: 248, title: "Play-to-Earn Game Development", min: 75000, max: 1500000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '🎲' },
  { num: 249, title: "Web3 Social Media Platforms", min: 100000, max: 2000000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '💬' },
  { num: 250, title: "Decentralized Storage Solutions (IPFS, Filecoin)", min: 40000, max: 800000, cat: 'web3', label: 'Web3, Blockchain & Crypto', icon: '💾' },

  // Section F: Software & Web Development
  { num: 251, title: "Custom Web Application Development", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '💻' },
  { num: 252, title: "Full-Stack Web Development", min: 30000, max: 600000, cat: 'software', label: 'Software & Web Development', icon: '🌐' },
  { num: 253, title: "React.js Web Development", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '⚛️' },
  { num: 254, title: "Next.js Web Development", min: 20000, max: 400000, cat: 'software', label: 'Software & Web Development', icon: '▲' },
  { num: 255, title: "Angular Web Development", min: 20000, max: 400000, cat: 'software', label: 'Software & Web Development', icon: '🅰️' },
  { num: 256, title: "Vue.js Web Development", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🖖' },
  { num: 257, title: "Node.js Backend Development", min: 20000, max: 400000, cat: 'software', label: 'Software & Web Development', icon: '🟢' },
  { num: 258, title: "Python Django Development", min: 20000, max: 400000, cat: 'software', label: 'Software & Web Development', icon: '🐍' },

  // Page 13 (259 - 281)
  { num: 259, title: "Python Flask Development", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🧪' },
  { num: 260, title: "PHP Laravel Development", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🐘' },
  { num: 261, title: "Ruby on Rails Development", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '💎' },
  { num: 262, title: "Go (Golang) Development", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '🔵' },
  { num: 263, title: "Rust Development Services", min: 30000, max: 600000, cat: 'software', label: 'Software & Web Development', icon: '🦀' },
  { num: 264, title: "Mobile App Development (iOS & Android)", min: 200000, max: 1500000, cat: 'software', label: 'Software & Web Development', icon: '📱' },
  { num: 265, title: "Cross-Platform App Development (Flutter)", min: 150000, max: 1200000, cat: 'software', label: 'Software & Web Development', icon: '💙' },
  { num: 266, title: "Cross-Platform App Development (React Native)", min: 150000, max: 1200000, cat: 'software', label: 'Software & Web Development', icon: '⚛️' },
  { num: 267, title: "Progressive Web App Development", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '📲' },
  { num: 268, title: "API Development & Integration", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🔌' },
  { num: 269, title: "RESTful API Development", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🔗' },
  { num: 270, title: "GraphQL API Development", min: 20000, max: 400000, cat: 'software', label: 'Software & Web Development', icon: '🕸️' },
  { num: 271, title: "Microservices Architecture", min: 50000, max: 1000000, cat: 'software', label: 'Software & Web Development', icon: '🧩' },
  { num: 272, title: "Serverless Architecture (AWS Lambda)", min: 30000, max: 600000, cat: 'software', label: 'Software & Web Development', icon: '⚡' },
  { num: 273, title: "Cloud-Native Application Development", min: 50000, max: 1000000, cat: 'software', label: 'Software & Web Development', icon: '☁️' },
  { num: 274, title: "Docker Containerization", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🐳' },
  { num: 275, title: "Kubernetes Orchestration", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '☸️' },
  { num: 276, title: "CI/CD Pipeline Setup (Jenkins, GitHub Actions)", min: 20000, max: 400000, cat: 'software', label: 'Software & Web Development', icon: '🔄' },
  { num: 277, title: "DevOps Implementation", min: 50000, max: 1000000, cat: 'software', label: 'Software & Web Development', icon: '♾️' },
  { num: 278, title: "Infrastructure as Code (Terraform)", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '🏗️' },
  { num: 279, title: "Cloud Migration Services", min: 50000, max: 1200000, cat: 'software', label: 'Software & Web Development', icon: '🚀' },
  { num: 280, title: "E-commerce Website Development", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '🛒' },
  { num: 281, title: "Shopify Store Development", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🛍️' },

  // Page 14 (282 - 301)
  { num: 282, title: "WooCommerce Store Development", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🏪' },
  { num: 283, title: "Magento Development", min: 50000, max: 1000000, cat: 'software', label: 'Software & Web Development', icon: '🏬' },
  { num: 284, title: "BigCommerce Development", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '🛍️' },
  { num: 285, title: "Custom CMS Development", min: 30000, max: 600000, cat: 'software', label: 'Software & Web Development', icon: '🖥️' },
  { num: 286, title: "WordPress Theme & Plugin Development", min: 10000, max: 200000, cat: 'software', label: 'Software & Web Development', icon: '📝' },
  { num: 287, title: "Headless CMS Implementation", min: 30000, max: 600000, cat: 'software', label: 'Software & Web Development', icon: '⚡' },
  { num: 288, title: "CRM System Development", min: 50000, max: 1500000, cat: 'software', label: 'Software & Web Development', icon: '👥' },
  { num: 289, title: "ERP System Development", min: 100000, max: 3000000, cat: 'software', label: 'Software & Web Development', icon: '🏢' },
  { num: 290, title: "HRMS System Development", min: 75000, max: 2000000, cat: 'software', label: 'Software & Web Development', icon: '👔' },
  { num: 291, title: "LMS System Development", min: 60000, max: 1500000, cat: 'software', label: 'Software & Web Development', icon: '🎓' },
  { num: 292, title: "SaaS Platform Development", min: 100000, max: 2500000, cat: 'software', label: 'Software & Web Development', icon: '🚀' },
  { num: 293, title: "MVP Development for Startups", min: 50000, max: 1000000, cat: 'software', label: 'Software & Web Development', icon: '💡' },
  { num: 294, title: "Product Development Consulting", min: 25000, max: 500000, cat: 'software', label: 'Software & Web Development', icon: '📋' },
  { num: 295, title: "Software Architecture Design", min: 30000, max: 600000, cat: 'software', label: 'Software & Web Development', icon: '📐' },
  { num: 296, title: "Technical Documentation Writing", min: 5000, max: 100000, cat: 'software', label: 'Software & Web Development', icon: '📄' },
  { num: 297, title: "API Documentation Writing", min: 5000, max: 80000, cat: 'software', label: 'Software & Web Development', icon: '📑' },
  { num: 298, title: "Software Testing & QA Services", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '🧪' },
  { num: 299, title: "Automated Testing (Selenium, Cypress)", min: 20000, max: 400000, cat: 'software', label: 'Software & Web Development', icon: '🤖' },
  { num: 300, title: "Performance Testing & Optimization", min: 15000, max: 300000, cat: 'software', label: 'Software & Web Development', icon: '⚡' },

  // Section G: Academic & Research Projects
  { num: 301, title: "PhD Thesis Writing & Completion", min: 25000, max: 150000, cat: 'academic', label: 'Academic & Research', icon: '🎓' }
];

function generateDescription(item) {
  const t = item.title;
  if (item.cat === 'quantum') {
    return `Specialized implementation and algorithm modeling for ${t} utilizing standard quantum SDKs including Qiskit, Cirq, and AWS Braket.`;
  } else if (item.cat === 'web3') {
    return `Production-grade smart contracts, protocol engineering, and decentralized infrastructure for ${t} with strict security standards.`;
  } else if (item.cat === 'software') {
    return `Full life-cycle engineering and modern architectural implementation for ${t} tailored for scalable, high-performance production workloads.`;
  } else if (item.cat === 'academic') {
    return `Rigorous academic guidance, literature synthesis, and chapter structuring for ${t} aligned with international university standards.`;
  }
  return `Professional technical execution for ${t} with verified code quality, complete documentation, and milestone handover.`;
}

function generateDeliverables(item) {
  const t = item.title;
  if (item.cat === 'quantum') {
    return [
      `Validated implementation or circuit model for ${t}`,
      'Mathematical derivation and theoretical proof report',
      'Simulation logs on real or cloud-simulated quantum backends',
      'Benchmark results comparing classical and quantum complexity'
    ];
  } else if (item.cat === 'web3') {
    return [
      'Audited smart contract source code and test suite',
      'Decentralized frontend integration and wallet connectors',
      'Deployment scripts on testnet and mainnet networks',
      'Security audit report and technical documentation'
    ];
  } else if (item.cat === 'software') {
    return [
      'Production-ready codebase with clean architecture',
      'Responsive user interface and high-throughput backend APIs',
      'Automated test suite and deployment pipeline configurations',
      'API documentation and system architecture walkthrough'
    ];
  } else if (item.cat === 'academic') {
    return [
      'Comprehensive research synthesis and chapter outline',
      'Methodology justification and data modeling framework',
      'Institutional formatting and citation verification',
      'Oral defense walkthrough and slide presentation'
    ];
  }
  return [
    'Technical requirements document',
    'Core functional deliverables and source files',
    'Test suite and verification report',
    'Handover walkthrough and user guide'
  ];
}

const newServices = batch3Items.map(item => {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const priceRange = `₹${item.min.toLocaleString('en-IN')} - ₹${item.max.toLocaleString('en-IN')}`;
  const priceUSD = Math.round(item.min / 83);
  const deliveryDaysNum = item.min > 100000 ? 14 : (item.min > 30000 ? 7 : 4);
  const isFeatured = item.num % 15 === 0;

  let gradient = 'from-navy via-slate-900 to-teal-950';
  if (item.cat === 'web3') gradient = 'from-slate-900 via-amber-950 to-navy';
  else if (item.cat === 'software') gradient = 'from-navy via-slate-900 to-cyan-950';
  else if (item.cat === 'quantum') gradient = 'from-navy via-cyan-950 to-slate-900';
  else if (item.cat === 'academic') gradient = 'from-navy via-teal-950 to-slate-900';

  return {
    id,
    title: item.title,
    slug,
    category: item.cat,
    categoryLabel: item.label,
    shortDescription: generateDescription(item),
    audiences: ['all', 'students', 'professionals', 'businesses'],
    deliveryDays: `${deliveryDaysNum}d`,
    deliveryDaysNum,
    priceStarting: `₹${item.min.toLocaleString('en-IN')}`,
    priceRange,
    priceINR_Min: item.min,
    priceINR_Max: item.max,
    priceUSD,
    isFeatured,
    rating: parseFloat((4.8 + ((item.num % 3) * 0.1)).toFixed(1)),
    totalOrders: 25 + ((item.num * 7) % 160),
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
console.log("Successfully wrote all 301 services to lib/servicesData.ts!");
