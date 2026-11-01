const fs = require('fs');
const path = require('path');

// Read existing servicesData to get items 1-86
const currentFile = fs.readFileSync(path.join(__dirname, '../lib/servicesData.ts'), 'utf8');

// Match existing items array
const startIndex = currentFile.indexOf('export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = [');
if (startIndex === -1) {
  console.error("Could not find start in servicesData.ts");
  process.exit(1);
}
const arrayStr = currentFile.slice(startIndex + 'export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = '.length).trim().replace(/;$/, '');
let existingServices = JSON.parse(arrayStr);

console.log("Existing services count:", existingServices.length);

const rawNewItems = [
  // 87 - 109 (Page 5)
  { num: 87, title: "Python Data Analysis (Pandas, NumPy)", min: 5000, max: 80000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🐍' },
  { num: 88, title: "R Programming Data Analysis", min: 5000, max: 80000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📊' },
  { num: 89, title: "SQL Database Query & Analysis", min: 3000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🗄️' },
  { num: 90, title: "ETL Pipeline Development", min: 25000, max: 500000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🔄' },
  { num: 91, title: "Data Warehousing Solutions", min: 50000, max: 1000000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🏢' },
  { num: 92, title: "Data Lake Implementation", min: 50000, max: 800000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🌊' },
  { num: 93, title: "Big Data Processing (Hadoop, Spark)", min: 40000, max: 600000, cat: 'datascience', label: 'Data Science & Analytics', icon: '⚡' },
  { num: 94, title: "Real-Time Data Streaming (Kafka)", min: 40000, max: 600000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📡' },
  { num: 95, title: "Data Pipeline Automation", min: 25000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '⚙️' },
  { num: 96, title: "Data Quality Assessment & Cleansing", min: 15000, max: 200000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🧹' },
  { num: 97, title: "Data Governance Framework", min: 30000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📜' },
  { num: 98, title: "Data Privacy & Compliance", min: 25000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🛡️' },
  { num: 99, title: "Customer Data Platform Development", min: 80000, max: 1500000, cat: 'datascience', label: 'Data Science & Analytics', icon: '👥' },
  { num: 100, title: "Customer 360-Degree View Projects", min: 60000, max: 1000000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🎯' },
  { num: 101, title: "Marketing Mix Modeling", min: 40000, max: 500000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📈' },
  { num: 102, title: "Multi-Touch Attribution Modeling", min: 35000, max: 400000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🔗' },
  { num: 103, title: "Customer Lifetime Value Analysis", min: 15000, max: 200000, cat: 'datascience', label: 'Data Science & Analytics', icon: '💎' },
  { num: 104, title: "Cohort Analysis Projects", min: 10000, max: 150000, cat: 'datascience', label: 'Data Science & Analytics', icon: '👥' },
  { num: 105, title: "A/B Testing Design & Analysis", min: 10000, max: 100000, cat: 'datascience', label: 'Data Science & Analytics', icon: '⚖️' },
  { num: 106, title: "Experimental Design Projects", min: 15000, max: 200000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🧪' },
  { num: 107, title: "Survey Design & Analysis", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📝' },
  { num: 108, title: "Statistical Hypothesis Testing", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📐' },
  { num: 109, title: "Regression Analysis Projects", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📉' },

  // 110 - 132 (Page 6)
  { num: 110, title: "Logistic Regression Projects", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📈' },
  { num: 111, title: "Decision Tree & Random Forest Projects", min: 8000, max: 80000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🌲' },
  { num: 112, title: "Gradient Boosting (XGBoost, LightGBM)", min: 10000, max: 100000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🚀' },
  { num: 113, title: "Support Vector Machine Projects", min: 8000, max: 60000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📏' },
  { num: 114, title: "K-Means Clustering Projects", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🧮' },
  { num: 115, title: "Hierarchical Clustering Projects", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🌳' },
  { num: 116, title: "Principal Component Analysis", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🔍' },
  { num: 117, title: "Factor Analysis Projects", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📊' },
  { num: 118, title: "Time Series Forecasting (ARIMA, Prophet)", min: 10000, max: 150000, cat: 'datascience', label: 'Data Science & Analytics', icon: '⏱️' },
  { num: 119, title: "Social Network Analysis", min: 15000, max: 200000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🕸️' },
  { num: 120, title: "Text Mining & Analytics", min: 10000, max: 150000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📄' },
  { num: 121, title: "Web Scraping & Data Collection", min: 5000, max: 50000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🕷️' },
  { num: 122, title: "API Data Integration", min: 10000, max: 150000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🔌' },
  { num: 123, title: "Cloud Data Platform Setup (AWS, GCP, Azure)", min: 50000, max: 1000000, cat: 'datascience', label: 'Data Science & Analytics', icon: '☁️' },
  { num: 124, title: "Data Migration Services", min: 25000, max: 500000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📦' },
  { num: 125, title: "Data Backup & Recovery Solutions", min: 15000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '💾' },
  { num: 126, title: "Master Data Management", min: 50000, max: 800000, cat: 'datascience', label: 'Data Science & Analytics', icon: '👑' },
  { num: 127, title: "Data Lineage & Metadata Management", min: 30000, max: 400000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🧬' },
  { num: 128, title: "Data Catalog Development", min: 25000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📚' },
  { num: 129, title: "Data Mesh Implementation", min: 60000, max: 800000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🕸️' },
  { num: 130, title: "Data Fabric Solutions", min: 50000, max: 700000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🧵' },
  { num: 131, title: "Data Product Development", min: 40000, max: 600000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📦' },
  { num: 132, title: "Data Monetization Strategy", min: 30000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '💰' },

  // 133 - 140 (Page 7 top)
  { num: 133, title: "Open Data Platform Development", min: 40000, max: 500000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🌐' },
  { num: 134, title: "Geospatial Data Analysis", min: 15000, max: 200000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🗺️' },
  { num: 135, title: "Remote Sensing Data Analysis", min: 20000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🛰️' },
  { num: 136, title: "Satellite Image Analysis", min: 25000, max: 400000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🛰️' },
  { num: 137, title: "Drone Data Processing", min: 20000, max: 300000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🛸' },
  { num: 138, title: "IoT Data Analytics", min: 25000, max: 400000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📶' },
  { num: 139, title: "Sensor Data Processing", min: 15000, max: 250000, cat: 'datascience', label: 'Data Science & Analytics', icon: '🌡️' },
  { num: 140, title: "Edge Analytics Solutions", min: 30000, max: 400000, cat: 'datascience', label: 'Data Science & Analytics', icon: '📡' },

  // 141 - 152 (Page 7 bottom - Section C: Cybersecurity & Ethical Hacking)
  { num: 141, title: "Ethical Hacking & Penetration Testing", min: 10000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🕵️' },
  { num: 142, title: "Vulnerability Assessment & Scanning", min: 8000, max: 200000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔎' },
  { num: 143, title: "Network Security Auditing", min: 15000, max: 300000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🌐' },
  { num: 144, title: "Web Application Security Testing", min: 10000, max: 300000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🛡️' },
  { num: 145, title: "Mobile Application Security Testing", min: 15000, max: 400000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '📱' },
  { num: 146, title: "Cloud Security Assessment", min: 25000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '☁️' },
  { num: 147, title: "API Security Testing", min: 15000, max: 300000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔌' },
  { num: 148, title: "IoT Security Testing", min: 20000, max: 400000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '📡' },
  { num: 149, title: "Social Engineering Testing", min: 15000, max: 200000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🎭' },
  { num: 150, title: "Red Team & Blue Team Exercises", min: 50000, max: 1000000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '⚔️' },
  { num: 151, title: "Security Information & Event Management", min: 50000, max: 800000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🖥️' },
  { num: 152, title: "Intrusion Detection & Prevention Systems", min: 30000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🚨' },

  // 153 - 175 (Page 8 - Section C continued)
  { num: 153, title: "Firewall Configuration & Management", min: 10000, max: 200000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🧱' },
  { num: 154, title: "Zero Trust Architecture Implementation", min: 50000, max: 1000000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔒' },
  { num: 155, title: "Identity & Access Management", min: 30000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔑' },
  { num: 156, title: "Multi-Factor Authentication Implementation", min: 15000, max: 200000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '📲' },
  { num: 157, title: "Single Sign-On Solutions", min: 20000, max: 300000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🚪' },
  { num: 158, title: "Privileged Access Management", min: 25000, max: 400000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🛡️' },
  { num: 159, title: "Data Encryption Solutions", min: 15000, max: 300000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔐' },
  { num: 160, title: "End-to-End Encryption Implementation", min: 20000, max: 400000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔏' },
  { num: 161, title: "Digital Forensics & Incident Response", min: 25000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔬' },
  { num: 162, title: "Malware Analysis & Reverse Engineering", min: 20000, max: 400000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🦠' },
  { num: 163, title: "Ransomware Protection & Recovery", min: 30000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🩹' },
  { num: 164, title: "Phishing Simulation & Training", min: 10000, max: 150000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🎣' },
  { num: 165, title: "Security Awareness Training Programs", min: 15000, max: 200000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🎓' },
  { num: 166, title: "Security Policy Development", min: 10000, max: 150000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '📜' },
  { num: 167, title: "GDPR Compliance Implementation", min: 25000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🇪🇺' },
  { num: 168, title: "CCPA Compliance Implementation", min: 25000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🏛️' },
  { num: 169, title: "HIPAA Compliance Solutions", min: 30000, max: 600000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🏥' },
  { num: 170, title: "PCI DSS Compliance Implementation", min: 40000, max: 800000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '💳' },
  { num: 171, title: "ISO 27001 Certification Support", min: 50000, max: 1000000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🏅' },
  { num: 172, title: "SOC 2 Compliance Support", min: 40000, max: 800000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '📋' },
  { num: 173, title: "NIST Framework Implementation", min: 30000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🏛️' },
  { num: 174, title: "Cyber Risk Assessment", min: 20000, max: 300000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '⚠️' },
  { num: 175, title: "Business Continuity Planning", min: 25000, max: 400000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🔄' },

  // 176 - 180 (Page 9 top - Section C continued)
  { num: 176, title: "Disaster Recovery Planning", min: 25000, max: 400000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🏗️' },
  { num: 177, title: "Security Operations Center Setup", min: 100000, max: 2000000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🏢' },
  { num: 178, title: "Threat Intelligence Services", min: 30000, max: 500000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '👁️' },
  { num: 179, title: "Dark Web Monitoring", min: 15000, max: 300000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '🕸️' },
  { num: 180, title: "Blockchain Security Auditing", min: 40000, max: 800000, cat: 'cybersecurity', label: 'Cybersecurity & Ethical Hacking', icon: '⛓️' },

  // 181 - 195 (Page 9 bottom - Section D: Quantum Computing Projects)
  { num: 181, title: "Quantum Computing Fundamentals Research", min: 20000, max: 200000, cat: 'quantum', label: 'Quantum Computing', icon: '⚛️' },
  { num: 182, title: "Qubit Simulation Projects", min: 25000, max: 300000, cat: 'quantum', label: 'Quantum Computing', icon: '🧪' },
  { num: 183, title: "Quantum Circuit Design", min: 30000, max: 400000, cat: 'quantum', label: 'Quantum Computing', icon: '🔌' },
  { num: 184, title: "Quantum Algorithm Development", min: 40000, max: 600000, cat: 'quantum', label: 'Quantum Computing', icon: '🧮' },
  { num: 185, title: "Grover's Search Algorithm Implementation", min: 25000, max: 300000, cat: 'quantum', label: 'Quantum Computing', icon: '🔍' },
  { num: 186, title: "Shor's Algorithm Implementation", min: 30000, max: 400000, cat: 'quantum', label: 'Quantum Computing', icon: '🔢' },
  { num: 187, title: "Deutsch-Jozsa Algorithm Projects", min: 20000, max: 250000, cat: 'quantum', label: 'Quantum Computing', icon: '⚖️' },
  { num: 188, title: "Quantum Fourier Transform Projects", min: 25000, max: 300000, cat: 'quantum', label: 'Quantum Computing', icon: '🌊' },
  { num: 189, title: "Quantum Phase Estimation", min: 25000, max: 300000, cat: 'quantum', label: 'Quantum Computing', icon: '📐' },
  { num: 190, title: "Quantum Machine Learning (QML) Projects", min: 50000, max: 800000, cat: 'quantum', label: 'Quantum Computing', icon: '🤖' },
  { num: 191, title: "Quantum Neural Networks", min: 50000, max: 800000, cat: 'quantum', label: 'Quantum Computing', icon: '🧠' },
  { num: 192, title: "Quantum Convolutional Neural Networks", min: 60000, max: 1000000, cat: 'quantum', label: 'Quantum Computing', icon: '👁️' },
  { num: 193, title: "Quantum Support Vector Machines", min: 40000, max: 600000, cat: 'quantum', label: 'Quantum Computing', icon: '📊' },
  { num: 194, title: "Quantum Reinforcement Learning", min: 50000, max: 800000, cat: 'quantum', label: 'Quantum Computing', icon: '🎮' },
  { num: 195, title: "Quantum Natural Language Processing", min: 60000, max: 1000000, cat: 'quantum', label: 'Quantum Computing', icon: '🗣️' }
];

function generateDescription(item) {
  const t = item.title;
  if (item.cat === 'datascience') {
    return `Production-grade data engineering, statistical modeling, and workflow automation tailored for ${t}. Delivers validated code, structured documentation, and clear analytical reporting.`;
  } else if (item.cat === 'cybersecurity') {
    return `Enterprise-grade security assessment and defensive hardening for ${t}. Includes threat modeling, remediation roadmaps, and industry standard compliance verification.`;
  } else if (item.cat === 'quantum') {
    return `Cutting-edge research and implementation for ${t} utilizing state-of-the-art simulators and quantum computing frameworks like Qiskit and Cirq.`;
  }
  return `Specialized technical execution for ${t} with end-to-end verification and comprehensive documentation.`;
}

function generateDeliverables(item) {
  const t = item.title;
  if (item.cat === 'datascience') {
    return [
      `End-to-end ${t} pipeline or script`,
      'Data quality validation and error handling',
      'Interactive visual dashboard or summary report',
      'Clean source code repository with technical documentation'
    ];
  } else if (item.cat === 'cybersecurity') {
    return [
      'Comprehensive vulnerability and risk assessment audit',
      'Actionable step-by-step remediation guide',
      'Executive summary and compliance documentation',
      'Post-implementation verification and re-testing'
    ];
  } else if (item.cat === 'quantum') {
    return [
      'Validated quantum circuit architecture or algorithm implementation',
      'Mathematical formulation and theoretical basis report',
      'Simulation execution logs on Qiskit or Cirq environment',
      'Benchmark analysis comparing quantum and classical performance'
    ];
  }
  return [
    'Technical requirements specification',
    'Core functional deliverables and source files',
    'Comprehensive test suite and quality verification',
    'Deployment guide and handover walkthrough'
  ];
}

const newServices = rawNewItems.map(item => {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const priceRange = `₹${item.min.toLocaleString('en-IN')} - ₹${item.max.toLocaleString('en-IN')}`;
  const priceUSD = Math.round(item.min / 83);
  const deliveryDaysNum = item.min > 50000 ? 10 : (item.min > 20000 ? 7 : 4);
  const isFeatured = item.num % 12 === 0;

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
    totalOrders: 30 + ((item.num * 7) % 150),
    icon: item.icon,
    gradient: item.cat === 'cybersecurity' ? 'from-slate-900 via-teal-950 to-navy' : (item.cat === 'quantum' ? 'from-navy via-cyan-950 to-slate-900' : 'from-navy via-slate-900 to-teal-950'),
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
  category: 'ai' | 'datascience' | 'cybersecurity' | 'quantum' | 'technical' | 'business' | 'academic' | 'marketing' | 'legal' | 'other'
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
console.log("Successfully wrote all 195 services to lib/servicesData.ts!");
