const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'lib', 'servicesData.ts');
let code = fs.readFileSync(filePath, 'utf8');

// Extract current array
const match = code.match(/export const ALL_MARKETPLACE_SERVICES: MarketplaceService\[\] = \[([\s\S]*?)\];\s*$/);
if (!match) {
  console.error('Failed to match ALL_MARKETPLACE_SERVICES array');
  process.exit(1);
}

const currentArrayText = '[' + match[1] + ']';
let existing = [];
try {
  existing = JSON.parse(currentArrayText);
  console.log('Existing count before append:', existing.length);
} catch (e) {
  console.error('JSON parse error on existing:', e.message);
  process.exit(1);
}

// 40 New Services (1075 to 1114)
const newServicesRaw = [
  // Page 50 (1075 - 1093: Blockchain Technologies & Section V E-Governance Start)
  {
    num: 1075,
    title: "Blockchain-Based Digital Identity Management System",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Self-Sovereign Identity (SSI) platform compliant with W3C Decentralized Identifiers (DID) and verifiable credentials for tamper-proof citizen or employee authentication.",
    deliv: ["W3C DID specification compliant identity smart contracts", "Verifiable Credential issuance and mobile wallet cryptographic holder", "Zero-Knowledge proof selective disclosure verifier module", "Enterprise identity provider (OIDC/SAML) integration bridge"]
  },
  {
    num: 1076,
    title: "Smart Contract Development & Auditing",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 40000,
    max: 800000,
    desc: "Production-grade Solidity and Rust smart contract development with comprehensive security audits scanning for reentrancy, integer overflows, and front-running vulnerabilities.",
    deliv: ["Gas-optimized smart contract suite with automated unit tests", "Slither and Mythril formal verification security audit report", "Comprehensive attack vector stress test and coverage analysis", "Multi-signature deployment scripts on Ethereum / EVM mainnet"]
  },
  {
    num: 1077,
    title: "DeFi Protocol Development & Deployment",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 150000,
    max: 3000000,
    desc: "Automated Market Maker (AMM) and decentralized exchange protocol engineering with liquidity pools, flash loan protections, and dynamic fee curves.",
    deliv: ["Constant product / concentrated liquidity AMM smart contracts", "Decentralized oracle integration (Chainlink / Pyth Network)", "Yield farming and liquidity provider (LP) staking rewards engine", "Web3 trading interface dApp with slippage controls"]
  },
  {
    num: 1078,
    title: "Cross-Chain Bridge Implementation",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 100000,
    max: 2000000,
    desc: "Trust-minimized cross-chain bridge utilizing LayerZero and Chainlink CCIP protocols for seamless asset transfers and cross-chain message passing between EVM chains.",
    deliv: ["Burn-and-mint or lock-and-mint cross-chain bridge smart contracts", "Relayer and multi-signature validator verification network", "Proof-of-reserve monitoring and bridge liquidity balance monitor", "Emergency circuit breaker and pause mechanism for security"]
  },
  {
    num: 1079,
    title: "Crypto Wallet Development (Mobile/Web)",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 50000,
    max: 1000000,
    desc: "Non-custodial cryptocurrency wallet application featuring biometric key encryption, ERC-4337 Account Abstraction, and multi-network token transfers.",
    deliv: ["BIP-39 / BIP-44 compliant seed phrase and private key vault", "ERC-4337 smart contract wallet integration with social recovery", "Multi-chain asset balance tracking (Ethereum, Solana, Polygon)", "Hardware wallet integration and biometric biometric authorization"]
  },
  {
    num: 1080,
    title: "Tokenomics Design & Economic Modeling",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 40000,
    max: 800000,
    desc: "Mathematical and game-theoretic token economics modeling designing sustainable emission schedules, burn mechanics, staking yields, and treasury reserves.",
    deliv: ["Token supply schedule, cliff, and linear vesting schedules", "Machinations dynamical systems simulation of inflation/deflation", "Utility token sink and velocity mitigation game mechanics", "Comprehensive Tokenomics White Paper documentation"]
  },
  {
    num: 1081,
    title: "Real World Asset (RWA) Tokenization Platform",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 150000,
    max: 3000000,
    desc: "Fractional tokenization infrastructure for commercial real estate, treasury bills, and precious commodities with regulatory compliance whitelisting.",
    deliv: ["ERC-3643 permissioned token contracts with KYC/AML enforcement", "Special Purpose Vehicle (SPV) legal structuring and investor prospectus", "Automated rental yield and coupon payout smart contract waterfall", "Investor secondary market trading portal with compliance gating"]
  },
  {
    num: 1082,
    title: "Blockchain-Based Voting & Governance System",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Cryptographically secure e-voting application utilizing zero-knowledge proofs and blinded credentials to guarantee voter anonymity and tamper-proof tallying.",
    deliv: ["Zero-knowledge ballot casting and receipt verification circuit", "Quadratic voting and conviction voting smart contracts", "Public auditable ballot box and automated cryptographic tally", "Voter eligibility credential checking and sybil defense module"]
  },
  {
    num: 1083,
    title: "Decentralized Lending & Borrowing Protocol",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 150000,
    max: 2500000,
    desc: "Collateralized DeFi lending protocol featuring dynamic interest rate curves, liquidator bot networks, health factor tracking, and loan-to-value (LTV) limits.",
    deliv: ["Collateral deposit, borrow, and repayment smart contract architecture", "Dynamic utilization-based interest rate calculation model", "Automated liquidation bot trigger and liquidation bonus schema", "Price feed oracle failure fallback and safety module"]
  },
  {
    num: 1084,
    title: "Yield Aggregator Development",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Automated DeFi vault system routing capital across liquidity pools to maximize APY with programmatic rebalancing and auto-compounding.",
    deliv: ["Yearn-style yield optimizer vault smart contracts", "Automated compounding and reward token reinvestment logic", "Gas-optimized rebalancing strategy triggers via Gelato/Chainlink Keepers", "Vault performance analytics and net-yield visualizer dashboard"]
  },
  {
    num: 1085,
    title: "Algorithmic Stablecoin Design & Development",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 150000,
    max: 3000000,
    desc: "Over-collateralized and algorithmic stablecoin system maintaining a 1:1 fiat peg via dynamic mint-burn arbitrage, debt ceilings, and stability fees.",
    deliv: ["Multi-collateral debt ceiling and liquidation ratio smart contracts", "Automated peg stabilization arbitrage and stability pool module", "De-peg stress testing simulation under extreme market volatility", "Real-time collateralization ratio public audit dashboard"]
  },
  {
    num: 1086,
    title: "On-Chain Gaming & Play-to-Earn Platform",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 100000,
    max: 2000000,
    desc: "Web3 gaming backend integrating on-chain asset ownership, verifiably fair random loot boxes (Chainlink VRF), and low-latency gasless transactions.",
    deliv: ["In-game NFT items and character attributes smart contracts", "Chainlink VRF verifiable random number generation for gameplay logic", "Gasless transaction relayer for seamless mobile player onboarding", "Player inventory marketplace and matchmaking game backend"]
  },
  {
    num: 1087,
    title: "Blockchain Interoperability Solutions",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Cross-network state verification and data sharing protocols connecting private enterprise ledgers with public blockchain ecosystems.",
    deliv: ["Cross-chain relayer nodes and light client state verification code", "Heterogeneous blockchain data translation and payload serialization", "Decentralized consensus verification for cross-chain transactions", "Enterprise ERP to public blockchain data anchoring bridge"]
  },
  {
    num: 1088,
    title: "Privacy-Preserving Blockchain Analytics",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1200000,
    desc: "Forensic blockchain analytics platform monitoring money laundering, tainted address graphs, and sanctions compliance without compromising private user keys.",
    deliv: ["On-chain transaction clustering and wallet address profiling engine", "Tainted fund flow tracing and AML risk scoring algorithms", "Sanctioned entity list matching and real-time transaction screening", "Regulatory compliance audit report export for financial intelligence"]
  },
  {
    num: 1089,
    title: "Gasless Layer-2 Blockchain Implementation",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 150000,
    max: 3000000,
    desc: "Deployment and customization of optimistic or ZK-rollup Layer-2 chains featuring account abstraction, sponsored gas fee paymasters, and sub-second blocks.",
    deliv: ["Rollup sequencer and state validation smart contracts on L1", "Paymaster contracts sponsoring gas fees for non-crypto users", "EVM compatible RPC node cluster and block explorer deployment", "Layer-1 to Layer-2 fast withdrawal and bridge infrastructure"]
  },
  {
    num: 1090,
    title: "Web3 Identity & Credential Management System",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Decentralized reputation and soulbound token (SBT) issuance portal verifying educational certificates, professional licenses, and DAO contributions.",
    deliv: ["Non-transferable Soulbound Token (SBT) smart contracts", "Cryptographic cryptographic badge issuance and revocation registry", "Public verification portal verifying certificate hashes against issuers", "Web3 wallet integration and verifiable LinkedIn badge sharing"]
  },
  {
    num: 1091,
    title: "Digital Panchayat Governance Platform",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 3000000,
    desc: "Village level e-governance platform connecting Gram Panchayats with computerized citizen services, birth certificates, property tax, and meeting minutes.",
    deliv: ["Bilingual Gram Panchayat citizen services web application", "Online village property register and tax collection portal", "Panchayat executive committee resolution tracking repository", "SMS notification gateway alerting villagers of welfare meetings"]
  },
  {
    num: 1092,
    title: "eGramSwaraj Integration & Customization",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 300000,
    max: 2000000,
    desc: "Technical integration with Ministry of Panchayati Raj eGramSwaraj portal facilitating automated activity planning, voucher entries, and PFMS payments.",
    deliv: ["eGramSwaraj API data synchronization and ledger reconciliation", "Panchayat development plan activity entry automation script", "PFMS integrated digital signature payment file generator", "Panchayat account audit report generation module"]
  },
  {
    num: 1093,
    title: "Gram Panchayat Development Plan (GPDP) Digital Platform",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 3000000,
    desc: "Participatory village planning software capturing village resource mapping, Gram Sabha project votes, fund allocations, and geo-tagged progress photos.",
    deliv: ["Mobile GPDP data collection tool with offline sync capability", "Gram Sabha voting prioritization and resource allocation module", "Geo-tagged before and after project photo verification pipeline", "Annual village development plan consolidated dossier generator"]
  },

  // Page 51 (1094 - 1114: AI Governance Tools, MahaDBT, Smart Cities & Land Records)
  {
    num: 1094,
    title: "AI-Enabled Voice-to-Text Meeting Summarization Tool (SabhaSaar)",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 200000,
    max: 1500000,
    desc: "Specialized government speech recognition AI transcribing cabinet and council meetings, attributing speaker voices, and generating official Minutes of Meeting.",
    deliv: ["Multi-speaker diarization and speech recognition in Indic languages", "Automated formal Minutes of Meeting (MoM) and action item extractor", "Departmental action point tracking and task assignment module", "Secure on-premise audio processing ensuring state confidentiality"]
  },
  {
    num: 1095,
    title: "Public Financial Management System (PFMS) Integration",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "Direct integration with Government PFMS gateways automating vendor billing, digital signature validation, electronic fund transfer, and treasury audits.",
    deliv: ["PFMS Level-1 / Level-2 secure API bridge and message signers", "Automated digital payment mandate file generation and submission", "Real-time bank failure and transaction status reconciliation engine", "State audit compliance logbook and fund utilization certificate (UC) generator"]
  },
  {
    num: 1096,
    title: "Government e-Marketplace (GeM) Integration",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 300000,
    max: 2500000,
    desc: "ERP and procurement integration with the official GeM portal facilitating automated catalog uploads, bid evaluation, L1 vendor selection, and CRAC generation.",
    deliv: ["GeM API automated catalog publishing and price sync module", "Tender bid document ingestion and automated compliance comparison", "Consignee Receipt and Acceptance Certificate (CRAC) workflow", "Procurement audit trail ensuring General Financial Rules (GFR) compliance"]
  },
  {
    num: 1097,
    title: "Multilingual AI Translation & Voice Services for Governance",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 500000,
    max: 4000000,
    desc: "Bhashini-integrated translation engine converting government gazette notifications, scheme portals, and helpline audio across 22 scheduled Indian languages.",
    deliv: ["Bhashini open-API pipeline for text, voice, and optical OCR", "Government official gazette notification automated translation engine", "Citizen voice helpline interactive IVR in 22 regional languages", "Human-in-the-loop expert linguist review and verification portal"]
  },
  {
    num: 1098,
    title: "Weather Data Integration for Local Planning",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 200000,
    max: 1500000,
    desc: "Hyperlocal meteorological telemetry platform connecting district administrations with IMD forecasts, Doppler radar alerts, rainfall gauges, and flood advisories.",
    deliv: ["Real-time IMD weather API and automatic weather station (AWS) feed", "Precipitation and extreme heatwave early warning threshold alerts", "Agricultural sowing and irrigation advisory generation scripts", "District emergency disaster map layer for flood inundation"]
  },
  {
    num: 1099,
    title: "OSWAS 3.0 Paperless Office Implementation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 8000000,
    desc: "Enterprise Secretariat Workflow Automation System (OSWAS) digitizing physical departmental files, electronic green sheets, approvals, and dispatch registers.",
    deliv: ["Digital file green sheet noting and drafting approval hierarchy", "DSC digital token signing and Aadhaar eSign verification", "Departmental physical file digitization and OCR archiving system", "Officer file pendency tracking and SLA turnaround metrics"]
  },
  {
    num: 1100,
    title: "Court Case Monitoring System (CCMS) Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 7500000,
    desc: "State litigation tracking platform monitoring government cases across High Courts, Supreme Court, and tribunals with automated hearing date scrapers.",
    deliv: ["eCourts API automated case listing and daily order scraper", "Government advocate case brief assignment and fee bill clearance", "Contempt petition early warning and deadline escalation alarm", "Departmental litigation analytics dashboard tracking win/loss ratios"]
  },
  {
    num: 1101,
    title: "Digital Dwaar - Inter-Department Communication Platform",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "Encrypted inter-departmental collaboration network facilitating official memos, confidential document sharing, video conferences, and cabinet briefings.",
    deliv: ["End-to-end encrypted official messaging and video calling network", "Departmental circular and executive notification dispatch register", "Cabinet meeting agenda circulation and secure digital voting console", "Strict role-based access control and sovereign data hosting setup"]
  },
  {
    num: 1102,
    title: "Maha AI Platform Development & Integration",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 1500000,
    max: 10000000,
    desc: "State-level enterprise AI engine powering citizen chatbots, optical handwriting parsing of welfare forms, and predictive infrastructure allocation models.",
    deliv: ["State government unified conversational AI citizen service portal", "Multilingual handwriting OCR pipeline for handwritten citizen applications", "Predictive resource allocation algorithms for public schools and clinics", "Enterprise AI governance, bias audit, and audit logging console"]
  },
  {
    num: 1103,
    title: "MahaDBT 2.0 Direct Benefit Transfer System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 8000000,
    desc: "Next-generation Direct Benefit Transfer platform processing scholarship and farmer subsidy applications with automated income certificate verification.",
    deliv: ["Unified scholarship and welfare scheme eligibility engine", "DigiLocker integration for automated caste and income certificate check", "Aadhaar Payment Bridge System (APBS) bank disbursement pipeline", "De-duplication and fraudulent applicant detection machine learning tool"]
  },
  {
    num: 1104,
    title: "Digital Life Certificate System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 300000,
    max: 2000000,
    desc: "Biometric and facial recognition life certificate authentication system (Jeevan Pramaan) for retired public servants, reducing physical treasury visits.",
    deliv: ["Smartphone camera biometric face liveness authentication client", "Direct Jeevan Pramaan / UIDAI central server API integration", "Instant electronic Life Certificate generation and treasury auto-update", "Doorstep life certificate verification tool for postal and banking agents"]
  },
  {
    num: 1105,
    title: "Aaple Sarkar Service Centre Standardization",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 3000000,
    desc: "Standard operating software for Common Service Centers (CSC / Aaple Sarkar) managing digital token queues, citizen fee collection, and certificate printing.",
    deliv: ["Citizen token queue management and receipt printing application", "Integrated digital payment collection and VLE commission settlement", "Encrypted document scanning and village level portal upload client", "Center performance, service delivery SLA, and footfall analytics"]
  },
  {
    num: 1106,
    title: "Mobile Workflow App for State Government Departments",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "Field officer mobile workflow app enabling on-site revenue inspections, public works geo-tagged photo verification, and digital survey submissions.",
    deliv: ["Offline-capable Android field inspection mobile application", "Geo-tagged and time-stamped photo capture with GPS watermarking", "Mobile digital inspection report submission and supervisor review", "Role-based officer task assignment and pending survey tracker"]
  },
  {
    num: 1107,
    title: "AI Transition Assistant for Veteran & Military Families",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 300000,
    max: 2500000,
    desc: "Specialized welfare AI platform guiding retiring defense personnel through military-to-civilian resume translation, pension claims, and healthcare schemes.",
    deliv: ["Military occupational specialty to corporate skill translator AI", "Ex-servicemen Contributory Health Scheme (ECHS) claim assistant bot", "Defense pension calculation and grievance petition drafter", "Veteran hiring portal connecting ex-servicemen with verified corporate jobs"]
  },
  {
    num: 1108,
    title: "Government Grant-Program Management System Automation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "End-to-end grant management platform automating public notice publication, peer review scoring, milestone-based fund releases, and utilization certificates.",
    deliv: ["Public grant application intake portal with eligibility checks", "Blind peer review scoring and grant evaluation committee console", "Milestone verification and installment fund disbursement trigger", "Audited utilization certificate (UC) upload and financial compliance ledger"]
  },
  {
    num: 1109,
    title: "Single Window Clearance System for Government Services",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 7500000,
    desc: "Integrated business licensing platform unifying trade licenses, fire NOCs, environmental clearances, and factory permits into a single application form.",
    deliv: ["Unified Common Application Form (CAF) routing data to 20+ departments", "Composite online inspection scheduler across municipal and state officers", "Automated fee calculator and single consolidated payment gateway", "Time-bound deemed approval engine under Public Service Delivery Act"]
  },
  {
    num: 1110,
    title: "e-Office Implementation & Digital File Processing",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 5000000,
    desc: "Government office automation converting physical dak/tapal into digital receipts, tracking file movement hierarchies, and securing archived records.",
    deliv: ["Centralized Dak/receipt digitization and automated registration engine", "Electronic file movement and approval workflow with role delegations", "Digitally signed letter and official memorandum dispatch system", "Long-term record retention schedule and archive search interface"]
  },
  {
    num: 1111,
    title: "Citizen Service Delivery & Grievance Redressal Platform",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "Unified public grievance intake portal supporting WhatsApp bot logging, call center ticketing, automated officer escalation, and satisfaction feedback.",
    deliv: ["Omnichannel citizen complaint intake (WhatsApp, Mobile App, Web, 1905)", "Automated department and jurisdiction routing based on keywords/geo", "Escalation matrix with automated SMS reminders for overdue complaints", "Citizen feedback verification call system and redressal scorecards"]
  },
  {
    num: 1112,
    title: "Smart City Integrated Command & Control Center",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 5000000,
    max: 50000000,
    desc: "High-availability municipal command center integrating city CCTV video analytics, automated traffic signal control, SCADA water flow, and emergency response.",
    deliv: ["Unified Command and Control Center software video wall integration", "Automated Number Plate Recognition (ANPR) and traffic anomaly detection", "SCADA telemetry aggregation across city water supply and street lights", "Emergency operating procedures and multi-agency crisis dispatch console"]
  },
  {
    num: 1113,
    title: "Blockchain-Based Land Records Management System",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 1500000,
    max: 10000000,
    desc: "Tamper-proof land registry on a permissioned blockchain recording title deeds, encumbrances, succession mutations, and GIS boundary coordinates.",
    deliv: ["Permissioned blockchain smart contract architecture for land registry", "Sub-registrar office deed registration and biometric signer integration", "GIS parcel boundary geo-coordinate cryptographic anchoring", "Public title verification portal eliminating fraudulent double-selling"]
  },
  {
    num: 1114,
    title: "Digital Birth & Death Registration System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 300000,
    max: 2500000,
    desc: "Official Civil Registration System (CRS) platform connecting institutional hospitals with municipal registrars for instant digital certificate issuance.",
    deliv: ["Hospital birth and death institutional reporting API interface", "Municipal registrar approval and digital signature issuance portal", "QR-code verifiable birth and death certificate generator", "Civil registration statistical reports conforming to Registrar General rules"]
  }
];

console.log('New services to append:', newServicesRaw.length);

const GRADIENTS = [
  'from-[#0B2545] via-[#13315C] to-[#0A1F38]',
  'from-[#0B2545] via-[#0E9E83] to-[#0B2545]',
  'from-[#0A1F38] via-[#0284C7] to-[#0B2545]',
  'from-[#0B2545] via-[#334155] to-[#1E293B]',
  'from-[#0B2545] via-[#D97706] to-[#0B2545]'
];

const ICONS_BY_CAT = {
  ai: '🤖',
  datascience: '📊',
  cybersecurity: '🛡️',
  quantum: '⚛️',
  web3: '⛓️',
  software: '💻',
  academic: '🎓',
  technical: '⚙️',
  business: '💼',
  marketing: '📣',
  legal: '⚖️',
  design: '🎨',
  government: '🏛️',
  other: '✨'
};

const appendedObjects = newServicesRaw.map((s, idx) => {
  const slug = s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const id = `ks-${slug}`;
  const priceUSD = Math.round(s.min / 83);
  const grad = GRADIENTS[(s.num - 1075) % GRADIENTS.length];
  const icon = ICONS_BY_CAT[s.cat] || '⚡';
  
  const minFmt = s.min.toLocaleString('en-IN');
  const maxFmt = s.max.toLocaleString('en-IN');
  const priceRange = `₹${minFmt} - ₹${maxFmt}`;
  const priceStarting = `₹${minFmt}`;

  let daysNum = 5;
  if (s.min <= 1000) daysNum = 2;
  else if (s.min <= 10000) daysNum = 3;
  else if (s.min <= 50000) daysNum = 5;
  else if (s.min <= 200000) daysNum = 10;
  else if (s.min <= 1000000) daysNum = 21;
  else daysNum = 45;

  const audiences = ['all', 'professionals', 'businesses'];
  if (s.cat === 'government') {
    audiences.push('government');
  }
  if (s.cat === 'academic' || s.cat === 'other' || s.cat === 'design') {
    audiences.push('students');
  }

  return {
    id,
    title: s.title,
    slug,
    category: s.cat,
    categoryLabel: s.catLabel,
    shortDescription: s.desc,
    audiences,
    deliveryDays: `${daysNum}d`,
    deliveryDaysNum: daysNum,
    priceStarting,
    priceRange,
    priceINR_Min: s.min,
    priceINR_Max: s.max,
    priceUSD,
    isFeatured: s.num % 15 === 0,
    rating: Number((4.8 + ((s.num % 3) * 0.1)).toFixed(1)),
    totalOrders: 100 + ((s.num * 7) % 250),
    icon,
    gradient: grad,
    coverTag: s.catLabel.toUpperCase(),
    deliverables: s.deliv,
    featuredImage: null
  };
});

const combined = existing.concat(appendedObjects);
console.log('Total services combined count:', combined.length);

const formattedJson = JSON.stringify(combined, null, 2);

const newCode = code.replace(
  /export const ALL_MARKETPLACE_SERVICES: MarketplaceService\[\] = \[[\s\S]*?\];\s*$/,
  `export const ALL_MARKETPLACE_SERVICES: MarketplaceService[] = ${formattedJson};\n`
);

fs.writeFileSync(filePath, newCode, 'utf8');
console.log('Successfully wrote', combined.length, 'services to', filePath);
