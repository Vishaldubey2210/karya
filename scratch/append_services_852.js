const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'lib', 'servicesData.ts');
let code = fs.readFileSync(filePath, 'utf8');

// Ensure 'government' is in category union
if (!code.includes("'government'")) {
  code = code.replace(
    "category: 'ai' | 'datascience' | 'cybersecurity' | 'quantum' | 'web3' | 'software' | 'academic' | 'technical' | 'business' | 'marketing' | 'legal' | 'design' | 'other'",
    "category: 'ai' | 'datascience' | 'cybersecurity' | 'quantum' | 'web3' | 'software' | 'academic' | 'technical' | 'business' | 'marketing' | 'legal' | 'design' | 'government' | 'other'"
  );
}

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

// 109 New Services (744 to 852)
const newServicesRaw = [
  // Page 35 (744 - 760: Creative Crafts & Decor)
  {
    num: 744,
    title: "Mason Jar Decor Projects",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 300,
    max: 3000,
    desc: "Custom handcrafted mason jar art with bespoke tinting, decoupage finishes, fairy light integration, and rustic twine embellishments for homes and event decor.",
    deliv: ["Handcrafted glass mason jars with custom finish", "Weatherproof sealant and protective coating", "Integrated lighting or floral accessories", "Protective bubble packaging and care instructions"]
  },
  {
    num: 745,
    title: "Decorative Bottle Art",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 300,
    max: 3000,
    desc: "Upcycled glass bottle transformation utilizing textured glass paint, acrylic relief designs, decoupage layering, and battery-powered cork illumination.",
    deliv: ["Custom painted decorative art bottle", "Waterproof and scratch-resistant gloss seal", "LED cork light attachment", "Safe gift wrapping and display guide"]
  },
  {
    num: 746,
    title: "Painted Rock Art",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 100,
    max: 1000,
    desc: "Intricately hand-painted river stones featuring mandalas, uplifting typography, miniature landscapes, and wildlife motifs sealed with protective resin.",
    deliv: ["Smooth natural river stone with custom artwork", "Multi-layer acrylic application and fine linework", "UV-resistant outdoor acrylic clear coat", "Presentation pouch and display stand"]
  },
  {
    num: 747,
    title: "Clay Pot Decoration",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 300,
    max: 3000,
    desc: "Terracotta planter customization with vibrant acrylic geometric patterns, mosaic mirror inlays, floral accents, and waterproof internal sealing.",
    deliv: ["Hand-decorated terracotta or ceramic planter", "Internal sealant for drainage and moisture protection", "Hand-painted exterior with weather-shield finish", "Planting guidelines and maintenance instructions"]
  },
  {
    num: 748,
    title: "Wall Art Creation",
    cat: "design",
    catLabel: "Creative & Design",
    min: 500,
    max: 10000,
    desc: "Custom statement wall art pieces utilizing multi-panel canvas, wood relief, mixed media textures, and tailored color schemes to match interior aesthetics.",
    deliv: ["Original hand-created wall art piece", "Custom dimensions and color palette matching", "Hanging hardware and mounting brackets pre-installed", "Authenticity certificate and cleaning instructions"]
  },
  {
    num: 749,
    title: "Canvas Painting Services",
    cat: "design",
    catLabel: "Creative & Design",
    min: 1000,
    max: 20000,
    desc: "Professional stretched canvas artworks including portraits, modern abstracts, traditional heritage scenery, and bespoke architectural landscapes.",
    deliv: ["Premium cotton stretched canvas artwork", "High-grade artist pigment execution", "Protective varnish against moisture and dust", "Crated protective shipping packaging"]
  },
  {
    num: 750,
    title: "Watercolor Art Projects",
    cat: "design",
    catLabel: "Creative & Design",
    min: 500,
    max: 10000,
    desc: "Delicate and expressive watercolor paintings on 300 GSM cold-press archival paper, covering botanical illustrations, landscapes, and custom portraits.",
    deliv: ["Original watercolor painting on 300 GSM acid-free paper", "High-pigment lightfast watercolor paints", "Acid-free archival backing board", "Certificate of originality and framing recommendations"]
  },
  {
    num: 751,
    title: "Acrylic Painting Services",
    cat: "design",
    catLabel: "Creative & Design",
    min: 500,
    max: 10000,
    desc: "Dynamic acrylic artworks crafted with heavy-body pigments, palette knife textures, and vibrant compositions suited for corporate and residential spaces.",
    deliv: ["Original acrylic artwork on canvas or artist board", "Textured impasto or smooth blend technique as requested", "Double coat satin or gloss varnish", "Care guide and framing recommendations"]
  },
  {
    num: 752,
    title: "Oil Painting Services",
    cat: "design",
    catLabel: "Creative & Design",
    min: 1000,
    max: 25000,
    desc: "Classical and contemporary oil paintings executed with traditional layering, rich tonal depth, luminous glazes, and archival grade linen supports.",
    deliv: ["Handcrafted oil painting on archival stretched linen", "Traditional underpainting and glazing layers", "Curated drying and protective dammar varnishing", "Documentation of pigment stability and provenance"]
  },
  {
    num: 753,
    title: "Mixed Media Art Projects",
    cat: "design",
    catLabel: "Creative & Design",
    min: 800,
    max: 15000,
    desc: "Multidimensional collage and texture art combining acrylics, metallic leaf, textiles, ephemera, and sculptural modeling paste on wood panels.",
    deliv: ["Bespoke mixed media piece on cradle wood panel", "Multi-layered textures with metallic or fiber accents", "Deep seal protective topcoat", "Artist statement and display mounting kit"]
  },
  {
    num: 754,
    title: "Framed Flower Art",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 500,
    max: 5000,
    desc: "Botanical artwork crafted from professionally preserved flowers, arranged in minimalist geometric layouts within double-glass floating frames.",
    deliv: ["Preserved real botanical specimen arrangement", "Double-glass floating timber frame", "Anti-fading treatment for floral vibrancy", "Wall hanging hardware and light exposure guide"]
  },
  {
    num: 755,
    title: "Pressed Flower Crafts",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 300,
    max: 3000,
    desc: "Hand-pressed natural flowers and foliage crafted into bespoke bookmarks, phone cases, paperweights, and customized stationery items.",
    deliv: ["Set of customized pressed flower craft pieces", "Archival pressing and resin or laminating encapsulation", "Natural color retention processing", "Gift packaging with botanical species tags"]
  },
  {
    num: 756,
    title: "Dried Flower Arrangements",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 500,
    max: 5000,
    desc: "Long-lasting artisanal dried bouquets and centerpieces combining pampas grass, baby breath, lavender, eucalyptus, and rustic ceramic vases.",
    deliv: ["Custom crafted dried floral bouquet or centerpiece", "Scented or unscented botanical curation", "Ceramic or glass vase container included", "Long-term preservation and dusting recommendations"]
  },
  {
    num: 757,
    title: "Artificial Flower Making",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 300,
    max: 3000,
    desc: "Lifelike handcrafted silk, crepe paper, and foam flowers shaped with organic petal curves, realistic color gradients, and sturdy wired stems.",
    deliv: ["Handcrafted botanical replicas in silk or crepe paper", "Individually wired and taped realistic stems", "Color gradient hand-tinting", "Protective carton packaging for stem integrity"]
  },
  {
    num: 758,
    title: "Wreath Making Services",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 500,
    max: 5000,
    desc: "Artisanal seasonal and celebratory wreaths woven on natural grapevine bases with preserved foliage, burlap ribbons, pinecones, and dried florals.",
    deliv: ["Hand-woven natural wreath base (12 to 24 inch)", "Artisanal foliage and decorative elements securely anchored", "Weather-resistant protective spray", "Hanging loop and seasonal storage box"]
  },
  {
    num: 759,
    title: "Dream Catcher Design",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 300,
    max: 3000,
    desc: "Traditional and bohemian style dream catchers with intricate web weaving, semi-precious beads, natural feathers, and macrame accents.",
    deliv: ["Handcrafted hoop dream catcher with web weave", "Sourced natural feathers and genuine gemstone beads", "Soft cotton or suede hanging trails", "Gift wrapping and symbolic heritage note"]
  },
  {
    num: 760,
    title: "Wind Chime Making",
    cat: "other",
    catLabel: "Handmade Crafts & Specialized",
    min: 300,
    max: 3000,
    desc: "Melodic outdoor wind chimes crafted from tuned aluminum pipes, bamboo segments, sea glass, and handcrafted ceramic clappers.",
    deliv: ["Tuned wind chime assembly with balanced clapper", "Weatherproof outdoor nylon suspension cord", "Rust-resistant mounting ring and wind sail", "Harmonic tuning verification and suspension instructions"]
  },

  // SECTION N: GOVERNMENT & PUBLIC SECTOR (761 - 820)
  {
    num: 761,
    title: "Government Portal Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 5000000,
    desc: "End-to-end development of secure, scalable, and GIGW-compliant government citizen service portals with multi-lingual support and WCAG 2.1 accessibility.",
    deliv: ["GIGW compliant responsive portal architecture", "Multi-language citizen service modules (English + Indic)", "WCAG 2.1 AA accessibility audit certification", "NIC and STQC security compliance documentation"]
  },
  {
    num: 762,
    title: "e-Governance Platform Design",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 10000000,
    desc: "Enterprise architecture design for public administration platforms featuring automated service workflows, role-based access, and departmental dashboards.",
    deliv: ["Comprehensive e-Governance workflow architecture", "Role-based departmental access and audit control matrix", "Citizen identity and verification API integrations", "Disaster recovery and high-availability infrastructure blueprint"]
  },
  {
    num: 763,
    title: "Digital India Initiative Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 5000000,
    desc: "Strategic technical implementation for national digital initiatives including DigiLocker, Aadhaar authentication, UPI disbursements, and UMANG integration.",
    deliv: ["India Stack integration protocols (Aadhaar, DigiLocker, UPI)", "End-to-end data encryption and compliance workflows", "Pilot rollout milestones and deployment scripts", "User training manuals and administrative SOPs"]
  },
  {
    num: 764,
    title: "Smart City Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 5000000,
    max: 50000000,
    desc: "Integrated Command and Control Center (ICCC) software design, IoT sensor telemetry aggregation, intelligent traffic analytics, and municipal utility monitoring.",
    deliv: ["ICCC software module architecture and telemetry ingestion", "Smart sensor and camera edge computing integrations", "Real-time emergency dispatch and incident response dashboard", "Vendor agnostic interoperability and data governance framework"]
  },
  {
    num: 765,
    title: "Municipal Website Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 200000,
    max: 1500000,
    desc: "Official municipal corporation websites enabling online property tax payments, birth/death certificate applications, civic grievance logging, and tender notices.",
    deliv: ["Online civic service application and payment gateway integration", "Public notice board and e-Tendering repository", "Grievance tracking and SMS notification system", "Staff training and content management manual"]
  },
  {
    num: 766,
    title: "State Government Portal Design",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 8000000,
    desc: "Centralized state department platforms with inter-departmental data exchange, public welfare scheme tracking, and executive cabinet dashboards.",
    deliv: ["State-level portal UI/UX architecture and UI components", "Inter-departmental service bus integration architecture", "Cabinet review analytics and KPI tracker dashboard", "Load testing report and security audit remediation"]
  },
  {
    num: 767,
    title: "Central Government Portal Design",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 2500000,
    max: 20000000,
    desc: "High-concurrency central ministry portals built for millions of daily citizen hits, federal compliance standards, national repositories, and policy publications.",
    deliv: ["National ministry portal design system and codebase", "Multi-region geo-redundant cloud deployment plan", "Strict security hardening and CERT-In compliance documentation", "Automated bilingual translation pipeline"]
  },
  {
    num: 768,
    title: "District Administration Portal",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 300000,
    max: 2500000,
    desc: "District magistrate and collectorate official web applications for local administrative announcements, disaster alerts, revenue records, and block-level monitoring.",
    deliv: ["District administration CMS with role-based publisher rights", "Emergency public broadcast and SMS dispatch system", "Revenue land record verification interface", "User manual and administrator onboarding handbook"]
  },
  {
    num: 769,
    title: "Panchayat Darpan Portal",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 100000,
    max: 1000000,
    desc: "Grassroots rural governance platforms tracking Gram Panchayat funds, asset registers, village development resolutions, and beneficiary welfare disbursals.",
    deliv: ["Panchayat development project ledger and asset mapping", "Fund utilization tracking and public expenditure transparency modules", "Mobile responsive interface for rural bandwidth environments", "Offline data synchronization support"]
  },
  {
    num: 770,
    title: "eOffice Implementation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 5000000,
    desc: "Government office automation converting physical file movements into paperless electronic file tracking, digital signatures, and automated dispatch workflows.",
    deliv: ["eFile movement and electronic processing system workflow", "Digital Signature Certificate (DSC) and eSign integration", "Records management and archiving lifecycle automation", "Departmental staff change management and hands-on training"]
  },
  {
    num: 771,
    title: "e-Transport System Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 8000000,
    desc: "State transport department portals integrating driver licensing, vehicle registration, automated fitness test bookings, and online fine clearance.",
    deliv: ["Online Vahan and Sarathi compliant API workflows", "Automated RTO appointment and token management system", "Electronic fee collection and receipt generation engine", "Mobile inspection portal for transport enforcement officers"]
  },
  {
    num: 772,
    title: "e-Visa Platform Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 2500000,
    max: 20000000,
    desc: "International electronic visa processing application featuring biometric document uploads, embassy officer review consoles, and real-time immigration clearance.",
    deliv: ["Multi-lingual global citizen visa application pipeline", "Automated passport OCR and document validity verification", "Consular review and automated approval dispatch module", "Secure border control immigration checkpoint API"]
  },
  {
    num: 773,
    title: "e-Passport System Design",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 5000000,
    max: 50000000,
    desc: "Secure biometric e-Passport issuance infrastructure integrating RFID chip encoding, ICAO Public Key Directory standards, and police verification dispatch.",
    deliv: ["ICAO 9303 compliant biometric chip data schema", "Automated police verification tracking portal", "Passport Seva Kendra appointment scheduling engine", "End-to-end cryptographic key management architecture"]
  },
  {
    num: 774,
    title: "Smart PDS System Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 7500000,
    desc: "Public Distribution System automation connecting fair price shops with biometric point-of-sale machines, grain allocation quotas, and real-time stock registers.",
    deliv: ["Centralized grain allocation and supply chain tracking database", "Point of Sale (PoS) biometric authentication bridge", "Beneficiary ration quota entitlement ledger", "Automated leak detection and grievance alert system"]
  },
  {
    num: 775,
    title: "IFMS Implementation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 2500000,
    max: 20000000,
    desc: "Integrated Financial Management System for government treasuries, managing budget allocations, bill processing, electronic payments, and pension disbursals.",
    deliv: ["Treasury billing and automated voucher clearance pipeline", "Real-time state budget allocation and expenditure ledger", "Direct Benefit Transfer (DBT) payment gateway integration", "Comprehensive financial audit trail and CAG compliance reporting"]
  },
  {
    num: 776,
    title: "Budget Management System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 7500000,
    desc: "Public sector financial planning software enabling departmental budget estimations, revised estimates, sanction orders, and real-time fiscal deficit tracking.",
    deliv: ["Departmental budget demand compilation software", "Sanction order generation and electronic tracking", "Fiscal deficit and revenue performance analytical dashboard", "Annual budget book automated publishing module"]
  },
  {
    num: 777,
    title: "Child Tracking System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 3000000,
    desc: "State child health and education monitoring platform tracking immunization schedules, school enrollment, mid-day meal nutrition, and dropout prevention.",
    deliv: ["Unique child ID creation and health record registry", "Immunization milestone alerting and SMS dispatch to parents", "School attendance and mid-day meal monitoring dashboard", "Child welfare committee case management workflow"]
  },
  {
    num: 778,
    title: "Pregnancy Tracking System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 3000000,
    desc: "Maternal healthcare tracking application connecting ANM field workers with hospital delivery wards, antenatal care schedules, and institutional birth incentives.",
    deliv: ["Maternal and child health tracking mobile application", "Antenatal checkup schedule tracking and high-risk case flagging", "Institutional delivery incentive disbursement module", "Block and district level maternal health KPI dashboard"]
  },
  {
    num: 779,
    title: "Health Services Management System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 8000000,
    desc: "Public hospital network software tracking drug inventory, bed availability, outpatient queues, medical staff duty rosters, and ambulance telemetry.",
    deliv: ["Government hospital OPD registration and queue management", "Essential drug list stock monitoring and refill alerts", "Emergency bed and ICU availability public tracker", "108 ambulance dispatch and GPS tracking console"]
  },
  {
    num: 780,
    title: "Social Security Pension System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 6000000,
    desc: "Automated pension management platform handling old age, widow, and disability pensions with Aadhaar verification, life certificate verification, and DBT disbursals.",
    deliv: ["Online pension application and socio-economic verification workflow", "Digital Life Certificate (Jeevan Pramaan) API integration", "Monthly DBT payment file generation and bank reconciliation", "Deceased beneficiary automated de-duplication system"]
  },
  {
    num: 781,
    title: "NREGAsoft Implementation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "Rural employment guarantee management platform integrating job card issuance, work demand capture, muster roll verification, and wage compensation calculations.",
    deliv: ["Job card registration and digitized e-Muster roll processing", "Geo-tagged photo upload and asset verification system", "Wage calculation engine with PFMS payment interface", "Public social audit documentation and report generator"]
  },
  {
    num: 782,
    title: "eWayBill System Integration",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 8000000,
    desc: "Commercial tax department integration facilitating automated electronic waybill generation, RFID toll tag verification, and mobile transit tax checks.",
    deliv: ["High-throughput e-Way Bill generation API interface", "RFID toll plaza vehicle transit matching module", "Mobile tax enforcement officer inspection tablet app", "Tax evasion anomaly detection and alert system"]
  },
  {
    num: 783,
    title: "Government eMail Setup",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 200000,
    max: 1500000,
    desc: "Deployment of hardened official email services for government departments with custom domain setup, 2FA, data sovereignty compliance, and anti-phishing protection.",
    deliv: ["Official government domain mail server configuration", "Two-factor authentication and token based login integration", "Data retention and sovereign archiving policy compliance", "Email client setup and end-user cybersecurity training"]
  },
  {
    num: 784,
    title: "Project Monitoring Group Portal",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "Mega-infrastructure project resolution platform tracking inter-ministerial bottlenecks, regulatory clearances, environmental permits, and milestone timelines.",
    deliv: ["Major infrastructure project milestone tracking database", "Inter-ministerial bottleneck logging and escalation workflows", "Cabinet secretary review dashboard and automated briefing reports", "Document repository for statutory permits and clearances"]
  },
  {
    num: 785,
    title: "e-Nivesh Monitor Platform",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 3500000,
    desc: "Government disinvestment and public asset monetization tracking console providing valuation analytics, bidding timelines, and regulatory milestone progress.",
    deliv: ["Public sector enterprise asset inventory register", "Disinvestment milestone timeline and stakeholder console", "Automated financial valuation and compliance check engine", "Investor engagement documentation and data room setup"]
  },
  {
    num: 786,
    title: "Single Window Clearance System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 7500000,
    desc: "Ease of Doing Business single window investor portal consolidating industrial land allocation, power/water connections, pollution NOCs, and municipal permits.",
    deliv: ["Common Application Form (CAF) engine across 30+ departments", "Composite clearance issuance with digitally signed certificates", "Statutory timeline breach auto-escalation system", "Investor grievance redressal and feedback console"]
  },

  // Page 37 (787 - 809: Public Sector Infra, Policy & Administration)
  {
    num: 787,
    title: "National Knowledge Network Setup",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 5000000,
    max: 50000000,
    desc: "High-speed multi-gigabit research network architecture connecting academic institutions, national laboratories, supercomputing centers, and defense research hubs.",
    deliv: ["Multi-gigabit optical fiber backbone network architecture", "Quality of Service (QoS) and traffic shaping protocols", "Secure research cloud interconnect and federated access", "24/7 Network Operations Center (NOC) management SOPs"]
  },
  {
    num: 788,
    title: "Government Cloud Services",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 1000000,
    max: 10000000,
    desc: "MeitY-empanelled sovereign cloud infrastructure provisioning, containerized public workload deployment, multi-tenant isolation, and data localization audit.",
    deliv: ["Sovereign cloud infrastructure architecture and VPC setup", "Data localization and compliance verification report", "Automated container deployment and microservices scaling", "Disaster recovery failover plan and backup validation"]
  },
  {
    num: 789,
    title: "Digital Public Infrastructure",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 2500000,
    max: 20000000,
    desc: "Foundational digital public goods architecture enabling population-scale identity, digital payments, consent-driven data exchange, and open protocol commerce.",
    deliv: ["Open API specifications for public digital goods", "Decentralized consent manager and data exchange protocol", "Scalability benchmark report for million-concurrency loads", "Open source governance and developer documentation"]
  },
  {
    num: 790,
    title: "Ration Mitra Portal & App",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 300000,
    max: 2000000,
    desc: "Citizen-facing mobile app and web platform for food security beneficiaries to check ration quotas, locate nearest fair price shops, and lodge service complaints.",
    deliv: ["Bilingual Android and iOS citizen ration app", "Real-time stock balance and nearest shop geo-locator", "One Nation One Ration Card portability transaction tracker", "In-app civic feedback and grievance registration portal"]
  },
  {
    num: 791,
    title: "Policy Research Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "In-depth public policy research investigations synthesizing global best practices, empirical socioeconomic data, and actionable statutory recommendations.",
    deliv: ["Exhaustive policy research white paper (40 to 80 pages)", "Comparative international regulatory benchmarking", "Empirical data analysis with visualizations and citations", "Executive briefing deck for senior bureaucrats"]
  },
  {
    num: 792,
    title: "Public Policy Analysis",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Rigorous analytical evaluation of existing government policies, cost-benefit modeling, unintended consequence analysis, and targeted optimization strategies.",
    deliv: ["Cost-benefit economic policy model", "Stakeholder incentive and behavioral impact analysis", "Gap assessment and policy leakage evaluation report", "Strategic revision roadmap with performance indicators"]
  },
  {
    num: 793,
    title: "Legislative Impact Assessment",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Pre-legislative and post-legislative evaluation examining budgetary burdens, judicial workload consequences, citizen compliance requirements, and regulatory efficacy.",
    deliv: ["Comprehensive legislative impact assessment report", "Judicial and administrative enforcement cost estimate", "Citizen compliance burden and regulatory cost index", "Draft statutory modification recommendations"]
  },
  {
    num: 794,
    title: "Regulatory Impact Assessment",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Structured evaluation of proposed statutory regulations on market competition, business innovation, compliance costs, and overall public welfare outcomes.",
    deliv: ["Formal Regulatory Impact Assessment (RIA) document", "Market competitiveness and SME burden assessment", "Alternative non-regulatory intervention analysis", "Public consultation summary matrix"]
  },
  {
    num: 795,
    title: "Socio-Economic Impact Studies",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Field-grounded empirical studies assessing how public infrastructure projects and development policies affect local community income, employment, and quality of life.",
    deliv: ["Field research methodology and survey sampling framework", "Household economic baseline vs endline comparative data", "Gender and marginalized community impact findings", "Actionable community rehabilitation and welfare matrix"]
  },
  {
    num: 796,
    title: "Environmental Impact Assessment",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Statutory environmental impact analysis covering air, water, soil, ecological biodiversity, and local community health for industrial and urban projects.",
    deliv: ["Comprehensive Environmental Impact Assessment (EIA) study", "Baseline environmental quality data across air, water, and soil", "Environmental Management Plan (EMP) with mitigation steps", "Public hearing presentation and compliance documentation"]
  },
  {
    num: 797,
    title: "Social Impact Assessment",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Rigorous statutory social impact assessments evaluating land acquisition implications, resettlement requirements, indigenous rights, and cultural heritage protection.",
    deliv: ["Social Impact Assessment (SIA) statutory draft", "Livelihood displacement and resettlement framework", "Public hearing documentation and stakeholder feedback report", "Mitigation budget and monitoring roadmap"]
  },
  {
    num: 798,
    title: "Health Impact Assessment",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 40000,
    max: 400000,
    desc: "Public health risk evaluation evaluating the epidemiological and disease burden consequences of industrial setups, urban master plans, and public welfare programs.",
    deliv: ["Epidemiological baseline and health risk matrix", "Vulnerable population exposure assessment", "Preventive public health interventions recommendation", "Longitudinal health monitoring protocol"]
  },
  {
    num: 799,
    title: "Government Scheme Evaluation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Independent third-party evaluation of central and state welfare schemes assessing fund utilization, beneficiary identification accuracy, and tangible outcome realization.",
    deliv: ["Third-party scheme evaluation study with field sampling", "Direct Beneficiary Transfer (DBT) verification analysis", "Fund flow leakage and bottleneck identification", "Policy reform recommendations for scheme scaling"]
  },
  {
    num: 800,
    title: "Program Evaluation Studies",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 40000,
    max: 400000,
    desc: "Rigorous programmatic outcome evaluation using Randomized Control Trials (RCT), difference-in-differences, and quasi-experimental econometric models.",
    deliv: ["Econometric program impact evaluation model", "Quasi-experimental control vs treatment group analysis", "Statistical significance and attribution findings", "Executive slide deck and operational brief"]
  },
  {
    num: 801,
    title: "Policy Brief Writing",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 10000,
    max: 75000,
    desc: "Concise, actionable, and data-driven 4 to 8 page executive policy briefs written for ministers, lawmakers, and department secretaries to accelerate decision making.",
    deliv: ["High-impact 4 to 8 page executive policy brief", "Infographics and key policy data visualizations", "Strategic action matrix with timeline and budget implications", "Talking points and Q&A primer for senior leadership"]
  },
  {
    num: 802,
    title: "White Papers for Government",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Authoritative government white papers addressing strategic emerging technologies, energy transition, industrial policy, and fiscal federalism.",
    deliv: ["Authoritative government white paper (25 to 50 pages)", "Exhaustive national and global case study comparisons", "Multi-stakeholder consultation synthesis", "Statutory draft outline for future executive notifications"]
  },
  {
    num: 803,
    title: "Consultation Papers Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 20000,
    max: 150000,
    desc: "Public discussion and stakeholder consultation papers developed for regulatory bodies containing structured questionnaire frameworks and problem formulations.",
    deliv: ["Structured consultation paper document for public gazette", "Framed issues for consultation with stakeholder questions", "Regulatory background and international precedent summary", "Public feedback compilation template and scoring schema"]
  },
  {
    num: 804,
    title: "Parliamentary Research Support",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Expert research assistance for Members of Parliament and legislators, preparing star questions, zero-hour interventions, private member bills, and committee briefs.",
    deliv: ["Targeted parliamentary question drafts (Starred/Unstarred)", "Zero-hour debate intervention briefs with supporting facts", "Private Member Bill research framework and statutory notes", "Standing Committee background brief and comparative data"]
  },
  {
    num: 805,
    title: "Legislative Drafting Support",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Specialized statutory drafting assistance for primary acts, subordinate rules, regulations, statutory orders, and official gazette notifications.",
    deliv: ["Complete bill draft with long title, sections, and definitions", "Statement of Objects and Reasons and Financial Memorandum", "Subordinate rule-making powers and delegation clauses", "Legal vetting report against constitutional provisions"]
  },
  {
    num: 806,
    title: "Right to Information (RTI) Support",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 2000,
    max: 15000,
    desc: "Assistance with drafting precise, legally compliant Right to Information (RTI) applications, first appeals, and second appeals before Information Commissions.",
    deliv: ["Legally structured RTI application with specific question queries", "First appeal drafting with grounds of non-compliance or delay", "Second appeal petition for Central or State Information Commission", "Statutory timeline guidance and fee payment procedural notes"]
  },
  {
    num: 807,
    title: "Public Grievance Redressal System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "Integrated public grievance management platform with CPGRAMS alignment, automated ticket routing, escalation hierarchies, and citizen satisfaction tracking.",
    deliv: ["Multi-channel grievance intake portal (web, mobile, call center)", "Automated routing rules across department levels and officers", "SLA tracking with auto-escalation for unresolved complaints", "Analytics dashboard on recurring grievance root causes"]
  },
  {
    num: 808,
    title: "Citizen Charter Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 10000,
    max: 75000,
    desc: "Formulation and review of official departmental Citizen Charters defining service delivery commitments, timeframes, officer accountability, and grievance processes.",
    deliv: ["Comprehensive Citizen Charter document with clear service SLAs", "Designated public delivery officer directory and contact matrix", "Citizen entitlement and statutory document checklist", "Monitoring mechanism and periodic audit framework"]
  },
  {
    num: 809,
    title: "Service Delivery Standards",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 15000,
    max: 100000,
    desc: "Sevottam compliant public service delivery benchmark design establishing quality management systems, officer performance metrics, and customer service standards.",
    deliv: ["Sevottam standard implementation roadmap and criteria", "Departmental service delivery manual and benchmark SOPs", "Internal audit checklist and compliance scoring rubric", "Public satisfaction survey toolkit and quarterly review template"]
  },

  // Page 38 (810 - 829: Public Consultation, Infra Planning & Healthcare Intro)
  {
    num: 810,
    title: "Citizen Satisfaction Surveys",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Large-scale representative citizen satisfaction polling across civic utilities, transport, education, and healthcare using scientific sampling methodologies.",
    deliv: ["Scientifically validated survey instrument and sampling design", "Field survey administration and mobile data collection QA", "Statistical satisfaction index analysis across demographics", "Prioritized civic improvement recommendations report"]
  },
  {
    num: 811,
    title: "Public Consultation Facilitation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Professional design and moderation of public town halls, civic stakeholder hearings, and digital consultation platforms for urban infrastructure projects.",
    deliv: ["Stakeholder mapping and consultation agenda design", "Facilitation protocol and interactive feedback recording kit", "Public consultation summary report with dissenting perspectives", "Media briefing statement and transparency documentation"]
  },
  {
    num: 812,
    title: "Stakeholder Engagement Services",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 20000,
    max: 150000,
    desc: "Structured engagement strategies for public sector projects connecting trade unions, resident welfare associations, NGOs, and industry chambers.",
    deliv: ["Stakeholder influence and interest matrix mapping", "Custom communication and engagement strategy blueprint", "Bilateral consultation interview transcripts and synthesis", "Ongoing consensus-building and conflict resolution roadmap"]
  },
  {
    num: 813,
    title: "Participatory Planning Support",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Methodological support for participatory community budgeting and village level master planning, ensuring marginalized voices shape resource allocations.",
    deliv: ["Participatory planning toolkits and community workshop guides", "Citizen prioritized project lists and resource allocation models", "Ward and village level development plan documentation", "Monitoring committee establishment and training guide"]
  },
  {
    num: 814,
    title: "Decentralized Planning Support",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 20000,
    max: 150000,
    desc: "Technical planning support for District Planning Committees (DPC) and local bodies to synthesize rural and urban development aspirations into unified plans.",
    deliv: ["District Planning Committee integrated master plan outline", "Spatial data integration and local asset GIS mapping guide", "Inter-tier local government coordination framework", "Performance tracking indicators and annual plan documentation"]
  },
  {
    num: 815,
    title: "Infrastructure Project Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Detailed Project Reports (DPR) for public infrastructure schemes covering engineering feasibility, economic rate of return, capital outlay, and operational models.",
    deliv: ["Comprehensive Detailed Project Report (DPR) with technical drawings", "Financial modeling including NPV, IRR, and payback projections", "Statutory clearance roadmap (Forest, Wildlife, CRZ)", "Public-Private Partnership (PPP) concession structuring options"]
  },
  {
    num: 816,
    title: "Road Development Project Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 250000,
    desc: "Highways and rural road DPR preparation with traffic volume counts, pavement design, geometric alignment, toll viability studies, and safety audits.",
    deliv: ["IRC compliant highway alignment and pavement design", "Traffic volume projection and toll revenue forecasting model", "Land acquisition schedule and utility relocation plan", "Road safety audit report and bill of quantities (BOQ)"]
  },
  {
    num: 817,
    title: "Railway Development Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Feasibility and project reports for rail line doubling, station redevelopments, dedicated freight corridors, and multi-modal transit logistics hubs.",
    deliv: ["Railway alignment survey and track capacity utilization report", "Station passenger amenities and commercial monetization plan", "Signaling, electrification, and rolling stock requirement outline", "Capital cost estimations and funding structure models"]
  },
  {
    num: 818,
    title: "Airport Development Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 75000,
    max: 800000,
    desc: "Technical feasibility, master planning, and economic reports for greenfield and brownfield regional airports under the UDAN civil aviation initiative.",
    deliv: ["ICAO and DGCA compliant runway and apron master plan", "Air traffic passenger and cargo volume demand forecast", "Obstacle Limitation Surfaces (OLS) survey review", "Terminal building architectural concept and cost estimation"]
  },
  {
    num: 819,
    title: "Port Development Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 75000,
    max: 800000,
    desc: "Maritime infrastructure studies covering port traffic forecasting, berth capacity, dredging engineering, hinterland rail/road connectivity, and cargo handling.",
    deliv: ["Maritime port techno-economic feasibility study", "Hinterland cargo connectivity and traffic forecast model", "Berth layout, breakwater, and capital dredging estimates", "Coastal Regulation Zone (CRZ) clearance documentation"]
  },
  {
    num: 820,
    title: "Urban Development Plans",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Comprehensive city master plans, zoning regulations, transit-oriented development (TOD) blueprints, and municipal drainage and water resilience strategies.",
    deliv: ["20-year urban master plan and land use zoning maps", "Transit-Oriented Development (TOD) corridor design", "Urban flood risk mitigation and drainage master plan", "Building bye-laws revision and municipal enforcement guide"]
  },

  // SECTION O: HEALTHCARE & MEDICAL PROJECTS (821 - 852)
  {
    num: 821,
    title: "Hospital Project Reports",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Detailed Project Reports (DPR) for multispecialty and super-specialty hospitals covering catchment demographics, clinical service mix, and ROI forecasts.",
    deliv: ["Comprehensive hospital DPR with bed capacity planning", "Departmental clinical service mix and operational plan", "Capital expenditure (CAPEX) and OPEX financial model", "NABH and statutory accreditation readiness checklist"]
  },
  {
    num: 822,
    title: "Healthcare Facility Planning",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 50000,
    max: 500000,
    desc: "Architectural and functional healthcare space planning optimizing infection control, patient flow, OT zoning, ICU nurse lines, and emergency triage access.",
    deliv: ["AERB and NABH compliant clinical space layout drawings", "Infection control zoning (Sterile, Clean, Protective zones)", "Medical gas pipeline system (MGPS) load and routing design", "Patient and biomedical waste circulation flow charts"]
  },
  {
    num: 823,
    title: "Medical Equipment Procurement Plans",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Strategic clinical technology procurement roadmaps with technical specifications, vendor comparison matrices, life-cycle cost analysis, and AMC terms.",
    deliv: ["Equipment technical specifications and clinical tender terms", "Vendor technical and commercial evaluation matrix", "Total Cost of Ownership (TCO) and warranty/AMC lifecycle model", "Equipment installation, testing, and commissioning protocol"]
  },
  {
    num: 824,
    title: "Healthcare IT Systems",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 100000,
    max: 1000000,
    desc: "Enterprise healthcare IT architectures incorporating PACS medical imaging servers, laboratory information systems (LIS), and HL7/FHIR interoperability.",
    deliv: ["HL7 / FHIR compliant clinical IT architecture", "PACS / DICOM imaging server integration protocol", "Laboratory Information System (LIS) automated analyzer bridge", "Clinical data privacy compliance report (HIPAA/DISHA)"]
  },
  {
    num: 825,
    title: "Hospital Management System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 100000,
    max: 1500000,
    desc: "Full-scale Hospital Management Information System (HMIS) with patient registration, IPD/OPD billing, pharmacy inventory, OT scheduling, and nursing consoles.",
    deliv: ["Modular web/cloud HMIS with role-based clinical access", "Integrated IPD/OPD billing and TPA insurance claim module", "In-patient bed management and nursing station console", "Pharmacy inventory and automated prescription tracking"]
  },
  {
    num: 826,
    title: "Electronic Health Records System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 75000,
    max: 1000000,
    desc: "Secure, interoperable Electronic Health Records (EHR) software compliant with Ayushman Bharat Digital Mission (ABDM) and SNOMED-CT clinical coding.",
    deliv: ["ABDM compliant Ayushman Bharat Health Account (ABHA) integration", "SNOMED-CT and ICD-10 diagnostic coding support", "Encrypted longitudinal patient health record timeline", "Patient mobile consent artifact and record access portal"]
  },
  {
    num: 827,
    title: "Telemedicine Platform Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 150000,
    max: 1500000,
    desc: "End-to-end telemedicine applications featuring WebRTC encrypted video consultations, digital prescription writing, payment processing, and EHR integration.",
    deliv: ["HIPAA-compliant WebRTC video and chat consultation module", "Doctor digital signature prescription pad generator", "Appointment calendar sync and automated SMS reminders", "Patient vitals monitoring and laboratory report upload tool"]
  },
  {
    num: 828,
    title: "Health Insurance Documentation",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 10000,
    max: 75000,
    desc: "Specialized documentation support for hospital TPA empanelements, cashless claim dispute rebuttals, policy schedule audits, and regulatory IRDAI compliance.",
    deliv: ["TPA empanelment dossier and credentialing documentation", "Cashless claim dispute appeal and medical necessity rebuttal drafts", "Hospital tariff schedule and cashless package documentation", "IRDAI regulatory compliance and medical record audit checklist"]
  },
  {
    num: 829,
    title: "Medical Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 150000,
    desc: "Comprehensive research support for institutional clinical research projects, medical cohort studies, data extraction, and publication-ready reporting.",
    deliv: ["Institutional Review Board (IRB) ethics protocol submission", "Standardized clinical data extraction and Case Report Form (CRF)", "Multivariate statistical analysis and survival curves", "Publication-ready manuscript formatted for indexed medical journals"]
  },

  // Page 39 (830 - 852: Clinical Trials, Public Health, Theses, Omics)
  {
    num: 830,
    title: "Clinical Trial Management",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 50000,
    max: 500000,
    desc: "End-to-end clinical trial support including Good Clinical Practice (GCP) protocol design, patient informed consent forms, pharmacovigilance, and monitoring.",
    deliv: ["ICH-GCP compliant clinical trial protocol and investigator brochure", "Informed Consent Document (ICD) and participant information sheets", "Electronic Data Capture (EDC) setup and validation", "Serious Adverse Event (SAE) reporting and safety monitoring SOPs"]
  },
  {
    num: 831,
    title: "Public Health Program Design",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Strategic public health program formulation targeting non-communicable diseases, maternal mortality reduction, vaccination drives, and sanitation.",
    deliv: ["Evidence-based public health program framework", "Logframe matrix with verifiable indicators and milestones", "Community health worker training curriculum and SOPs", "Monitoring and evaluation (M&E) dashboard design"]
  },
  {
    num: 832,
    title: "Disease Surveillance Systems",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 50000,
    max: 500000,
    desc: "Real-time epidemiological disease surveillance platform tracking disease outbreaks, laboratory confirmations, syndromic surveillance, and contagion spread.",
    deliv: ["Syndromic and laboratory-confirmed disease reporting portal", "Geographic Information System (GIS) outbreak heatmaps", "Automated anomaly detection for disease outbreak early warning", "Integrated Disease Surveillance Programme (IDSP) compliance exports"]
  },
  {
    num: 833,
    title: "Health Awareness Campaigns",
    cat: "marketing",
    catLabel: "Marketing & Media",
    min: 15000,
    max: 100000,
    desc: "Comprehensive public health communication campaigns across social media, community radio, posters, and vernacular materials for preventative health.",
    deliv: ["Multi-channel health communication strategy and content calendar", "Vernacular educational infographics and social media creatives", "Doctor-reviewed preventive health fact sheets and FAQs", "Community outreach and volunteer engagement guide"]
  },
  {
    num: 834,
    title: "Nutrition Program Development",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Design and evaluation of community nutrition interventions targeting stunting, wasting, anemia reduction, and POSHAN Abhiyaan alignment.",
    deliv: ["Dietary diversity and nutrient gap assessment model", "Locally sourced fortified food formulation and recipe matrix", "Nutrition counseling manual for Anganwadi workers", "Impact monitoring toolkit with anthropometric tracking"]
  },
  {
    num: 835,
    title: "Mental Health Program Design",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Community and institutional mental health program frameworks covering tele-counseling protocols, psychological first aid, crisis intervention, and anti-stigma campaigns.",
    deliv: ["Stepped-care mental health service delivery model", "Psychological First Aid (PFA) training module for first responders", "Standardized clinical screening tools (PHQ-9, GAD-7) integration", "Tele-mental health helpline protocol and escalation SOPs"]
  },
  {
    num: 836,
    title: "Maternity Health Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Specialized maternal wellness programs focused on institutional delivery promotion, respectful maternity care, perinatal mental health, and postnatal tracking.",
    deliv: ["Comprehensive maternity healthcare continuum protocol", "High-risk pregnancy identification and referral pathway", "Postpartum care and lactation counseling framework", "Maternal death surveillance and response (MDSR) audit tool"]
  },
  {
    num: 837,
    title: "Child Health Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Early childhood development and pediatric health programs covering newborn care, developmental milestone screening, pediatric nutrition, and early disease detection.",
    deliv: ["Rashtriya Bal Swasthya Karyakram (RBSK) screening workflow", "Early childhood development milestone assessment guide", "Pediatric immunization tracking and catch-up schedule tool", "Childhood illness integrated management (IMNCI) guidelines"]
  },
  {
    num: 838,
    title: "Elderly Care Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Geriatric healthcare program frameworks incorporating chronic disease management, fall prevention, cognitive health monitoring, and palliative home nursing.",
    deliv: ["Comprehensive geriatric assessment (CGA) clinical tool", "Home-based palliative care protocols and caregiver training", "Fall risk evaluation and home modification safety checklist", "Elderly mental health and dementia support network design"]
  },
  {
    num: 839,
    title: "Disability Support Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Inclusive disability welfare programs covering assistive technology access, accessible infrastructure audits, vocational rehabilitation, and UDID facilitation.",
    deliv: ["RPwD Act 2016 compliant accessibility audit protocol", "Assistive device requirement and procurement guidelines", "Vocational skill training and supported employment framework", "Unique Disability ID (UDID) registration assistance workflow"]
  },
  {
    num: 840,
    title: "Rehabilitation Program Design",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Clinical and physical rehabilitation programs for post-surgical, stroke recovery, neurological trauma, and musculoskeletal physical therapy patients.",
    deliv: ["Multidisciplinary rehabilitation care pathway protocol", "Functional Independence Measure (FIM) progress tracking tool", "Home exercise regimen and patient education manual", "Occupational therapy adaptation recommendations"]
  },
  {
    num: 841,
    title: "Clinical Research Paper Writing",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Expert academic medical writing for clinical original articles, observational case studies, and systematic reviews conforming strictly to ICMJE guidelines.",
    deliv: ["ICMJE compliant clinical research manuscript (STROBE/CONSORT)", "High-resolution statistical figures and medical data tables", "Target journal selection and submission cover letter", "Peer review response letter and revision support"]
  },
  {
    num: 842,
    title: "Medical Thesis Writing",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 100000,
    desc: "Comprehensive guidance for MD, MS, DM, MCh, and DNB medical theses covering ethical clearance, methodology, patient follow-up data, and statistical analysis.",
    deliv: ["Complete medical thesis chapters conforming to university guidelines", "Institutional ethics committee (IEC) protocol and patient consent forms", "SPSS statistical analysis with Kaplan-Meier and logistic regressions", "Viva voce defense slide deck and mock question preparation"]
  },
  {
    num: 843,
    title: "Nursing Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 8000,
    max: 50000,
    desc: "Academic nursing project support for BSc, MSc, and PhD nursing candidates covering patient care quality, nursing interventions, and clinical audits.",
    deliv: ["Structured nursing research dissertation or project report", "Nursing intervention assessment and clinical audit checklist", "Descriptive and inferential statistical analysis", "Plagiarism check report and reference formatting (APA/Vancouver)"]
  },
  {
    num: 844,
    title: "Pharmacy Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 8000,
    max: 50000,
    desc: "Academic and industrial project support for B.Pharm, M.Pharm, and Pharm.D scholars in drug formulation, dissolution profiling, and pharmacology testing.",
    deliv: ["Comprehensive pharmacy research project thesis", "Analytical validation data (HPLC, UV-Vis, FTIR interpretation)", "In vitro dissolution profiling and kinetic modeling charts", "Pharmacopoeia compliant testing methodology write-up"]
  },
  {
    num: 845,
    title: "Dental Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 8000,
    max: 50000,
    desc: "Research project assistance for BDS and MDS dental postgraduates in orthodontics, periodontics, endodontics, oral surgery, and dental biomaterials.",
    deliv: ["Complete dental postgraduate dissertation and clinical case series", "Dental radiograph and clinical photography documentation guide", "Microbiological or biomaterial tensile strength statistical analysis", "Journal publication abstract and manuscript formatting"]
  },
  {
    num: 846,
    title: "Epidemiology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Epidemiological study design and analysis covering disease incidence, prevalence surveys, relative risk and odds ratio modeling, and population health trends.",
    deliv: ["Epidemiological study protocol (Cohort, Case-Control, Cross-Sectional)", "Sample size calculation and power analysis documentation", "Risk ratio, Odds ratio, and Poisson regression analysis", "Epidemiological report with spatial disease distribution maps"]
  },
  {
    num: 847,
    title: "Pharmacology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Research assistance for in vivo and in vitro pharmacological investigations, receptor binding assays, dose-response modeling, and toxicology profiling.",
    deliv: ["Detailed pharmacology experimental methodology and protocol", "EC50 / IC50 dose-response curve generation and statistical analysis", "Animal study CPCSEA ethical clearance documentation", "Comprehensive literature review and mechanistic pathway analysis"]
  },
  {
    num: 848,
    title: "Toxicology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Toxicological study design adhering to OECD guidelines covering acute/chronic toxicity assays, mutagenicity tests, cytotoxicity, and safety margins.",
    deliv: ["OECD compliant toxicological experimental protocol", "LD50 determination and histopathological finding documentation", "Statistical safety margin and therapeutic index calculations", "Regulatory toxicology report conforming to drug safety authorities"]
  },
  {
    num: 849,
    title: "Neuroscience Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 100000,
    desc: "Cutting-edge neuroscience research support covering EEG signal processing, neuroimaging (fMRI/DTI) workflows, cognitive tasks, and neurodegenerative studies.",
    deliv: ["Neuroscience experimental paradigm and stimulus timing protocol", "EEG/fMRI preprocessing and signal power spectral analysis", "Neuropsychological assessment battery scoring and correlations", "Publication-ready manuscript formatted for neuroscience journals"]
  },
  {
    num: 850,
    title: "Genomics Research Projects",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 20000,
    max: 150000,
    desc: "Next-Generation Sequencing (NGS) bioinformatics analysis covering Whole Exome Sequencing (WES), variant calling, RNA-Seq differential expression, and genome assembly.",
    deliv: ["NGS quality control and pipeline execution scripts (FASTQ to VCF)", "Differential gene expression analysis with volcano plots and heatmaps", "Functional pathway enrichment analysis (GO and KEGG)", "Comprehensive bioinformatics methodology and data archive"]
  },
  {
    num: 851,
    title: "Proteomics Research Projects",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 20000,
    max: 150000,
    desc: "Mass spectrometry proteomics data analytics including LC-MS/MS peptide identification, quantitative protein expression, and protein-protein interaction networks.",
    deliv: ["LC-MS/MS raw data processing and protein identification report", "Label-free or TMT quantitative protein expression analysis", "STRING protein-protein interaction (PPI) network diagrams", "Biological validation write-up for peer-reviewed submission"]
  },
  {
    num: 852,
    title: "Metabolomics Research Projects",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 20000,
    max: 150000,
    desc: "Untargeted and targeted metabolomics investigations featuring NMR and GC/LC-MS spectral processing, metabolic pathway enrichment, and biomarker discovery.",
    deliv: ["Metabolite identification and spectral deconvolution dataset", "Multivariate statistical modeling (PCA, PLS-DA) and VIP scores", "Metabolic pathway impact and topology analysis", "Biomarker ROC curve evaluation and clinical translation write-up"]
  }
];

console.log('New services to append:', newServicesRaw.length);

// Format as MarketplaceService objects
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
  const grad = GRADIENTS[(s.num - 744) % GRADIENTS.length];
  const icon = ICONS_BY_CAT[s.cat] || '⚡';
  
  // Format INR nicely
  const minFmt = s.min.toLocaleString('en-IN');
  const maxFmt = s.max.toLocaleString('en-IN');
  const priceRange = `₹${minFmt} - ₹${maxFmt}`;
  const priceStarting = `₹${minFmt}`;

  // Turnaround days based on price & scale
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
