const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'lib', 'servicesData.ts');
let code = fs.readFileSync(filePath, 'utf8');

// Parse current array
const match = code.match(/export const ALL_MARKETPLACE_SERVICES: MarketplaceService\[\] = \[([\s\S]*?)\];\s*$/);
if (!match) {
  console.error('Failed to match ALL_MARKETPLACE_SERVICES array');
  process.exit(1);
}

const currentArrayText = '[' + match[1] + ']';
let existing = JSON.parse(currentArrayText);
console.log('Existing count before update:', existing.length);

// 1. Fix S.No. 1178 title: Green Audit -> Green Assist
existing = existing.map(s => {
  if (s.title.includes('Green Audit - Environmental Validation')) {
    s.title = 'Green Assist - Environmental Validation & Advisory Services';
    console.log('Updated S.No. 1178 title to Green Assist');
  }
  return s;
});

// 2. Define Section Z: Emerging & Niche Technologies (Services 1196 to 1210)
const newServices = [
  {
    title: '6G/7G Communication Architecture Design',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Next-generation wireless network architecture design covering sub-terahertz frequencies, intelligent reflecting surfaces, and ultra-massive MIMO protocols.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹1,00,000',
    priceRange: '₹1,00,000 - ₹20,00,000',
    priceINR_Min: 100000,
    priceINR_Max: 2000000,
    priceUSD: 1205,
    icon: '📡',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Sub-THz and ultra-massive MIMO link budget and capacity model',
      'AI-native RAN and core network architecture topology blueprint',
      'Simulation suite for ultra-reliable low-latency communication (URLLC)',
      'Technical specification dossier conforming to 3GPP and ITU-R 6G visions'
    ]
  },
  {
    title: 'RISC-V Edge Node & IoT Chipset Integration',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Custom RISC-V microcontroller integration, edge firmware development, and hardware-software co-design for secure IoT sensor nodes.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹75,000',
    priceRange: '₹75,000 - ₹12,00,000',
    priceINR_Min: 75000,
    priceINR_Max: 1200000,
    priceUSD: 904,
    icon: '⚡',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'RISC-V SoC custom peripheral memory-mapping and register driver suite',
      'Low-power FreeRTOS/Zephyr edge firmware implementation',
      'Hardware cryptographic accelerator binding and secure boot setup',
      'Benchmarking analysis for latency, power consumption, and cycle counts'
    ]
  },
  {
    title: 'Holographic Counterpart IoT Consumer Device Integration',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Spatial computing and holographic projection integration for smart IoT consumer devices, enabling real-time interactive 3D telemetry display.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹1,00,000',
    priceRange: '₹1,00,000 - ₹15,00,000',
    priceINR_Min: 100000,
    priceINR_Max: 1500000,
    priceUSD: 1205,
    icon: '🔮',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Light field/holographic display communication pipeline and rendering pipeline',
      'Real-time IoT MQTT/Websocket sensor data streaming interface',
      'Interactive gesture and spatial control mapping for device interactions',
      'Complete SDK and sample application for client device deployment'
    ]
  },
  {
    title: 'AI-Initiated On-Chain Credential Issuance System',
    category: 'web3',
    categoryLabel: 'Web3 & Blockchain',
    shortDescription: 'Automated verification pipeline where autonomous AI agents validate identity criteria and programmatically issue on-chain verifiable credentials.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹60,000',
    priceRange: '₹60,000 - ₹10,00,000',
    priceINR_Min: 60000,
    priceINR_Max: 1000000,
    priceUSD: 723,
    icon: '🪪',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'AI credential evaluation agent with multi-source claim verification',
      'W3C DID and ERC-735 soulbound token smart contract suite',
      'Cryptographic signature generation and revocation registry',
      'Production-ready REST and GraphQL verification API with webhook triggers'
    ]
  },
  {
    title: 'Trusted Execution Environment (TEE) Confidential Compute Platform',
    category: 'cybersecurity',
    categoryLabel: 'Cybersecurity & Ethical Hacking',
    shortDescription: 'Confidential computing framework deploying sensitive data workloads inside hardware-isolated enclaves such as Intel SGX, AMD SEV, and AWS Nitro Enclaves.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹75,000',
    priceRange: '₹75,000 - ₹15,00,000',
    priceINR_Min: 75000,
    priceINR_Max: 1500000,
    priceUSD: 904,
    icon: '🛡️',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Hardware enclave initialization and secure attestation verification module',
      'End-to-end memory encryption and sealed data storage architecture',
      'Secure enclave RPC gateway for multi-party confidential data processing',
      'Compliance validation audit report against FIPS and confidential computing standards'
    ]
  },
  {
    title: 'Privacy-Preserving Analytics over Participant Data',
    category: 'datascience',
    categoryLabel: 'Data Science & Analytics',
    shortDescription: 'Differential privacy and secure multiparty computation platform for executing statistical queries over distributed private datasets without exposing raw records.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹50,000',
    priceRange: '₹50,000 - ₹8,00,000',
    priceINR_Min: 50000,
    priceINR_Max: 800000,
    priceUSD: 602,
    icon: '🔒',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Epsilon-delta differential privacy noise budget management system',
      'Secure federated aggregation and cryptographic secret sharing modules',
      'Analytical query compiler and privacy loss audit reporting engine',
      'Developer client SDK with statistical data analysis dashboards'
    ]
  },
  {
    title: 'Reinforcement Learning Adaptive Moderation Agents',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    shortDescription: 'Context-aware moderation system powered by reinforcement learning agents that dynamically adapt to evolving platform safety standards and toxic behavior patterns.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹60,000',
    priceRange: '₹60,000 - ₹10,00,000',
    priceINR_Min: 60000,
    priceINR_Max: 1000000,
    priceUSD: 723,
    icon: '🤖',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Pre-trained and fine-tuned multi-modal content moderation RL agent',
      'Dynamic policy reward model incorporating real-time feedback loops',
      'Low-latency automated action pipeline for quarantine and review flagging',
      'Admin governance dashboard with real-time audit logs and safety metrics'
    ]
  },
  {
    title: 'Zero-Knowledge Proofs over Post-Quantum Signatures',
    category: 'quantum',
    categoryLabel: 'Quantum Computing',
    shortDescription: 'Post-quantum cryptography framework combining NIST-standardized lattice signatures with succinct zero-knowledge proof circuits.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹75,000',
    priceRange: '₹75,000 - ₹15,00,000',
    priceINR_Min: 75000,
    priceINR_Max: 1500000,
    priceUSD: 904,
    icon: '⚛️',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Lattice-based post-quantum signature generator and verification circuit',
      'Circom and Halo2 zero-knowledge proving system for signature validity',
      'Performance-optimized proving keys and verification contracts',
      'Quantum-resilient security audit and computational benchmark report'
    ]
  },
  {
    title: 'Cross-Platform Quantum Identity Standards Development',
    category: 'quantum',
    categoryLabel: 'Quantum Computing',
    shortDescription: 'Standardization framework and interoperability SDK for quantum-safe digital identities, enabling seamless authentication across disparate quantum and classical networks.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹75,000',
    priceRange: '₹75,000 - ₹12,00,000',
    priceINR_Min: 75000,
    priceINR_Max: 1200000,
    priceUSD: 904,
    icon: '🌌',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Quantum Key Distribution (QKD) compatible identity token specification',
      'Cross-platform authentication SDK supporting Web, mobile, and IoT clients',
      'Identity federation gateway bridging classical OAuth2/OIDC and quantum identities',
      'Comprehensive architectural whitepaper and formal verification suite'
    ]
  },
  {
    title: 'AI-Generated Human Faces & Emotions Research',
    category: 'ai',
    categoryLabel: 'AI & Machine Learning',
    shortDescription: 'Advanced facial synthesis and micro-expression generation research using generative diffusion models and Facial Action Coding System emotion parametrization.',
    audiences: ['all', 'students', 'professionals'],
    deliveryDays: '7d',
    deliveryDaysNum: 7,
    priceStarting: '₹25,000',
    priceRange: '₹25,000 - ₹2,00,000',
    priceINR_Min: 25000,
    priceINR_Max: 200000,
    priceUSD: 301,
    icon: '🎭',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'High-resolution synthetic facial generation pipeline with controllable emotional states',
      'Action Unit emotion classification and parametric manipulation framework',
      'Deepfake detection resilience benchmark and watermarking integration',
      'Academic research paper draft with empirical evaluation and statistical data'
    ]
  },
  {
    title: 'Innovative Railroad Maintenance System with AI/ML',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Predictive maintenance and track defect detection system leveraging onboard computer vision, acoustic sensors, and vibration analytics for railway infrastructure.',
    audiences: ['all', 'professionals', 'businesses', 'government'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹50,000',
    priceRange: '₹50,000 - ₹8,00,000',
    priceINR_Min: 50000,
    priceINR_Max: 800000,
    priceUSD: 602,
    icon: '🚆',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Real-time track crack, railhead defect, and missing fastening detection model',
      'Acoustic and vibration anomaly detection pipeline for wheelset health',
      'Geographic GIS-tagged asset health map with predictive maintenance scheduling',
      'Operations control center dashboard with automated emergency alert dispatch'
    ]
  },
  {
    title: 'Autonomous Drone & UAV System Development',
    category: 'technical',
    categoryLabel: 'Engineering & Technology',
    shortDescription: 'Full-stack autonomous unmanned aerial vehicle software stack including GPS-denied SLAM navigation, obstacle avoidance, and mission waypoint planning.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹50,000',
    priceRange: '₹50,000 - ₹10,00,000',
    priceINR_Min: 50000,
    priceINR_Max: 1000000,
    priceUSD: 602,
    icon: '🛸',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Visual-inertial SLAM navigation and LiDAR point-cloud mapping suite',
      'Autonomous dynamic obstacle detection and trajectory replanning algorithms',
      'Ground Control Station telemetry interface with automated return-to-launch',
      'Hardware-in-the-loop simulation environment using PX4 and ROS2'
    ]
  },
  {
    title: 'Mixed Reality (MR) Enterprise Application Development',
    category: 'software',
    categoryLabel: 'Software & Web Development',
    shortDescription: 'Enterprise mixed reality solutions for Microsoft HoloLens, Apple Vision Pro, and Meta Quest, designed for collaborative spatial workflow training and CAD visualization.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '14d',
    deliveryDaysNum: 14,
    priceStarting: '₹75,000',
    priceRange: '₹75,000 - ₹15,00,000',
    priceINR_Min: 75000,
    priceINR_Max: 1500000,
    priceUSD: 904,
    icon: '👓',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'Interactive multi-user collaborative spatial workspace application',
      'High-fidelity 3D CAD/BIM model optimization and runtime rendering pipeline',
      'Spatial anchoring, hand-tracking, and voice-assisted workflow execution modules',
      'Enterprise cloud synchronization backend with role-based access management'
    ]
  },
  {
    title: 'Spatial Computing & AR/VR Platform Development',
    category: 'software',
    categoryLabel: 'Software & Web Development',
    shortDescription: 'Cloud-rendered spatial computing infrastructure supporting large-scale virtual environments, digital twins, and immersive cross-platform AR/VR experiences.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '21d',
    deliveryDaysNum: 21,
    priceStarting: '₹1,00,000',
    priceRange: '₹1,00,000 - ₹20,00,000',
    priceINR_Min: 100000,
    priceINR_Max: 2000000,
    priceUSD: 1205,
    icon: '🌐',
    coverTag: 'EMERGING TECHNOLOGIES',
    deliverables: [
      'WebXR and native spatial runtime engine with distributed scene synchronization',
      'Ultra-low latency video streaming and cloud-accelerated graphics pipeline',
      'Spatial audio and realistic physics interaction subsystems',
      'Cross-platform developer SDK with developer portal and integration documentation'
    ]
  },
  {
    title: 'No-Code/Low-Code Business Automation Platform',
    category: 'business',
    categoryLabel: 'Business & Enterprise',
    shortDescription: 'Drag-and-drop workflow automation platform enabling non-technical teams to orchestrate multi-step business logic, API integrations, and document approval flows.',
    audiences: ['all', 'professionals', 'businesses'],
    deliveryDays: '7d',
    deliveryDaysNum: 7,
    priceStarting: '₹30,000',
    priceRange: '₹30,000 - ₹5,00,000',
    priceINR_Min: 30000,
    priceINR_Max: 500000,
    priceUSD: 361,
    icon: '⚙️',
    coverTag: 'BUSINESS & ENTERPRISE',
    deliverables: [
      'Visual node-based workflow builder with conditional branching and loops',
      'Pre-built integration connectors for CRM, ERP, payment gateways, and databases',
      'Role-based human-in-the-loop approval queues with email/WhatsApp notifications',
      'High-throughput execution engine with detailed execution logs and audit trails'
    ]
  }
];

// Helper to slugify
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

const formattedNew = newServices.map((s, idx) => {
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
    isFeatured: idx < 2,
    rating: 4.9,
    totalOrders: 110 + (idx * 9) % 85,
    icon: s.icon,
    gradient: 'from-[#0B2545] via-[#0E9E83] to-[#0B2545]',
    coverTag: s.coverTag,
    deliverables: s.deliverables,
    featuredImage: null
  };
});

console.log('New services to append:', formattedNew.length);
const combined = [...existing, ...formattedNew];
console.log('Total services after appending:', combined.length);

const newArrayText = JSON.stringify(combined, null, 2);
const updatedCode = code.slice(0, match.index) +
  'export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = ' +
  newArrayText +
  ';\n';

fs.writeFileSync(filePath, updatedCode, 'utf8');
console.log('Successfully written to', filePath);
