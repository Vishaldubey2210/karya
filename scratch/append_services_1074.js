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

// 114 New Services (961 to 1074)
const newServicesRaw = [
  // Page 45 (971 - 991: Agriculture & Environmental Projects Start)
  {
    num: 971,
    title: "Precision Agriculture Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 15000,
    max: 150000,
    desc: "Precision farming architecture combining multispectral drone imagery, GPS yield mapping, variable rate fertilizer dispatch, and soil sensor arrays.",
    deliv: ["Multispectral drone NDVI vegetation index mapping", "Variable Rate Application (VRA) fertilizer prescription maps", "Soil sensor array telemetry and LoRaWAN gateway setup", "Yield prediction and harvest schedule optimization report"]
  },
  {
    num: 972,
    title: "Smart Farming Solutions",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Comprehensive smart farm automation connecting polyhouse climate controllers, automated nutrient dosing, moisture telemetry, and smartphone consoles.",
    deliv: ["Polyhouse / greenhouse automated climate controller design", "Hydroponic and fertigation automated dosing system schema", "Real-time microclimate smartphone dashboard (Android/iOS)", "Power backup and sensor failure contingency protocol"]
  },
  {
    num: 973,
    title: "IoT in Agriculture Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 20000,
    max: 200000,
    desc: "Agricultural IoT hardware engineering utilizing solar-powered sensor nodes, LoRa mesh networking, weather station telemetry, and cloud logging.",
    deliv: ["Solar powered edge sensor node circuit schematics and PCB layout", "Long-range LoRa / cellular gateway communication protocol", "Time-series agricultural database and REST API endpoints", "Hardware field deployment and IP67 weatherproofing manual"]
  },
  {
    num: 974,
    title: "Crop Yield Prediction Models",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 15000,
    max: 100000,
    desc: "Machine learning forecasting models integrating satellite remote sensing, historical weather patterns, soil nitrogen levels, and phenological stages.",
    deliv: ["Multivariate machine learning crop yield prediction pipeline", "Sentinel-2 / Landsat satellite imagery ingestion scripts", "Historical rainfall and temperature anomaly correlation analysis", "Web dashboard with district level crop production forecasts"]
  },
  {
    num: 975,
    title: "Soil Health Analysis Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 10000,
    max: 75000,
    desc: "Comprehensive soil chemistry and microbiome investigations analyzing NPK macronutrients, organic carbon percentage, salinity, and pH balances.",
    deliv: ["Standardized soil sampling protocol and laboratory test dataset", "Soil fertility mapping and nutrient deficiency diagnostics", "Customized regenerative soil amendment recommendations", "Digital Soil Health Card generator conforming to statutory norms"]
  },
  {
    num: 976,
    title: "Water Management Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 15000,
    max: 100000,
    desc: "Agricultural and watershed water conservation modeling incorporating rainwater harvesting calculations, aquifer recharge, and drainage design.",
    deliv: ["Watershed hydrological runoff calculation and catchment model", "Artificial groundwater recharge structure engineering drawings", "Water balance budget for seasonal cropping patterns", "Water quality testing and salinity management guide"]
  },
  {
    num: 977,
    title: "Irrigation System Design",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 10000,
    max: 75000,
    desc: "Engineering design of pressurized micro-irrigation systems including drip laterals, micro-sprinklers, sub-main sizing, filtration units, and pump curves.",
    deliv: ["Hydraulic drip and sprinkler layout CAD drawings", "Pipe friction head loss calculations and pump sizing specification", "Filtration unit (Sand/Disc) and fertigation venturi design", "Bill of materials (BOM) and installation handbook"]
  },
  {
    num: 978,
    title: "Organic Farming Projects",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "Consulting on organic farm conversion, composting techniques (vermicompost/biodynamic), bio-pesticide formulations, and NPOP organic certification.",
    deliv: ["3-year organic transition roadmap and soil biology restoration", "Biological pest and disease management formulation guide", "On-farm composting and liquid organic manure production SOPs", "NPOP / Jaivik Bharat organic certification audit dossier"]
  },
  {
    num: 979,
    title: "Sustainable Agriculture Projects",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 15000,
    max: 100000,
    desc: "Regenerative agricultural strategies integrating zero-tillage, cover cropping, agroforestry, crop diversification, and carbon sequestration tracking.",
    deliv: ["Regenerative farming practice framework and multi-crop calendar", "Soil organic matter (SOM) improvement and carbon stock baseline", "Agroforestry tree-crop spatial configuration layout", "Farm biodiversity audit and sustainability impact report"]
  },
  {
    num: 980,
    title: "Agri-Tech Platform Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 75000,
    max: 800000,
    desc: "Full-stack agricultural market software connecting farmers with mandi price feeds, buyer bidding, input supply catalogs, and agronomy advisories.",
    deliv: ["Multi-lingual farmer mobile application (Android/PWA)", "Real-time APMC mandi commodity price ingestion API", "Buyer procurement bidding and digital payment escrow module", "Agronomist tele-consultation and crop disease diagnosis tool"]
  },
  {
    num: 981,
    title: "Food Processing Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Techno-economic project reports for agro-food processing units covering equipment layout, cold chain logistics, thermal preservation, and packaging.",
    deliv: ["Detailed Project Report (DPR) for food processing facility", "Process flow diagram (PFD) and mass-energy balance calculations", "Food machinery capacity sizing and vendor specification sheet", "Capital expenditure model with PMKSY subsidy alignment"]
  },
  {
    num: 982,
    title: "Food Safety Compliance",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 15000,
    max: 100000,
    desc: "Advisory and audit documentation for FSSAI licensing, HACCP hazard analysis, ISO 22000 food safety management, and hygiene training.",
    deliv: ["FSSAI state / central license application documentation", "HACCP hazard identification and Critical Control Point (CCP) matrix", "Good Manufacturing Practices (GMP) hygiene SOP manual", "Food recall procedure and traceability mock audit report"]
  },
  {
    num: 983,
    title: "Supply Chain Traceability",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 30000,
    max: 300000,
    desc: "Farm-to-fork digital traceability solutions generating QR-coded packaging batches with verifiable harvest dates, cold storage telemetry, and lab certificates.",
    deliv: ["Batch-level serialized GS1 QR code generation engine", "Harvest, cold room transit, and distribution logging portal", "Consumer-facing product provenance landing page", "Tamper-evident supply chain compliance documentation"]
  },
  {
    num: 984,
    title: "Forestry Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 15000,
    max: 100000,
    desc: "Forest resource management studies covering tree inventory canopy density, afforestation species selection, forest fire risk modeling, and silviculture.",
    deliv: ["GIS canopy density and forest timber inventory assessment", "Degraded forest afforestation species mix and plantation plan", "Forest fire vulnerability mapping and firebreak network design", "Community forest rights (FRA) resource mapping documentation"]
  },
  {
    num: 985,
    title: "Wildlife Conservation Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Wildlife ecological management projects analyzing animal corridor connectivity, human-wildlife conflict mitigation, camera trap telemetry, and anti-poaching.",
    deliv: ["Wildlife corridor spatial GIS mapping and fragmentation analysis", "Human-wildlife conflict (HWC) hot spot mitigation plan", "Camera trap survey methodology and population estimation model", "Eco-sensitive zone (ESZ) statutory management plan"]
  },
  {
    num: 986,
    title: "Marine Conservation Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Marine and coastal ecosystem studies investigating coral reef health, mangrove restoration, sustainable fisheries catch limits, and plastic pollution.",
    deliv: ["Coastal habitat baseline survey (Mangroves, Seagrass, Corals)", "Marine Protected Area (MPA) zoning and monitoring framework", "Sustainable fisheries maximum sustainable yield (MSY) model", "Marine plastic debris density audit and cleanup strategy"]
  },
  {
    num: 987,
    title: "Pollution Control Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 20000,
    max: 150000,
    desc: "Industrial environmental engineering focusing on Effluent Treatment Plants (ETP), Sewage Treatment Plants (STP), wet scrubbers, and baghouse dust collectors.",
    deliv: ["Industrial effluent characterization and treatability report", "ETP/STP process design with Zero Liquid Discharge (ZLD) scheme", "Air pollution control equipment (APCE) sizing calculations", "State Pollution Control Board (SPCB) Consent to Operate (CTO) dossier"]
  },
  {
    num: 988,
    title: "Waste Management Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 20000,
    max: 150000,
    desc: "Municipal and industrial solid waste management plans adhering to Solid Waste Management Rules 2016, covering segregation, composting, and RDF processing.",
    deliv: ["City / facility waste generation audit and characterization study", "Material Recovery Facility (MRF) layout and process flow design", "Biomethanation and refuse-derived fuel (RDF) feasibility report", "Extended Producer Responsibility (EPR) plastic credit action plan"]
  },
  {
    num: 989,
    title: "Water Quality Testing",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 5000,
    max: 50000,
    desc: "Physicochemical and microbiological water testing analyzing drinking water standards (IS 10500), heavy metals, total dissolved solids, and bacterial pathogens.",
    deliv: ["Standardized water sampling protocol across tap, borewell, or surface water", "IS 10500 laboratory test report with parameter variance flags", "Heavy metal and biological coliform contamination risk assessment", "Water purification technology recommendation (RO/UV/Ozonation)"]
  },
  {
    num: 990,
    title: "Air Quality Monitoring Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 10000,
    max: 75000,
    desc: "Ambient and indoor air quality assessments measuring PM2.5, PM10, NOx, SO2, and VOC concentrations with Air Quality Index (AQI) source apportionment.",
    deliv: ["Ambient air monitoring sensor deployment layout and data logging", "Air Quality Index (AQI) calculation and source apportionment report", "Indoor air VOC and ventilation rate compliance audit", "Air pollution mitigation and filtration recommendations"]
  },
  {
    num: 991,
    title: "Renewable Energy Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 20000,
    max: 200000,
    desc: "Techno-economic feasibility studies for hybrid renewable energy installations connecting solar, wind, battery energy storage systems (BESS), and mini-grids.",
    deliv: ["Renewable resource assessment and annual energy yield forecast", "Hybrid solar-wind-storage system sizing and HOMER simulation", "Levelized Cost of Energy (LCOE) and financial payback model", "Grid interconnection feasibility and net-metering regulatory checklist"]
  },

  // Page 46 (992 - 1011: Renewable Power, Humanitarian, Governance & Agentic AI Intro)
  {
    num: 992,
    title: "Solar Power System Design",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 15000,
    max: 150000,
    desc: "Engineering design of rooftop and ground-mounted solar PV systems with shadow analysis in PVsyst, string sizing, inverter matching, and electrical single-line diagrams.",
    deliv: ["PVsyst detailed energy generation and loss analysis report", "Rooftop 3D shadow analysis and module layout CAD drawings", "Electrical Single Line Diagram (SLD) with surge and earthing design", "Bill of materials and balance of system (BOS) specifications"]
  },
  {
    num: 993,
    title: "Wind Energy Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 20000,
    max: 150000,
    desc: "Wind power feasibility studies covering wind mast anemometry, Weibull wind distribution modeling, turbine micro-siting, and wake effect simulations.",
    deliv: ["Wind resource assessment with Weibull parameter fitting", "Turbine micro-siting layout optimizing wake effect losses", "Annual Energy Production (AEP) and capacity utilization factor (CUF)", "Wind park grid evacuation and sub-station requirement report"]
  },
  {
    num: 994,
    title: "Hydro Power Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Feasibility and engineering documentation for small and run-of-the-river hydro projects covering river hydrology, head loss, turbine selection, and penstocks.",
    deliv: ["Flow duration curve (FDC) and discharge availability analysis", "Civil intake, desilting basin, and penstock alignment drawings", "Pelton / Francis / Kaplan turbine selection and power calculations", "Environmental flow requirement and ecological impact report"]
  },
  {
    num: 995,
    title: "Biomass Energy Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 20000,
    max: 150000,
    desc: "Biomass and biogas project engineering analyzing agricultural residue availability, calorific values, anaerobic digestion sizing, and co-generation steam cycles.",
    deliv: ["Biomass feedstock catchment radius and price elasticity study", "Biogas digester volumetric sizing and methane yield calculations", "Bio-CNG purification and bottling plant technical parameters", "Ash disposal, digestate fertilizer valorization, and carbon offsets"]
  },
  {
    num: 996,
    title: "Geothermal Energy Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Geothermal energy investigations evaluating geothermal gradient temperatures, geothermal heat pump (GSHP) sizing, and thermodynamic binary cycles.",
    deliv: ["Geothermal reservoir temperature and enthalpy feasibility review", "Ground source heat pump (GSHP) borefield thermal design", "Thermodynamic Organic Rankine Cycle (ORC) power estimation", "Geological risk and borehole casing engineering guidelines"]
  },
  {
    num: 997,
    title: "Energy Efficiency Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 15000,
    max: 100000,
    desc: "Comprehensive industrial and commercial energy audits conforming to Bureau of Energy Efficiency (BEE) norms, identifying electrical and thermal saving opportunities.",
    deliv: ["Detailed BEE compliant industrial energy audit report", "Sankey energy balance diagram for thermal and electrical systems", "Specific energy consumption (SEC) benchmarking against peer plants", "Prioritized Energy Conservation Measures (ECMs) with ROI calculations"]
  },
  {
    num: 998,
    title: "Green Building Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Advisory and modeling for LEED, GRIHA, and IGBC green building certifications covering whole-building energy simulation in eQuest, daylighting, and water efficiency.",
    deliv: ["LEED / GRIHA / IGBC credit compliance documentation pack", "Whole-building energy simulation and ECBC energy reduction model", "Daylight factor and indoor air quality ASHRAE 62.1 audit", "Rainwater harvesting and low-flow sanitary fixture water balance"]
  },
  {
    num: 999,
    title: "Eco-Tourism Project Reports",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Techno-economic project reports for sustainable eco-resorts, nature trails, wildlife homestays, and community-managed ecological tourism destinations.",
    deliv: ["Eco-tourism master plan and carrying capacity assessment", "Sustainable timber and bamboo architectural design guidelines", "Local indigenous community employment and revenue sharing model", "Waste-free, zero-plastic operational Standard Operating Procedures"]
  },
  {
    num: 1000,
    title: "Climate Resilience Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Climate adaptation frameworks for municipalities and agricultural zones modeling heatwaves, urban flooding, sea level rise, and drought mitigation.",
    deliv: ["Climate vulnerability index and future climate scenario modeling", "Nature-based solutions (NbS) urban cooling and sponge city plan", "Community climate adaptation action matrix and early warning systems", "Climate finance (GCF / Adaptation Fund) funding concept note"]
  },
  {
    num: 1001,
    title: "Disaster Risk Reduction Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Disaster risk management frameworks aligned with the Sendai Framework covering hazard vulnerability risk assessment (HVRA), evacuation routes, and shelters.",
    deliv: ["Hazard, Vulnerability, and Risk Assessment (HVRA) GIS atlas", "Multi-hazard early warning dissemination protocol", "Community cyclone / flood evacuation route and shelter design", "District Disaster Management Authority (DDMA) contingency plan"]
  },
  {
    num: 1002,
    title: "Emergency Response Planning",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Enterprise and municipal emergency response plans establishing incident command systems (ICS), fire evacuations, hazardous chemical spills, and medical triage.",
    deliv: ["Incident Command System (ICS) operational hierarchy and roles", "Site specific emergency evacuation maps and assembly zones", "Chemical, Biological, and Radiological (CBRN) emergency protocols", "Emergency response drill checklist and tabletop simulation guide"]
  },
  {
    num: 1003,
    title: "Humanitarian Project Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Rapid needs assessments and project evaluation reports for humanitarian relief agencies operating in conflict zones, floods, earthquakes, and refugee camps.",
    deliv: ["Sphere Standard compliant humanitarian needs assessment", "Emergency relief supply chain and logistics distribution plan", "Temporary shelter and emergency WASH facilities design", "Donor accountability report with beneficiary biometric verification"]
  },
  {
    num: 1004,
    title: "Refugee Support Program Design",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 20000,
    max: 150000,
    desc: "Strategic program frameworks for displaced populations addressing legal asylum documentation, psychosocial counseling, child schooling, and vocational self-reliance.",
    deliv: ["Displaced population protection and legal aid framework", "Trauma-informed mental health and psychosocial support protocol", "Child friendly educational spaces and language integration guide", "Livelihood skill training and informal economy integration plan"]
  },
  {
    num: 1005,
    title: "Peacebuilding Project Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Conflict sensitivity analysis and peacebuilding project documentation fostering inter-community dialogue, civic reconciliation, and youth de-radicalization.",
    deliv: ["Conflict tree analysis and structural driver assessment", "Inter-communal dialogue facilitation and mediation framework", "Youth peace ambassador curriculum and civic leadership modules", "Monitoring indicators for social cohesion and trust restoration"]
  },
  {
    num: 1006,
    title: "Post-Conflict Reconstruction Plans",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Master planning for post-war and post-riot physical and social reconstruction covering housing restitution, destroyed utility repairs, and economic revitalization.",
    deliv: ["Damage and loss assessment (DaLA) across public infrastructure", "Property restitution and land tenure dispute resolution framework", "Rapid rehabilitation schedule for schools, water, and power grids", "Transitional employment and small business recovery grant mechanism"]
  },
  {
    num: 1007,
    title: "Transitional Justice Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Advisory on transitional justice mechanisms including truth and reconciliation commissions, victim reparations frameworks, memorialization, and institutional reform.",
    deliv: ["Truth and reconciliation process design and hearing guidelines", "Victim reparation policy and compensation calculation matrix", "Memorialization and collective memory archival documentation", "Security sector and judiciary vetting reform recommendations"]
  },
  {
    num: 1008,
    title: "Good Governance Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Public administration reform initiatives establishing digital file tracking, bureaucratic KPI scorecards, administrative decentralization, and citizen participation.",
    deliv: ["Good Governance Index (GGI) administrative performance audit", "Civil servant performance evaluation and 360-degree review system", "Administrative process re-engineering and red-tape reduction map", "Public feedback integration into policy making workflow"]
  },
  {
    num: 1009,
    title: "Anti-Corruption Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Institutional anti-graft frameworks conforming to UNCAC standards, incorporating whistleblower protection mechanisms, forensic procurement audits, and integrity pacts.",
    deliv: ["Corruption vulnerability assessment across procurement and licensing", "Whistleblower reporting system and identity protection protocol", "Public procurement Integrity Pact and transparent e-Tendering audit", "Anti-bribery management system conforming to ISO 37001"]
  },
  {
    num: 1010,
    title: "Transparency & Accountability Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Open government data strategies, automated public expenditure disclosure portals, proactive RTI publishing, and civil society social audit methodologies.",
    deliv: ["Open government data publishing framework and open API schema", "Proactive Section 4 RTI compliance automation system", "Social audit guidelines and community jury hearing protocols", "Public budget visualization dashboard for civic engagement"]
  },
  {
    num: 1011,
    title: "Autonomous AI Agent Development",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 1500000,
    desc: "Development of production-ready autonomous AI agents equipped with goal planning, dynamic memory retrieval, tool calling, and self-correction loops.",
    deliv: ["Autonomous AI agent architecture with ReAct / Plan-and-Solve loops", "Custom tool calling, API execution, and sandboxed Python runners", "Short-term and vector database episodic memory integration", "Unit and integration test benchmarks for goal completion accuracy"]
  },

  // Page 47 (1012 - 1034: Advanced Agentic AI & Autonomous Systems)
  {
    num: 1012,
    title: "Multi-Agent System Design & Implementation",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 2000000,
    desc: "Design of cooperative multi-agent swarms (CrewAI, AutoGen, LangGraph) featuring hierarchical supervisor routing, consensus mechanisms, and task handoffs.",
    deliv: ["Multi-agent orchestration state machine (LangGraph/CrewAI)", "Inter-agent communication protocol and shared blackboard memory", "Supervisor routing logic and deadlock prevention mechanisms", "Comprehensive telemetry, cost tracking, and execution visualizer"]
  },
  {
    num: 1013,
    title: "Agentic AI Workflow Automation",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 1000000,
    desc: "Automated business process pipelines driven by LLM agents capable of parsing unstructured PDFs, querying CRMs, drafting responses, and triggering webhooks.",
    deliv: ["End-to-end agentic workflow pipeline and webhook triggers", "Unstructured document parsing and validation schema", "Human-in-the-loop (HITL) approval review checkpoints", "Production deployment on cloud serverless infrastructure"]
  },
  {
    num: 1014,
    title: "Conversational AI for Youth Mental Wellness",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 800000,
    desc: "Empathetic, safety-aligned conversational agents designed for youth mental well-being, featuring suicide risk detection, cognitive reframing, and therapist handoffs.",
    deliv: ["Cognitive Behavioral Therapy (CBT) aligned conversation flows", "Strict red-teaming safety filters and self-harm detection triggers", "Crisis helpline automated warm-transfer and escalation protocols", "Clinical psychologist validation and privacy HIPAA compliance report"]
  },
  {
    num: 1015,
    title: "AI-Assisted Artisan Marketplace Platform",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 100000,
    max: 1500000,
    desc: "E-commerce platform empowering rural artisans with automated AI product photography enhancement, multi-lingual voice listings, and story generation.",
    deliv: ["Voice-driven native language product listing interface", "Automated background cleanup and product photo enhancement AI", "Artisan heritage storytelling and marketing copy generator", "Integrated UPI payments, logistics tracking, and order management"]
  },
  {
    num: 1016,
    title: "Retrieval-Augmented Legal Document Intelligence System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 1000000,
    desc: "High-precision RAG platform indexing judicial precedents, contracts, and statutes with hybrid sparse-dense search, citation attribution, and contract risk flagging.",
    deliv: ["Hybrid vector and BM25 legal document search pipeline", "Verifiable citation highlighting with page and paragraph references", "Contract clause risk analysis and non-standard deviation detector", "Private on-premise or sovereign cloud deployment configuration"]
  },
  {
    num: 1017,
    title: "Explainable Multimodal Deepfake Detection System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 1500000,
    desc: "Forensic AI platform analyzing video, image, and audio artifacts to detect synthetic manipulation with spatial heatmaps and biological inconsistency metrics.",
    deliv: ["Multimodal deepfake detection pipeline for video, audio, and images", "Facial blood flow photoplethysmography (PPG) artifact analysis", "Explainable visual attribution heatmaps highlighting manipulated pixels", "Forensic authenticity certificate generation with confidence score"]
  },
  {
    num: 1018,
    title: "AI-Powered Misinformation Detection Platform",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 1000000,
    desc: "Real-time rumor and viral fake news identification platform analyzing social media claim propagation graphs, cross-referencing verified fact-check databases.",
    deliv: ["Social claim extraction and claim verification pipeline", "Graph Neural Network propagation speed and bot amplification detector", "Integration with IFCN verified fact-checking APIs", "Automated debunking card generator for social media dispatch"]
  },
  {
    num: 1019,
    title: "Agentic AI for Industrial Optimization",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 2000000,
    desc: "Autonomous reinforcement learning and agentic controllers for manufacturing plants, optimizing boiler temperatures, assembly lines, and electrical loads.",
    deliv: ["Industrial digital twin model and SCADA telemetry ingestion", "Deep reinforcement learning policy for dynamic parameter tuning", "Predictive maintenance anomaly detection and auto-dispatch agent", "Safety interlock override logic and human supervisory console"]
  },
  {
    num: 1020,
    title: "AI-Powered Governance Dashboard Development",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 800000,
    desc: "Executive command dashboards utilizing generative AI to synthesize multi-departmental KPIs, highlight scheme delays, and generate weekly cabinet briefs.",
    deliv: ["Real-time KPI aggregation across health, education, and revenue", "Natural language query interface for senior administrators", "Automated weekly department performance summary generation", "Visual anomaly highlighting for lagging rural blocks and districts"]
  },
  {
    num: 1021,
    title: "Automated Test Case Generation with Agentic AI",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 40000,
    max: 600000,
    desc: "Autonomous software testing agents that read source code repositories, generate edge-case unit and integration tests, and execute Playwright E2E suites.",
    deliv: ["Repository scanning agent generating Jest, PyTest, or JUnit suites", "Edge case, boundary condition, and security regression test suite", "Playwright / Cypress automated end-to-end browser test scripts", "CI/CD pull request automated testing and code coverage report"]
  },
  {
    num: 1022,
    title: "AI-Native Scheduling & Outreach Platform",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 800000,
    desc: "Autonomous calendar and email outreach assistant negotiating meeting times across timezones, drafting personalized follow-ups, and updating CRM records.",
    deliv: ["Natural language email conversational agent for calendar scheduling", "Timezone conflict resolution and automated calendar invite dispatch", "Personalized cold outreach generator based on LinkedIn profile data", "HubSpot / Salesforce real-time meeting and communication sync"]
  },
  {
    num: 1023,
    title: "Compliance Automation AI System",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 60000,
    max: 1000000,
    desc: "Regulatory surveillance agent monitoring statutory circulars (RBI, SEBI, GST), matching operational logs against compliance requirements, and drafting reports.",
    deliv: ["Automated regulatory gazette and circular web scraper agent", "Operational log compliance mapping and gap detection engine", "Pre-filled regulatory filing form generator with audit trails", "Statutory deadline tracking and non-compliance escalation alerts"]
  },
  {
    num: 1024,
    title: "AI-Powered Fraud Detection & Data Compliance Tool",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 1500000,
    desc: "Real-time banking and e-commerce transaction fraud detection system utilizing isolation forests, graph anomaly detection, and synthetic identity checks.",
    deliv: ["Sub-second transaction risk scoring engine with explainability", "Graph network analysis identifying synchronized fraud rings", "Personal Data Protection Act (DPDP) compliance masking pipeline", "Fraud investigation case management dashboard for risk officers"]
  },
  {
    num: 1025,
    title: "AI Exam Fraud Detection System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 800000,
    desc: "Remote exam proctoring AI with head pose estimation, multiple face detection, browser tab locking, audio transcription, and suspicious movement alerts.",
    deliv: ["Webcam real-time facial orientation and gaze tracking module", "Background acoustic anomaly and whispered speech detection", "Secure browser lockdown extension preventing external copy-paste", "Post-exam proctoring timeline report with flagged timestamp videos"]
  },
  {
    num: 1026,
    title: "AI-Powered Medical Device Compliance Data Organizer",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 60000,
    max: 1000000,
    desc: "Intelligent document structuring system synthesizing technical testing data, clinical trials, and biocompatibility lab results into FDA / CE regulatory dossiers.",
    deliv: ["Automated technical documentation parser for test bench data", "FDA 510(k) and EU MDR technical file compilation templates", "Traceability matrix mapping clinical risks to device mitigations", "Regulatory audit readiness gap evaluation scorecard"]
  },
  {
    num: 1027,
    title: "Co-Pilot Agent Platform for Emergency Response",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 1200000,
    desc: "Real-time emergency dispatcher co-pilot transcribing 911/112 emergency calls, extracting geo-locations, recommending triage actions, and routing responders.",
    deliv: ["Real-time speech-to-text call transcription and incident tagging", "Caller location extraction and nearest responder GPS dispatch router", "Protocol-driven medical triage instructions prompt for dispatchers", "Multi-agency coordination console (Police, Fire, Ambulance)"]
  },
  {
    num: 1028,
    title: "AI Equity Lab Platform Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 800000,
    desc: "Interactive educational and research platform providing non-profits and scholars with no-code AI fairness testing, bias auditing, and demographic parity tools.",
    deliv: ["No-code dataset demographic disparity and bias audit interface", "Fairness metrics calculator (Disparate Impact, Equalized Odds)", "Algorithmic impact assessment report export module", "Interactive educational sandbox on algorithmic fairness"]
  },
  {
    num: 1029,
    title: "Third-Party AI-Enabled Risk Management System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 60000,
    max: 1000000,
    desc: "Vendor risk management platform evaluating third-party software supply chains, data breach vulnerabilities, AI model security, and SLA breaches.",
    deliv: ["Vendor risk questionnaire automated ingestion and scoring agent", "Continuous security posture monitoring via external scan telemetry", "AI model risk and data leakage vulnerability audit checklist", "Vendor remediation tracking portal and executive risk dashboard"]
  },
  {
    num: 1030,
    title: "AI-Enabled Clinical Research Review System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 1200000,
    desc: "Institutional Review Board (IRB) intelligence assistant scanning clinical trial protocols for patient consent gaps, ethical violations, and sample size power.",
    deliv: ["Clinical trial protocol automated parsing and ethical checklist audit", "Informed consent readability and statutory compliance scoring", "Sample size calculation verification and statistical test audit", "Review committee decision draft with highlighted areas of concern"]
  },
  {
    num: 1031,
    title: "AI-Assisted Decision Support Application",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 40000,
    max: 600000,
    desc: "Interactive enterprise decision support system visualizing scenario trade-offs, Monte Carlo simulations, and sensitivity curves for strategic planning.",
    deliv: ["Scenario modeling engine with adjustable variable sliders", "Monte Carlo probabilistic simulation and risk distribution charts", "Executive decision brief generator with pros, cons, and alternatives", "Enterprise database connector and automated data refresh"]
  },
  {
    num: 1032,
    title: "Impact-Investing Due Diligence AI Tool",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 800000,
    desc: "Investment analysis tool scanning early-stage venture documentation, calculating ESG scores, validating climate impact claims, and cross-referencing financials.",
    deliv: ["Automated pitch deck, financial model, and cap table parser", "ESG metric validation and greenwashing risk scoring model", "Impact thesis alignment scorecard against UN SDG indicators", "Investment committee due diligence summary report"]
  },
  {
    num: 1033,
    title: "AI Agent Builder Platform Development",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 2000000,
    desc: "No-code enterprise platform allowing non-technical managers to build, configure, test, and deploy specialized conversational and task-oriented AI agents.",
    deliv: ["Visual drag-and-drop agent workflow builder canvas", "Knowledge base connector (Google Drive, Notion, S3, PostgreSQL)", "Tool integration marketplace (Slack, Gmail, WhatsApp, Stripe)", "Role-based access, API key provisioning, and token usage analytics"]
  },
  {
    num: 1034,
    title: "Shadow AI Detection & Governance System",
    cat: "cybersecurity",
    catLabel: "Cybersecurity & Ethical Hacking",
    min: 60000,
    max: 1000000,
    desc: "Corporate IT network monitoring platform discovering unauthorized employee usage of unapproved public AI tools, preventing proprietary code and PII leaks.",
    deliv: ["Network proxy and DNS telemetry sensor detecting unsanctioned AI tools", "Real-time DLP inspection blocking sensitive code and PII uploads", "Employee shadow AI usage dashboard and risk severity scores", "Automated enterprise AI policy acknowledgment and compliance workflow"]
  },

  // Page 48 (1035 - 1054: AI Assistants & Quantum Computing Technologies)
  {
    num: 1035,
    title: "AI-Powered Travel Planning Assistant",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 30000,
    max: 500000,
    desc: "Intelligent itinerary planner synthesizing flight APIs, hotel deals, user travel style preferences, weather forecasts, and interactive Google Map routes.",
    deliv: ["Day-by-day customized travel itinerary generator with timings", "Live flight and hotel pricing API integration with price tracking", "Interactive map route with dining and attraction recommendations", "Offline downloadable travel packet with booking confirmations"]
  },
  {
    num: 1036,
    title: "AI-Powered Startup Evaluation Platform",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 800000,
    desc: "Venture evaluation platform benchmarked on 5,000+ startups, scoring founder experience, market size, defensibility, and traction metrics.",
    deliv: ["Automated startup pitch evaluation and benchmark report", "Market sizing (TAM, SAM, SOM) calculation verification engine", "Competitor matrix and intellectual property barrier analysis", "Standardized angel investor evaluation scorecard"]
  },
  {
    num: 1037,
    title: "AI-Powered Career Advisory System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 30000,
    max: 500000,
    desc: "AI career mentor evaluating user resumes, discovering skill gaps against current job postings, and generating targeted personalized upskilling roadmaps.",
    deliv: ["Resume parsing and ATS compatibility scoring analysis", "Real-time job market skill gap detection and recommendations", "Personalized week-by-week online learning pathway", "Automated mock interview question generator based on target roles"]
  },
  {
    num: 1038,
    title: "Agentic AI for Supply Chain Optimization",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 1500000,
    desc: "Autonomous logistics agents monitoring inventory stockouts, predicting shipping delays from weather patterns, and automatically drafting supplier purchase orders.",
    deliv: ["Autonomous inventory re-ordering agent with dynamic safety stock", "Supplier performance and lead-time variability prediction model", "Automated Purchase Order (PO) draft generation and ERP sync", "Multi-echelon distribution network optimization simulation"]
  },
  {
    num: 1039,
    title: "Autonomous AI Quality Assurance System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 1000000,
    desc: "Computer vision and agentic QA testing platform inspecting user interfaces, detecting visual regressions, broken links, and functional accessibility errors.",
    deliv: ["Computer vision visual regression screenshot comparator", "Autonomous website crawler identifying broken links and 404s", "Automated WCAG accessibility audit with actionable DOM fixes", "Continuous deployment QA gatekeeper plugin for GitHub Actions"]
  },
  {
    num: 1040,
    title: "AI-Powered Policy Support Agent Platform",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 60000,
    max: 1000000,
    desc: "Internal civil service assistant synthesizing complex government resolutions, answering procedural service questions, and drafting formal office orders.",
    deliv: ["Sovereign departmental knowledge base ingestion and semantic search", "Statutory procedural question answering agent with circular citations", "Automated government office memorandum and order drafter", "Audit trail logging every generated response for bureaucratic scrutiny"]
  },
  {
    num: 1041,
    title: "Quantum-Randomness-Seeded Identity Signature System",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 50000,
    max: 800000,
    desc: "Cryptographic identity verification system utilizing Quantum Random Number Generators (QRNG) for ultra-secure authentication tokens and digital signatures.",
    deliv: ["Hardware QRNG entropy harvesting and randomness validation suite", "Quantum seeded non-deterministic cryptographic key generation", "Zero-Knowledge proof authentication token architecture", "NIST SP 800-22 statistical test suite compliance documentation"]
  },
  {
    num: 1042,
    title: "Quantum-Assisted Optimization for Smart Grids",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 75000,
    max: 1200000,
    desc: "Quantum approximate optimization algorithms (QAOA) solving electrical smart grid unit commitment, optimal power flow, and renewable phase balancing.",
    deliv: ["Quadratic Unconstrained Binary Optimization (QUBO) grid formulation", "QAOA quantum circuit implementation on Qiskit / Cirq", "Simulation benchmarking against classical branch-and-bound solvers", "Grid transmission congestion and cost minimization report"]
  },
  {
    num: 1043,
    title: "Hybrid Quantum-Classical Algorithm Development",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 60000,
    max: 1000000,
    desc: "Development of Variational Quantum Algorithms (VQA) combining classical gradient descent with parameterized quantum circuits for complex combinatorial problems.",
    deliv: ["Parameterized quantum circuit (ansatz) design and simulation", "Classical optimizer integration (COBYLA, SPSA, Adam)", "Barren plateau mitigation and noise resilience analysis", "Execution benchmarks on cloud quantum processing units (QPUs)"]
  },
  {
    num: 1044,
    title: "Quantum Machine Learning Model Development",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 75000,
    max: 1500000,
    desc: "Quantum Support Vector Machines (QSVM) and quantum kernel estimation utilizing high-dimensional Hilbert spaces for classification of complex datasets.",
    deliv: ["Quantum feature map encoding and kernel matrix computation", "Quantum SVM training pipeline and classification accuracy metrics", "Comparison against classical radial basis function (RBF) kernels", "Jupyter notebook repository with PennyLane / Qiskit code"]
  },
  {
    num: 1045,
    title: "Quantum Neural Network Implementation",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 75000,
    max: 1500000,
    desc: "Parameterized Quantum Circuits (PQC) acting as quantum neural networks for non-linear function approximation, generative modeling, and pattern recognition.",
    deliv: ["Quantum neural network layer architecture design", "Parameter shift rule gradient backpropagation code", "Hybrid quantum-classical PyTorch / PennyLane integration", "Training convergence and expressibility analysis report"]
  },
  {
    num: 1046,
    title: "Quantum Convolutional Neural Networks Projects",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 100000,
    max: 1800000,
    desc: "Quantum Convolutional Neural Networks (QCNN) implementing qudit convolutions and pooling for high-energy physics data and quantum phase transitions.",
    deliv: ["QCNN circuit structure with translationally invariant convolutions", "Quantum pooling operator design reducing qubit count", "Image and quantum state classification benchmarking report", "Noise susceptibility and error mitigation simulation"]
  },
  {
    num: 1047,
    title: "Quantum Reservoir Computing for Signal Processing",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 60000,
    max: 1000000,
    desc: "Quantum reservoir computing utilizing complex spin networks as high-dimensional dynamic reservoirs for non-linear temporal signal and speech processing.",
    deliv: ["Spin-network quantum reservoir Hamiltonian simulation", "Readout ridge regression training on reservoir quantum states", "Time-series forecasting and non-linear memory capacity audit", "Hardware implementation roadmap on superconducting/ion platforms"]
  },
  {
    num: 1048,
    title: "Quantum-Inspired FPGA-Based Circuit Design",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 50000,
    max: 800000,
    desc: "Digital hardware acceleration on Xilinx/Altera FPGAs implementing simulated bifurcation and quantum annealing architectures for real-time edge optimization.",
    deliv: ["VHDL / Verilog register-transfer level (RTL) circuit design", "FPGA bitstream generation and timing closure verification", "Simulated annealing hardware benchmarking against CPU solvers", "Hardware demonstration and test bench verification script"]
  },
  {
    num: 1049,
    title: "Quantum Key Distribution (QKD) System Implementation",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 100000,
    max: 2000000,
    desc: "Implementation protocols for BB84 and Decoy-State QKD optical networks, photon error rate monitoring, privacy amplification, and symmetric key exchange.",
    deliv: ["BB84 and E91 optical transmission protocol architecture", "Quantum Bit Error Rate (QBER) monitoring and threshold alarms", "Sifting, error correction, and privacy amplification algorithms", "Optical fiber link budget and key generation rate calculations"]
  },
  {
    num: 1050,
    title: "Post-Quantum Cryptography Migration Strategy",
    cat: "cybersecurity",
    catLabel: "Cybersecurity & Ethical Hacking",
    min: 75000,
    max: 1200000,
    desc: "Enterprise cryptographic inventory and migration planning transitioning legacy RSA/ECC systems to NIST-standardized lattice-based algorithms (ML-KEM, ML-DSA).",
    deliv: ["Cryptographic inventory audit identifying vulnerable legacy keys", "NIST post-quantum algorithm selection (Kyber / Dilithium / SPHINCS+)", "Hybrid classical-quantum certificate authority architecture", "Enterprise step-by-step PQC rollout roadmap and compliance guide"]
  },
  {
    num: 1051,
    title: "Quantum-Safe Blockchain Architecture Design",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 100000,
    max: 2000000,
    desc: "Architecting quantum-resistant blockchain protocols utilizing post-quantum signature schemes (Falcon/Dilithium) to prevent Shor algorithm wallet compromises.",
    deliv: ["Post-quantum consensus and digital signature integration", "State size and transaction throughput scalability analysis", "Quantum-resistant wallet address and key management scheme", "Testnet deployment with simulated quantum attack vectors"]
  },
  {
    num: 1052,
    title: "Quantum Circuit Simulation & Optimization",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 40000,
    max: 600000,
    desc: "Deep optimization of quantum gate sequences reducing circuit depth, CNOT count, and decoherence vulnerabilities using ZX-calculus and transpilation passes.",
    deliv: ["Quantum circuit depth reduction and gate cancellation report", "ZX-calculus optimization and Clifford+T synthesis", "Target hardware topology qubit mapping and routing optimization", "Fidelity improvement calculations under realistic noise models"]
  },
  {
    num: 1053,
    title: "Quantum Chemistry Simulation Projects",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 50000,
    max: 800000,
    desc: "Molecular electronic ground state and potential energy surface calculations using Variational Quantum Eigensolver (VQE) with Jordan-Wigner transformations.",
    deliv: ["Molecular Hamiltonian generation using PySCF / Qiskit Nature", "Fermion-to-qubit mapping (Jordan-Wigner / Bravyi-Kitaev)", "UCCSD ansatz VQE ground state energy convergence simulation", "Chemical bond dissociation curve and potential energy surface report"]
  },
  {
    num: 1054,
    title: "Quantum Material Science Research Projects",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 50000,
    max: 800000,
    desc: "Quantum simulations of strongly correlated electron systems, high-temperature superconductivity, and topological insulators using Fermi-Hubbard lattice models.",
    deliv: ["Fermi-Hubbard model circuit simulation on parameterized lattice", "Magnetic phase transition and spin correlation calculations", "Topological order invariant verification (Chern number estimation)", "Academic manuscript formatted for condensed matter physics journals"]
  },

  // Page 49 (1055 - 1074: Quantum Applications & Web3 Decentralized Tech)
  {
    num: 1055,
    title: "Quantum Drug Discovery Support Systems",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 150000,
    max: 2500000,
    desc: "Quantum molecular docking and protein-ligand binding affinity estimation utilizing quantum annealing and VQE for accelerated pharmaceutical candidate screening.",
    deliv: ["Quantum combinatorial ligand conformation optimization model", "Binding affinity Hamiltonian formulation and simulation results", "Virtual screening prioritization matrix for drug candidates", "Comparative speedup report against classical molecular dynamics"]
  },
  {
    num: 1056,
    title: "Quantum Financial Portfolio Optimization",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 75000,
    max: 1200000,
    desc: "Formulation and execution of Markowitz portfolio optimization as a QUBO problem on quantum annealers (D-Wave) and gate-based QAOA architectures.",
    deliv: ["QUBO formulation of risk-return portfolio with transaction costs", "Quantum annealer and classical solver benchmark comparative analysis", "Sharpe ratio and Value at Risk (VaR) backtesting report", "Production cloud API integration for financial asset managers"]
  },
  {
    num: 1057,
    title: "Quantum Logistics & Route Optimization",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 75000,
    max: 1200000,
    desc: "Solving large-scale Vehicle Routing Problems (VRP) and Traveling Salesperson Problems (TSP) with capacity constraints using quantum annealing algorithms.",
    deliv: ["Constrained Capacitated VRP mapped to Ising spin Hamiltonian", "Quantum annealing execution logs with chain strength calibration", "Fleet route optimization and fuel reduction calculations", "Real-time dispatch system API wrapper for logistics operators"]
  },
  {
    num: 1058,
    title: "Quantum AI Simulator Development",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 100000,
    max: 1800000,
    desc: "Development of custom GPU-accelerated statevector and density matrix quantum circuit simulators capable of modeling realistic quantum noise channels.",
    deliv: ["CUDA / C++ accelerated high-performance statevector simulator", "Noise model engine (Depolarizing, Amplitude Damping, Dephasing)", "Python binding library and web-based circuit visualizer", "Performance benchmark report up to 32-qubit statevectors"]
  },
  {
    num: 1059,
    title: "Quantum Error Correction Implementation",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 60000,
    max: 1000000,
    desc: "Implementation and threshold simulation of surface codes, Steane codes, and subsystem codes with syndrome measurement decoding and fault-tolerant gates.",
    deliv: ["Rotated planar surface code circuit implementation", "Syndrome extraction measurement schedule and stabilizer code", "Minimum-Weight Perfect Matching (MWPM) decoder software", "Physical vs logical error rate threshold curve simulations"]
  },
  {
    num: 1060,
    title: "Quantum Cloud Services Integration (AWS Braket, IBM Q)",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 40000,
    max: 800000,
    desc: "Enterprise cloud integration connecting corporate IT systems with Amazon Braket, IBM Quantum, and Azure Quantum for seamless job submission and billing.",
    deliv: ["Multi-provider quantum cloud SDK abstraction layer", "Automated QPU hardware queue manager and retry handler", "Token budgeting, cost monitoring, and resource reservation setup", "Enterprise security IAM policies for quantum workload execution"]
  },
  {
    num: 1061,
    title: "Digital Product Passport for Luxury Assets (Blockchain)",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Immutable blockchain provenance system for luxury goods, watches, and fine jewelry utilizing NFC chips, ERC-721 non-fungible tokens, and transfer tracking.",
    deliv: ["ERC-721 / ERC-1155 smart contracts with encrypted metadata", "NFC / RFID cryptographic pairing protocol for physical goods", "Consumer smartphone scan verification dApp with ownership transfer", "Brand warranty and repair history logging architecture"]
  },
  {
    num: 1062,
    title: "Food Compliance & Supply Chain Verification System",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1200000,
    desc: "Enterprise blockchain consortium tracking organic certification, cold storage IoT logs, and pesticide audits across agricultural export supply chains.",
    deliv: ["Permissioned blockchain network setup (Hyperledger Fabric / Polygon)", "Smart contracts automating food safety milestone verification", "IoT sensor cold chain telemetry automatic data anchoring", "Compliance inspection portal for import-export border authorities"]
  },
  {
    num: 1063,
    title: "Programmable Invoice-Backed Credit Platform",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 100000,
    max: 2000000,
    desc: "Decentralized trade finance platform tokenizing verified corporate invoices into liquid debt assets with automated smart contract escrow repayments.",
    deliv: ["Invoice tokenization protocol with GST/E-way bill verification", "Liquidity pool smart contracts with programmatic interest rates", "Automated borrower repayment and investor yield distribution escrow", "Statutory financial lending compliance and legal disclaimer framework"]
  },
  {
    num: 1064,
    title: "Decentralized Trustless Gift Card Marketplace",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 50000,
    max: 1000000,
    desc: "Peer-to-peer cryptocurrency marketplace for trading retail gift card vouchers with zero-knowledge proof balance checks and multi-signature escrow.",
    deliv: ["Multi-signature escrow smart contract for dispute-free P2P trade", "Card credential encryption and zero-knowledge claim verification", "Decentralized reputation and dispute arbitration mechanism", "Web3 wallet integration (MetaMask/WalletConnect) with fiat on-ramp"]
  },
  {
    num: 1065,
    title: "Tokenized NPL Marketplace Infrastructure",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 150000,
    max: 3000000,
    desc: "Institutional marketplace platform tokenizing Non-Performing Loans (NPL) portfolios into tranches for secondary market trading among qualified institutional buyers.",
    deliv: ["Security token contract (ERC-3643 / ERC-1400) with KYC/AML whitelist", "Debt portfolio loan tranche structuring (Senior, Mezzanine, Equity)", "Automated recovery cash flow distribution waterfall smart contract", "Institutional investor data room with encrypted loan documentation"]
  },
  {
    num: 1066,
    title: "Zero-Knowledge Proof Data Lending Platform",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 100000,
    max: 2000000,
    desc: "Undercollateralized DeFi lending protocol verifying borrower creditworthiness and income via zk-SNARKs without exposing personal bank statement details.",
    deliv: ["Circom / snarkJS zero-knowledge circuits proving financial solvency", "zk-SNARK verification smart contracts on Ethereum EVM", "Off-chain privacy-preserving credit score computation node", "Comprehensive cryptography audit report and verifier deployment"]
  },
  {
    num: 1067,
    title: "Judiciary Chain - Blockchain Judicial Data Recording",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 100000,
    max: 2000000,
    desc: "Tamper-evident judicial evidence repository anchoring FIR filings, forensic reports, and court orders onto a sovereign permissioned blockchain ledger.",
    deliv: ["Permissioned consortium blockchain architecture for court registries", "Cryptographic digital evidence hashing and chain-of-custody tracking", "Role-based judicial officer signing and public case status portal", "Evidence authenticity certificate generator for court admissibility"]
  },
  {
    num: 1068,
    title: "Pharmaceutical Supply Chain Blockchain Tracking System",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Anti-counterfeiting pharmaceutical distribution network recording medicine serial numbers, temperature excursions, and distributor handoffs on-chain.",
    deliv: ["DSCSA compliant pharmaceutical serialization smart contracts", "Mobile barcode / QR scan verification dApp for pharmacies and patients", "Temperature breach automated recall alerts via IoT oracle integration", "Manufacturer dashboard for real-time national distribution tracking"]
  },
  {
    num: 1069,
    title: "Mobile App Origin Verification using Blockchain",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 50000,
    max: 800000,
    desc: "Decentralized APK and iOS binary provenance verification preventing repackaged malware and trojanized mobile applications using on-chain hash registries.",
    deliv: ["Developer digital identity and binary checksum anchoring contract", "Client-side pre-installation APK hash validation library", "Malicious modification and signature tampering detection engine", "Enterprise mobile device management (MDM) integration protocol"]
  },
  {
    num: 1070,
    title: "Tokenized Equity & Dividend Distribution for Cooperatives",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 100000,
    max: 1800000,
    desc: "Smart contract infrastructure for farmer and artisan cooperatives issuing digital ownership tokens and automating proportional annual dividend payouts.",
    deliv: ["Cooperative governance smart contracts with one-member-one-vote rules", "Automated stablecoin dividend distribution waterfall contract", "Token holder registry conforming to state cooperative society bylaws", "Simple vernacular mobile interface for rural cooperative members"]
  },
  {
    num: 1071,
    title: "Decentralized Autonomous Organization (DAO) Formation",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 50000,
    max: 1000000,
    desc: "Complete end-to-end DAO deployment with governance tokens, quadratic voting, multi-sig treasury management (Gnosis Safe), and legal wrapper structuring.",
    deliv: ["OpenZeppelin Governor smart contracts with timelock controllers", "Gnosis Safe multi-signature treasury wallet configuration", "Snapshot off-chain gasless voting and on-chain execution pipeline", "DAO legal wrapper documentation (Marshall Islands / Switzerland / LLC)"]
  },
  {
    num: 1072,
    title: "Web3 Social Media Platform Development",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 150000,
    max: 2500000,
    desc: "Censorship-resistant social networking application built on Lens Protocol / Farcaster, featuring NFT profile handles, decentralized feeds, and micro-tipping.",
    deliv: ["Lens Protocol / Farcaster smart contract integration", "Decentralized media storage on Arweave and IPFS", "Crypto wallet authentication and in-app social token tipping", "Responsive mobile-first web and mobile application codebase"]
  },
  {
    num: 1073,
    title: "Decentralized Storage Solution (IPFS/Filecoin) Implementation",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 50000,
    max: 1000000,
    desc: "Enterprise data archival infrastructure utilizing IPFS clustering, Filecoin storage deals, and automated pinning services for permanent data preservation.",
    deliv: ["Dedicated IPFS cluster node deployment on cloud infrastructure", "Automated Filecoin storage deal broker and renewal daemon", "Content-addressed file upload API with AES-256 client encryption", "High-speed IPFS public gateway setup with caching CDN"]
  },
  {
    num: 1074,
    title: "NFT Marketplace Development & Deployment",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 75000,
    max: 1500000,
    desc: "Custom NFT marketplace supporting lazy minting, auction bidding, royalty splits (EIP-2981), and multi-chain deployment on Ethereum, Polygon, and Base.",
    deliv: ["EIP-721 / EIP-1155 smart contracts with EIP-2981 creator royalties", "Marketplace exchange contract with orderbook and escrow bidding", "Lazy minting signature verification and gasless voucher claims", "Modern web frontend with wallet connectivity and search indexing"]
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
  const grad = GRADIENTS[(s.num - 961) % GRADIENTS.length];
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
