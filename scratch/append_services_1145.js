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

// 81 New Services (1115 to 1195)
const newServicesRaw = [
  // Page 52 (1115 - 1133: Gov Platform & Section W E-Learning Start)
  {
    num: 1115,
    title: "Government Scheme Beneficiary Tracking & Monitoring Platform",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 500000,
    max: 4000000,
    desc: "End-to-end direct benefit tracking portal integrating Aadhaar-based beneficiary validation, biometric attendance, fund allocation ledgers, and automated SMS alerts.",
    deliv: ["Aadhaar and Jan Dhan linked beneficiary verification engine", "Real-time Direct Benefit Transfer (DBT) disbursement ledger", "District and block level scheme saturation analytics dashboard", "Citizen grievance redressal and payment failure tracking portal"]
  },
  {
    num: 1116,
    title: "AI-Enabled Academic Support Platform for Schools",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 200000,
    max: 1500000,
    desc: "Intelligent school learning companion providing students with automated homework assistance, concept explanations in vernacular languages, and adaptive quizzes.",
    deliv: ["Multi-lingual conversational AI student homework tutor", "Curriculum-aligned concept explanation and flashcard generator", "Parent and teacher academic progress analytics portal", "Safe-content moderation filters conforming to child safety norms"]
  },
  {
    num: 1117,
    title: "Automated Quiz & Assessment Generation Tool",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 500000,
    desc: "Generative AI assessment tool that parses textbooks and lecture notes to produce balanced multiple-choice, short-answer, and analytical examination questions.",
    deliv: ["Instant Bloom taxonomy calibrated quiz generator from PDF/text", "Multiple-choice distractors with misconception explanations", "Automated grading rubric and model answer key creation", "Export modules for Moodle, Google Classroom, and Word/PDF format"]
  },
  {
    num: 1118,
    title: "AI-Powered Lesson Planning Support System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 500000,
    desc: "Pedagogical AI assistant creating structured lesson plans, classroom activities, timing guides, and differentiation strategies for diverse student abilities.",
    deliv: ["Standardized 45-minute lesson plan generator with learning objectives", "Differentiated instruction activities for advanced and struggling learners", "Hands-on classroom experiments and visual aid recommendations", "NEP 2020 competency framework alignment documentation"]
  },
  {
    num: 1119,
    title: "3D Model Generation for Teaching-Learning",
    cat: "design",
    catLabel: "Creative & Design",
    min: 75000,
    max: 800000,
    desc: "Generative 3D educational asset pipeline producing interactive biological specimens, historical artifacts, and mechanical machinery for AR/VR classrooms.",
    deliv: ["Interactive 3D educational models in GLTF / USDZ formats", "Annotated cross-section exploded views for anatomical/mechanical assets", "AR-ready mobile viewing interface compatible with smartphones", "Teacher usage guide with embedded curricular discussion points"]
  },
  {
    num: 1120,
    title: "AI-Enabled National Learning Operating System",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 2500000,
    max: 20000000,
    desc: "Nation-scale digital learning infrastructure supporting millions of concurrent students with personalized learning pathways, multi-dialect audio, and offline sync.",
    deliv: ["High-concurrency microservices cloud architecture blueprint", "Federated student digital identity and academic credit bank (ABC) sync", "Offline-first edge synchronization engine for rural schools", "Comprehensive cyber defense and student data privacy compliance report"]
  },
  {
    num: 1121,
    title: "AI-Assisted Teaching & Assessment Tools for Educators",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 1000000,
    desc: "Teacher enablement suite automating descriptive answer grading, detecting conceptual misconceptions, and drafting personalized parent progress feedback.",
    deliv: ["Computer vision handwritten answer sheet OCR and grading assistant", "Automated rubric-based scoring with constructive written feedback", "Class-wide conceptual misconception heatmaps and remedial tips", "Automated parent-teacher conference report card generator"]
  },
  {
    num: 1122,
    title: "Vernacular & Voice-Enabled AI Tutors",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 200000,
    max: 1500000,
    desc: "Bilingual and multilingual voice AI tutors delivering conversational STEM education in Hindi, Tamil, Telugu, Bengali, and other regional Indic languages.",
    deliv: ["Low-latency Automatic Speech Recognition (ASR) in 12+ Indic languages", "Text-to-Speech (TTS) natural human voice synthesis pipeline", "Dialect-aware conversational pedagogy dialogue management", "Mobile web interface optimized for 2G/3G bandwidth networks"]
  },
  {
    num: 1123,
    title: "Teacher Co-Pilot Tools for Lesson Planning",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 800000,
    desc: "Integrated browser extension and desktop co-pilot assisting educators with instant multimedia resource curation, worksheet creation, and icebreakers.",
    deliv: ["Contextual browser extension integrating directly into LMS/Docs", "Instant worksheet and printable graphic organizer generator", "Gamified classroom starter prompts and bell-ringer exercises", "Curricular standards tagging and learning outcome tracker"]
  },
  {
    num: 1124,
    title: "Unified Education Data Lake & Predictive Analytics",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 500000,
    max: 4000000,
    desc: "Enterprise educational data platform aggregating attendance, formative scores, socio-economic flags, and ML models predicting student dropout risks.",
    deliv: ["Scalable education data lake architecture on AWS / GCP / Azure", "Machine learning early warning dropout prediction model", "Automated intervention workflow routing alerts to counselors", "Executive district/state education department visual dashboard"]
  },
  {
    num: 1125,
    title: "Open edX LMS Development & Customization",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 300000,
    max: 2000000,
    desc: "Enterprise deployment and theme customization of Open edX with proctored exam plugins, SCORM support, e-commerce course purchases, and SSO integration.",
    deliv: ["Fully deployed and branded Open edX Tutor infrastructure", "Custom XBlocks integration for specialized interactive labs", "SSO integration with Google Workspace, Microsoft, and SAML", "Automated course completion digital certificate generator"]
  },
  {
    num: 1126,
    title: "Gamification in Education Platform Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 100000,
    max: 1000000,
    desc: "Interactive educational gamification layer adding experience points, level progressions, avatar customizations, streak tracking, and leaderboard competitions.",
    deliv: ["Modular gamification API engine with XP, badges, and streaks", "Dynamic real-time classroom and school leaderboard system", "Virtual avatar customization and achievement unlock mechanics", "Teacher management console for reward points and challenge creation"]
  },
  {
    num: 1127,
    title: "AI-Powered Formative Assessment & Feedback Platform",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 1000000,
    desc: "Continuous learning evaluation system administering micro-quizzes, tracking memory retention curves, and scheduling spaced-repetition reviews.",
    deliv: ["Ebbinghaus forgetting curve spaced repetition algorithm", "Micro-learning pulse check generator adapted to student pace", "Actionable formative feedback report highlighting knowledge gaps", "Integration with school SIS and gradebook databases"]
  },
  {
    num: 1128,
    title: "AI Personal Tutor for Data Structures & Algorithms",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 800000,
    desc: "Conversational code mentor providing Socratic hints, time complexity analysis, test case debugging, and visual memory diagrams for programming students.",
    deliv: ["In-browser sandboxed code execution environment (Python/C++/Java)", "Socratic reasoning AI agent offering hints without giving solutions", "Big-O time and space complexity automated code analyzer", "Visual step-by-step call stack and pointer animation generator"]
  },
  {
    num: 1129,
    title: "AI-Assisted Software Engineering Interview Preparation",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 600000,
    desc: "Realistic technical interview simulation agent testing coding speed, system design trade-offs, behavioral STAR queries, and live code reviews.",
    deliv: ["Interactive voice and code mock interview simulation platform", "System design whiteboarding evaluation and scalability feedback", "Behavioral response critique with communication polish tips", "Comprehensive candidate readiness scorecard and improvement plan"]
  },
  {
    num: 1130,
    title: "AI-Powered Research Platform for Academia",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 1000000,
    desc: "Scholarly research assistant performing automated literature matrix syntheses, citation graph mapping, methodology comparisons, and LaTeX citation exports.",
    deliv: ["Semantic search indexing over 200M+ open-access scholarly papers", "Automated literature review synthesis table generator", "Co-citation and bibliographic network graph visualizer", "Direct BibTeX and Zotero / Mendeley library export integration"]
  },
  {
    num: 1131,
    title: "AI-Powered Web Scraper Using Large Language Models",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 30000,
    max: 300000,
    desc: "Resilient autonomous web scraping agent utilizing vision LLMs to parse dynamic websites, navigate pagination, bypass layout shifts, and extract clean JSON.",
    deliv: ["LLM-driven self-healing web scraper resilient to DOM changes", "Automated proxy rotation, CAPTCHA handling, and rate limiting", "Structured JSON/CSV output schema with validation rules", "Scheduled cloud cron execution and webhook delivery pipeline"]
  },
  {
    num: 1132,
    title: "Multi-Tenant Chat Support System with AI Integration",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 75000,
    max: 800000,
    desc: "Enterprise SaaS multi-tenant live chat platform combining automated RAG customer support agents, human agent handoffs, ticket routing, and SLA tracking.",
    deliv: ["Multi-tenant isolated database architecture and branding customizer", "AI customer support bot trained on company knowledge bases", "Seamless human agent transfer with full chat context preservation", "Customer satisfaction (CSAT) scoring and analytics dashboard"]
  },
  {
    num: 1133,
    title: "AI-Powered Resume Screening & Analysis Platform",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 600000,
    desc: "High-volume recruitment parsing platform evaluating technical resumes against job descriptions with semantic skill extraction, unbiased scoring, and shortlists.",
    deliv: ["Multi-format resume parser extracting skills, experience, and education", "Semantic job description matching and candidate fit ranking", "Anonymized blind recruitment mode eliminating demographic bias", "Integration with Greenhouse, Lever, and Workday ATS platforms"]
  },

  // Page 53 (1134 - 1153: STEM Labs, Accreditations & HealthTech Start)
  {
    num: 1134,
    title: "Digital Literacy & AI Training Program Development",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 25000,
    max: 200000,
    desc: "Institutional training curriculum teaching practical AI literacy, prompt engineering, critical evaluation of AI outputs, and ethical digital citizenship.",
    deliv: ["Comprehensive AI literacy curriculum for students and educators", "Hands-on prompt engineering workbook with real-world exercises", "AI hallucination detection and fact-checking masterclass deck", "Institutional certificate of completion and evaluation rubrics"]
  },
  {
    num: 1135,
    title: "Interactive AI Training Platform with 50+ Lesson Plans",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 1000000,
    desc: "Turnkey digital training portal featuring 50+ interactive coding and theory lesson plans covering computer vision, NLP, robotics, and generative AI.",
    deliv: ["Interactive web platform with 50+ self-paced AI lesson modules", "Integrated code editors executing Python and TensorFlow in-browser", "Gamified quiz checks and automated project grading scripts", "Teacher dashboard tracking cohort progress and completion metrics"]
  },
  {
    num: 1136,
    title: "Virtual Lab & Simulation Platform for STEM Education",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 200000,
    max: 2000000,
    desc: "Interactive physics, chemistry, and electronics laboratory simulations allowing students to conduct virtual experiments with realistic physical constraints.",
    deliv: ["Physics and chemistry laboratory simulation engine in WebGL/Three.js", "Virtual circuit breadboard and oscilloscope measurement tool", "Lab manual with experimental objectives, observations, and formulas", "Automatic calculation of experimental error and student lab report export"]
  },
  {
    num: 1137,
    title: "Adaptive Learning Platform Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 200000,
    max: 1500000,
    desc: "Item Response Theory (IRT) driven adaptive learning software that adjusts question difficulty in real time based on demonstrated student mastery.",
    deliv: ["Bayesian Knowledge Tracing / IRT adaptive sequencing algorithm", "Personalized dynamic learning path recommendation engine", "Diagnostic knowledge state mapping across micro-competencies", "Institutional administration portal with cohort mastery matrices"]
  },
  {
    num: 1138,
    title: "MOOC Platform Development & Customization",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 300000,
    max: 2500000,
    desc: "Scalable Massive Open Online Course (MOOC) platform supporting video streaming, peer assessments, course discussion forums, and automated certificate generation.",
    deliv: ["High-concurrency video delivery infrastructure with adaptive bitrate", "Peer-reviewed assignment submission and grading workflow", "Automated blockchain or QR verifiable course completion certificates", "Course enrollment, coupon codes, and payment gateway integration"]
  },
  {
    num: 1139,
    title: "Educational Mobile App Development (iOS/Android/Flutter)",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 300000,
    max: 2000000,
    desc: "Cross-platform Flutter mobile applications for schools and edtech startups featuring push notifications, offline video viewing, and live class streaming.",
    deliv: ["Production ready Flutter codebase for iOS and Android", "Encrypted offline video download manager preventing piracy", "Live interactive class streaming integration (Agora / Zoom SDK)", "In-app purchase subscriptions and push notification campaign setup"]
  },
  {
    num: 1140,
    title: "Smart Classroom & Digital Board Integration",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 100000,
    max: 1000000,
    desc: "Hardware and software integration for interactive flat panels (IFP), digital podiums, lecture capture systems, and acoustic classroom optimization.",
    deliv: ["Interactive digital flat panel software suite and touch whiteboard", "Automated multi-camera lecture capture and cloud upload appliance", "Classroom audio acoustic modeling and wireless mic integration", "Staff hands-on operational training and maintenance handbook"]
  },
  {
    num: 1141,
    title: "Student Progress Tracking & Analytics Dashboard",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 50000,
    max: 500000,
    desc: "Comprehensive academic performance tracking console visualizing GPA trajectories, assignment submission timeliness, subject weaknesses, and attendance trends.",
    deliv: ["Interactive visual dashboard for principals, teachers, and parents", "Automated weekly academic digest and attendance alert dispatches", "Subject-wise performance comparative percentile ranking charts", "Export modules for regulatory accreditation reporting"]
  },
  {
    num: 1142,
    title: "AI-Powered Plagiarism Detection for Educational Institutions",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 800000,
    desc: "Scholarly integrity software scanning student submissions against millions of web pages, journals, and peer archives with AI-generated text detection.",
    deliv: ["High-speed string matching and semantic paraphrase detector", "AI-generated text probability scoring with perplexity analysis", "Annotated similarity report highlighting matching source URLs", "Batch submission portal and LMS integration plugin"]
  },
  {
    num: 1143,
    title: "Online Proctoring & Exam Integrity System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 100000,
    max: 1200000,
    desc: "AI-monitored examination platform with dual-camera view, automated identity verification, keyboard lockdown, and suspicious behavior flagging.",
    deliv: ["Secure browser lock preventing screen sharing and application switching", "AI automated face tracking, gaze tracking, and multiple person detector", "Secondary mobile camera synchronization for room environment view", "Time-stamped audit logs with flagged cheating incident review console"]
  },
  {
    num: 1144,
    title: "Skill Development & Vocational Training Platform",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 200000,
    max: 1800000,
    desc: "Enterprise vocational platform offering NSQF aligned trade courses, virtual hands-on simulation modules, apprenticeship matchmaking, and job placement.",
    deliv: ["NSQF competency aligned course directory and practical task lists", "Virtual vocational task simulation with interactive step checklists", "Employer apprentice hiring portal with verified candidate profiles", "Digital skill passport with verifiable micro-credentials"]
  },
  {
    num: 1145,
    title: "Teacher Professional Development & Training Modules",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 50000,
    max: 500000,
    desc: "Accredited continuous professional development (CPD) modules for educators covering pedagogical psychology, inclusive classrooms, and digital tools.",
    deliv: ["Modular CPD video and interactive reading modules for educators", "Reflective teaching practice journals and self-assessment rubrics", "Inclusive classroom strategies for students with special needs (CwSN)", "Certificate generation system aligned with CBSE / State board mandates"]
  },
  {
    num: 1146,
    title: "Digital Health Modernization & Technology Platform",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 500000,
    max: 4000000,
    desc: "Enterprise hospital modernization blueprint migrating legacy clinical servers to cloud-native microservices with ABDM Milestone 1/2/3 integration.",
    deliv: ["ABDM Milestone 1, 2, and 3 certified cloud health architecture", "Legacy hospital data migration and HL7/FHIR sanitization scripts", "Disaster recovery and zero-downtime clinical failover design", "HIPAA and DISHA medical data security compliance audit"]
  },
  {
    num: 1147,
    title: "Hospital-at-Home Digital Platform Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 300000,
    max: 2500000,
    desc: "Remote acute care management platform connecting in-home biometric monitors, visiting nurse dispatching, daily physician video rounds, and IV pump telemetry.",
    deliv: ["Patient in-home vital signs continuous monitoring dashboard", "Automated clinical deterioration alert system (NEWS2 score)", "Visiting nurse task scheduling and GPS dispatch mobile application", "Doctor virtual rounding console with video and EHR write-back"]
  },
  {
    num: 1148,
    title: "Agentic AI Solutions for Healthcare & Life Sciences",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 200000,
    max: 2000000,
    desc: "Autonomous healthcare agent swarms managing patient triage, insurance prior authorization requests, clinical trial recruitment, and lab result alerts.",
    deliv: ["Autonomous prior authorization insurance claim drafting agent", "Clinical trial patient eligibility screening and matching bot", "Lab test result anomaly detection and proactive clinician notifier", "Strict clinical safety guardrails and doctor-in-the-loop review mode"]
  },
  {
    num: 1149,
    title: "AI-Driven Drug Discovery & Compound Analysis Workflow",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 500000,
    max: 5000000,
    desc: "Deep learning computational biology pipeline utilizing graph neural networks (GNN) for molecular generation, ADMET toxicity prediction, and docking.",
    deliv: ["Graph neural network molecular property and bioactivity prediction", "Automated de novo drug candidate generation using diffusion models", "ADMET in silico pharmacokinetic profiling and toxicity screening", "Target binding affinity ranking and 3D molecular visualization"]
  },
  {
    num: 1150,
    title: "Clinical Trial Operations Optimization System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 300000,
    max: 2500000,
    desc: "Clinical trial management software (CTMS) coordinating multi-site investigator logs, patient visit compliance, electronic data capture (EDC), and drug accountability.",
    deliv: ["Multi-site investigator portal and patient recruitment tracker", "Electronic Data Capture (EDC) compliant with 21 CFR Part 11", "Investigational product inventory tracking and temperature log", "Regulatory inspection readiness dashboard and audit trail"]
  },
  {
    num: 1151,
    title: "AI-Enabled Clinical Document Automation",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 100000,
    max: 1000000,
    desc: "Clinical speech and text assistant generating structured discharge summaries, operation notes, and referral letters from doctor-patient conversation audio.",
    deliv: ["Ambient medical conversation speech-to-text transcription engine", "Structured SOAP note and discharge summary automatic generator", "ICD-10-CM and CPT code suggestion and cross-reference tool", "EHR integration plugin with one-click doctor sign-off"]
  },
  {
    num: 1152,
    title: "Electronic Health Records (EHR) System Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 75000,
    max: 1000000,
    desc: "Modular clinical EHR software featuring longitudinal health timelines, digital prescription pads, allergy alerts, and diagnostic lab result charting.",
    deliv: ["Longitudinal patient medical record management interface", "Digital prescription writing pad with drug-drug interaction warnings", "Laboratory and radiology report attachment and visualization tool", "Role-based security access for doctors, nurses, and administrative staff"]
  },
  {
    num: 1153,
    title: "Telemedicine Platform Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 150000,
    max: 1500000,
    desc: "Teleconsultation web and mobile software with encrypted WebRTC video calls, in-call vitals display, integrated digital payments, and e-prescriptions.",
    deliv: ["Encrypted peer-to-peer WebRTC video consultation room", "Integrated payment gateway for appointment booking fees", "Digital prescription pad with instant SMS/WhatsApp delivery", "Patient appointment calendar management and automated reminders"]
  },

  // Page 54 (1154 - 1173: Clinical Diagnostics, IoT & Sustainability Start)
  {
    num: 1154,
    title: "Hospital Management System (HMS) Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 100000,
    max: 1500000,
    desc: "Comprehensive hospital operations platform handling outpatient registrations, inpatient bed allocations, pharmacy dispensing, and surgical suite scheduling.",
    deliv: ["Modular OPD/IPD patient admission and discharge management", "Pharmacy billing and inventory management with low-stock alerts", "Operating Theater (OT) scheduling and surgeon roster management", "Hospital revenue, bed occupancy, and departmental KPI dashboard"]
  },
  {
    num: 1155,
    title: "AI-Powered Medical Diagnosis Support System",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 200000,
    max: 2000000,
    desc: "Clinical decision support software analyzing patient vitals, lab panels, and symptoms against medical knowledge graphs to suggest differential diagnoses.",
    deliv: ["Clinical differential diagnosis suggestion engine based on symptoms", "Laboratory test abnormal value pattern recognition and alert system", "Evidence-based medical literature and treatment guideline citations", "Physician advisory override logging and diagnostic audit trail"]
  },
  {
    num: 1156,
    title: "CV-Powered Cataract Detection & Diagnosis Tool",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 800000,
    desc: "Smartphone and slit-lamp computer vision model classifying nuclear, cortical, and subcapsular cataracts from anterior segment eye photographs.",
    deliv: ["Deep learning image classification model trained on fundus/slit-lamp data", "Cataract severity grading (Mild, Moderate, Severe) output", "Mobile smartphone camera capture assistance and quality validator", "Ophthalmologist referral recommendation and tele-ophthalmology export"]
  },
  {
    num: 1157,
    title: "CardioRAG - Multimodal Cardiac Diagnostic Agent",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 150000,
    max: 1500000,
    desc: "Multimodal cardiology agent synthesizing 12-lead ECG waveforms, echocardiography reports, and patient cardiac history to identify acute ischemia and arrhythmias.",
    deliv: ["12-lead ECG digitized waveform analysis and rhythm classification", "Echocardiogram text report interpretation and EF calculation sync", "Cardiac risk stratification scoring (TIMI / GRACE score automation)", "Cardiologist emergency review console with highlighted ECG lead anomalies"]
  },
  {
    num: 1158,
    title: "Patient Education & Engagement AI Agent",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 600000,
    desc: "Post-discharge patient engagement companion answering medication dosage questions, explaining surgical recovery care, and scheduling follow-up appointments.",
    deliv: ["Multi-lingual WhatsApp / SMS post-discharge conversational assistant", "Medication reminder schedule and dietary guideline explanation bot", "Post-operative symptom check-in questionnaire with red-flag detection", "Patient satisfaction survey and hospital feedback compilation"]
  },
  {
    num: 1159,
    title: "AI/ML-Driven Battery Health Monitoring from Sensor Data",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 50000,
    max: 600000,
    desc: "Battery Management System (BMS) predictive analytics utilizing sensor voltage, current, and temperature streams to forecast State of Health (SOH) and degradation.",
    deliv: ["State of Charge (SOC) and State of Health (SOH) machine learning model", "Lithium-ion battery remaining useful life (RUL) prediction algorithms", "Thermal runaway early warning anomaly detector from sensor streams", "Fleet battery telemetry monitoring dashboard for EV and grid storage"]
  },
  {
    num: 1160,
    title: "Health Insurance Claim Processing & Management System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 200000,
    max: 1800000,
    desc: "Automated health insurance adjudication software extracting hospital bills, validating treatment tariffs, matching insurance policies, and speeding settlements.",
    deliv: ["Medical bill and discharge summary automated OCR extraction", "Policy coverage entitlement, co-pay, and exclusion verification engine", "Automated cashless pre-authorization and final claim processing", "Fraudulent claim billing anomaly and inflated tariff detector"]
  },
  {
    num: 1161,
    title: "Public Health Surveillance & Disease Tracking Platform",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 200000,
    max: 1500000,
    desc: "Integrated epidemiological surveillance platform tracking water-borne and vector-borne outbreak clusters using health center reports and wastewater telemetry.",
    deliv: ["Real-time disease case notification and syndromic reporting portal", "Interactive GIS epidemic outbreak heatmaps and spatial clustering", "Wastewater pathogen surveillance data integration and trend charts", "District rapid response team automated emergency dispatch trigger"]
  },
  {
    num: 1162,
    title: "Mental Health & Wellness AI Chatbot Platform",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 800000,
    desc: "Safe and confidential conversational mental health platform offering daily mood tracking, guided mindfulness, cognitive reframing, and crisis escalations.",
    deliv: ["Confidential conversational AI companion utilizing evidence-based CBT", "Daily longitudinal mood logging and emotion trend visualizer", "Guided breathing, sleep hygiene, and stress reduction audio tools", "Crisis keyword detection with emergency SOS and helpline connect"]
  },
  {
    num: 1163,
    title: "Nutrition & Diet Planning AI Assistant",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 30000,
    max: 300000,
    desc: "Personalized dietary planning assistant generating culturally customized meal plans based on caloric targets, glycemic indices, allergies, and lipid profiles.",
    deliv: ["Customized weekly Indian / global meal plan and grocery list generator", "Calorie, macronutrient, and micronutrient breakdown per meal", "Dietary accommodation for diabetes, hypertension, and renal conditions", "Interactive food plate photo calorie estimation tool"]
  },
  {
    num: 1164,
    title: "Maternity & Child Health Tracking System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 500000,
    desc: "Mother and newborn health management portal logging antenatal checkups, high-risk flags, nutritional supplements, infant vaccines, and milestones.",
    deliv: ["Pregnant mother antenatal care milestone tracking schedule", "High-risk pregnancy automated alert system for primary health centers", "Infant vaccination calendar with automated parent reminder SMS", "Growth chart tracking for infant weight, length, and head circumference"]
  },
  {
    num: 1165,
    title: "Elderly Care Monitoring & Alert System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 500000,
    desc: "Home care tracking application connecting elder wearable sensors for fall detection, heart rate anomalies, geo-fencing, and emergency panic button alerts.",
    deliv: ["Wearable sensor integration for continuous heart rate and step monitoring", "Automated accelerometer fall detection and instant family alert trigger", "Geo-fencing GPS tracker for dementia patient wandering prevention", "Caregiver daily medicine adherence and vital sign logging interface"]
  },
  {
    num: 1166,
    title: "Healthcare Analytics & Business Intelligence Dashboard",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 75000,
    max: 1000000,
    desc: "Executive hospital analytics platform providing insights into average length of stay (ALOS), bed turnaround times, surgical theater margins, and doctor revenues.",
    deliv: ["Interactive BI dashboard connecting to hospital databases and billing", "Average Length of Stay (ALOS) and bed occupancy rate analytics", "Departmental clinical procedure profitability and revenue trends", "Patient readmission risk and hospital-acquired infection tracking"]
  },
  {
    num: 1167,
    title: "Medical IoT Device Integration & Data Platform",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 100000,
    max: 1000000,
    desc: "Standardized medical device gateway capturing real-time telemetry from ICU ventilators, ECG monitors, and pulse oximeters into central clinical data lakes.",
    deliv: ["Medical device communication protocol bridge (HL7 / IEEE 11073)", "Real-time vital signs ingestion engine and streaming data queue", "Device connectivity heartbeat and malfunction alert monitor", "Secure on-premise and cloud data storage complying with medical privacy"]
  },
  {
    num: 1168,
    title: "Healthcare Compliance & Regulatory Documentation",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 30000,
    max: 300000,
    desc: "Documentation consulting for healthcare provider accreditations including NABH hospital standards, NABL laboratory protocols, and AERB radiation licenses.",
    deliv: ["NABH / NABL clinical compliance master manual and SOP checklists", "Infection control and biomedical waste disposal audit documentation", "Clinical staff credentialing, privileges, and nursing duty rosters", "Internal mock audit report with corrective and preventive action (CAPA)"]
  },
  {
    num: 1169,
    title: "Health Awareness Campaign Content Creation",
    cat: "marketing",
    catLabel: "Marketing & Media",
    min: 10000,
    max: 100000,
    desc: "Culturally sensitive public health educational collateral including illustrated posters, infographics, animated explainer videos, and social media reels.",
    deliv: ["Public health awareness campaign strategy and editorial calendar", "Illustrated vernacular infographics on disease prevention and hygiene", "Short-form video scripts and animated health awareness reels", "Community outreach pamphlet templates for print distribution"]
  },
  {
    num: 1170,
    title: "Rehabilitation & Therapy Program Management System",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 500000,
    desc: "Physical therapy and neurological rehabilitation portal enabling therapists to assign exercise videos, track patient range of motion, and evaluate outcomes.",
    deliv: ["Therapist exercise prescription portal with library of clinical videos", "Patient home therapy exercise mobile companion with completion log", "Range of motion (ROM) progress tracking and functional scoring charts", "Billing and therapy session appointment scheduling integration"]
  },
  {
    num: 1171,
    title: "Ecosystem Services Certification & Nature Credit Scheme",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Design and certification framework for biodiversity and watershed nature credits, aligning corporate environmental investments with verifiable ecological benefits.",
    deliv: ["Nature credit quantification methodology and baseline metrics", "Biodiversity and watershed ecosystem service assessment protocol", "Third-party validation and registry issuance documentation", "Corporate nature credit investment prospectus and impact reporting"]
  },
  {
    num: 1172,
    title: "Carbon Ecosystem Services Monitoring & Reporting",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 50000,
    max: 500000,
    desc: "Satellite remote sensing and drone LiDAR platform measuring above-ground biomass, soil carbon sequestration, and verified forest carbon credits.",
    deliv: ["Multi-temporal satellite biomass estimation and carbon stock maps", "LiDAR and optical drone survey ground-truthing methodology", "Annual carbon sequestration monitoring report conforming to VCS/Verra", "Interactive cloud dashboard visualizing forest canopy growth and carbon tons"]
  },
  {
    num: 1173,
    title: "Water Ecosystem Services Assessment Platform",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 40000,
    max: 400000,
    desc: "Hydrological watershed modeling platform evaluating river basin sediment retention, aquifer recharge rates, wetland filtration, and flood mitigation value.",
    deliv: ["InVEST / SWAT hydrological ecosystem service modeling dataset", "Watershed sediment retention and natural filtration capacity study", "Groundwater recharge valuation and water security index report", "Decision-support dashboard for catchment resource conservation"]
  },

  // Page 55 (1174 - 1195: Climate, ESG, Smart Grid & Sustainable Economy)
  {
    num: 1174,
    title: "Biodiversity & Landscape Conservation Planning",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Landscape-scale conservation strategy mapping wildlife migratory corridors, eco-sensitive buffer zones, and community forest stewardship agreements.",
    deliv: ["High-resolution GIS ecological connectivity and corridor maps", "Threat analysis covering habitat fragmentation and invasive species", "Community conservation agreement and sustainable harvesting bylaws", "Longitudinal biodiversity monitoring framework and species checklists"]
  },
  {
    num: 1175,
    title: "Sustainable Agricultural Bioeconomy Platform",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 50000,
    max: 500000,
    desc: "Agro-residue valorization framework converting crop stubble and bagasse into bio-plastics, biochar, bio-chemicals, and packaging materials.",
    deliv: ["Agricultural residue mapping, availability density, and supply chain logistics", "Biomass thermochemical / biochemical conversion pathway feasibility", "Techno-economic model for decentralized bioeconomy manufacturing units", "Life Cycle Assessment (LCA) verifying carbon reduction vs fossil inputs"]
  },
  {
    num: 1176,
    title: "Soil Carbon Fixation & Nutrient Cycling Analysis",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Longitudinal agronomic research measuring soil organic carbon (SOC) saturation, microbial respiration, and nitrogen-phosphorus cycling under no-till practices.",
    deliv: ["Laboratory soil core sampling protocol and Walkley-Black SOC analysis", "Nitrogen and phosphorus mineralization kinetics rate modeling", "Comparative regenerative versus conventional farming carbon baseline", "Farmer soil carbon credit enrollment verification documentation"]
  },
  {
    num: 1177,
    title: "Nature-Based Climate Solutions Integration Platform",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 50000,
    max: 500000,
    desc: "Urban and rural infrastructure strategy integrating constructed wetlands, urban micro-forests (Miyawaki), bioswales, and living shorelines for climate buffering.",
    deliv: ["Nature-based solution site suitability matrix and engineering concepts", "Constructed wetland wastewater treatment and bioswale runoff design", "Miyawaki urban forest native species selection and planting guide", "Microclimate cooling and urban stormwater reduction modeling report"]
  },
  {
    num: 1178,
    title: "Green Audit - Environmental Validation & Advisory Services",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Statutory and voluntary green audits for educational campuses and corporate facilities covering energy, water, waste, carbon, and green cover metrics.",
    deliv: ["Comprehensive institutional green audit report conforming to NAAC/ISO", "Campus water balance, energy consumption, and carbon footprint ledger", "Biodiversity inventory mapping campus trees and flora species", "Green policy implementation roadmap and environmental awards filing"]
  },
  {
    num: 1179,
    title: "Climate Change & Carbon Market Policy Framework",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Advisory on national carbon compliance markets (CCTS), Article 6 international credit trading, carbon border adjustments (CBAM), and policy readiness.",
    deliv: ["Indian Carbon Market (CCTS) compliance readiness roadmap", "EU Carbon Border Adjustment Mechanism (CBAM) export risk assessment", "Article 6.2 and 6.4 international credit transfer operational analysis", "Government climate finance policy briefing white paper"]
  },
  {
    num: 1180,
    title: "Blue Carbon Framework Development",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 40000,
    max: 400000,
    desc: "Coastal blue carbon accounting and project design for mangrove afforestation, salt marsh restoration, and seagrass bed conservation credits.",
    deliv: ["Coastal blue carbon stock baseline survey and soil core sampling", "Mangrove restoration hydrological and species planting layout", "Blue carbon credit methodology conforming to Verra VM0033", "Community marine stewardship and coastal protection benefit report"]
  },
  {
    num: 1181,
    title: "Smart Grid Framework with AI, Blockchain & Quantum Computing",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 120000,
    max: 1000000,
    desc: "Advanced next-generation electrical power grid architecture integrating AI load forecasting, blockchain peer-to-peer trading, and quantum grid optimization.",
    deliv: ["Multi-technology smart grid enterprise architecture blueprint", "AI dynamic load forecasting and microgrid dispatch algorithms", "Blockchain peer-to-peer solar energy trading smart contracts", "Quantum approximate optimization algorithm (QAOA) phase balancing model"]
  },
  {
    num: 1182,
    title: "Agentic AI for Autonomous Energy Distribution",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 75000,
    max: 800000,
    desc: "Multi-agent autonomous systems coordinating sub-station battery storage, rooftop solar inverters, and EV charging stations for autonomous demand response.",
    deliv: ["Decentralized energy agent negotiation and auction protocol", "Real-time battery storage charge/discharge scheduling optimization", "Transformer overload prevention and dynamic load shedding agent", "SCADA communication bridge and telemetry supervision console"]
  },
  {
    num: 1183,
    title: "Renewable Energy Integration & Optimization Platform",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 75000,
    max: 800000,
    desc: "Centralized renewable energy management platform managing variable wind-solar generation schedules, grid curtailment reduction, and battery storage.",
    deliv: ["Variable renewable energy forecasting software with weather API feeds", "Grid curtailment minimization and battery energy storage dispatch model", "State Load Despatch Center (SLDC) scheduling and deviation settlement", "Asset performance tracking and inverter efficiency analytics"]
  },
  {
    num: 1184,
    title: "Carbon Footprint Assessment & Reporting Service",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 100000,
    desc: "Corporate greenhouse gas inventory accounting conforming strictly to GHG Protocol corporate standards across Scope 1, Scope 2, and Scope 3 emissions.",
    deliv: ["Corporate Scope 1, Scope 2, and Scope 3 greenhouse gas inventory", "Activity data collection templates and verified emission factor matrix", "GHG Protocol compliant carbon emissions assessment report", "Targeted decarbonization hotspots and emission reduction opportunities"]
  },
  {
    num: 1185,
    title: "Net Zero Strategy Development & Implementation",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 300000,
    desc: "Strategic long-term corporate decarbonization roadmaps aligned with Science Based Targets initiative (SBTi), defining interim reduction milestones and offsets.",
    deliv: ["Science Based Targets initiative (SBTi) net-zero commitment dossier", "Year-by-year decarbonization pathway across operations and supply chain", "Internal carbon pricing (ICP) mechanism and green capex budget plan", "Residual emissions neutralization and high-integrity carbon offset guide"]
  },
  {
    num: 1186,
    title: "ESG (Environmental, Social, Governance) Reporting Platform",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 500000,
    desc: "Enterprise cloud software collecting, consolidating, and auditing corporate sustainability metrics conforming to SEBI BRSR, GRI, and SASB disclosure frameworks.",
    deliv: ["Enterprise ESG multi-user data collection and audit trail portal", "SEBI Business Responsibility and Sustainability Report (BRSR) exports", "GRI and SASB framework disclosure compliance mapping", "Executive ESG scorecards and board sustainability presentation deck"]
  },
  {
    num: 1187,
    title: "Circular Economy & Waste Management Solutions",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Industrial ecology consulting designing closed-loop manufacturing, industrial byproduct symbiosis, zero-waste-to-landfill certifications, and take-back systems.",
    deliv: ["Material circularity indicator (MCI) assessment across product lines", "Industrial symbiosis waste-to-raw-material exchange framework", "Zero Waste to Landfill (ZWTL) certification preparation manual", "Extended Producer Responsibility (EPR) reverse logistics scheme"]
  },
  {
    num: 1188,
    title: "Water Quality Monitoring & Management System",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Real-time industrial and municipal water monitoring systems tracking pH, turbidity, dissolved oxygen, and biological oxygen demand (BOD) with IoT alerts.",
    deliv: ["Online continuous effluent monitoring system (OCEMS) architecture", "IoT water quality sensor calibration and telemetry ingestion pipeline", "Statutory pollution threshold breach auto-alert and SMS dispatch", "Monthly water conservation and recycling analytical report"]
  },
  {
    num: 1189,
    title: "Air Quality Monitoring & Predictive Analytics Platform",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 30000,
    max: 300000,
    desc: "Machine learning platform forecasting 72-hour hyper-local Air Quality Index (AQI) values using weather telemetry, traffic models, and industrial sensor arrays.",
    deliv: ["Ambient air quality sensor array integration (PM2.5, PM10, NOx, CO)", "72-hour forward-looking machine learning AQI prediction model", "Industrial pollution plume dispersion modeling (AERMOD simulation)", "Public health advisory alert generator for municipal authorities"]
  },
  {
    num: 1190,
    title: "Smart Irrigation & Water Conservation System",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Automated precision irrigation controllers calculating evapotranspiration (ETc), soil moisture thresholds, and weather forecasts to cut agricultural water use by 40%.",
    deliv: ["Evapotranspiration (ET) calculation engine with weather API sync", "Soil moisture sensor automated solenoid valve switching schema", "Farmer mobile control dashboard with manual override options", "Water savings audit report and pumping energy reduction calculations"]
  },
  {
    num: 1191,
    title: "Precision Agriculture & Crop Yield Prediction Platform",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 30000,
    max: 300000,
    desc: "Integrated farm management software combining satellite vegetation indices (NDVI/EVI), hyper-local weather alerts, pest scouting, and yield forecasts.",
    deliv: ["Satellite field boundary auto-detection and vegetative health tracking", "Pest and disease prediction model based on humidity and heat units", "Harvest yield estimation and quality grading forecasting tools", "Farmer field advisory generation module in regional languages"]
  },
  {
    num: 1192,
    title: "Sustainable Supply Chain & Traceability Platform",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 500000,
    desc: "End-to-end supply chain sustainability tracking software auditing Tier-1 to Tier-3 supplier carbon emissions, fair labor standards, and deforestation compliance.",
    deliv: ["Supplier sustainability assessment questionnaire and automated scoring", "EU Deforestation Regulation (EUDR) geolocation plot traceability", "Supply chain Scope 3 carbon emission calculation and reporting", "Responsible sourcing audit certificate generator"]
  },
  {
    num: 1193,
    title: "Green Building Certification (LEED, GRIHA) Consulting",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Comprehensive engineering facilitation for LEED, GRIHA, and IGBC green building ratings, encompassing energy simulations, daylight studies, and documentation.",
    deliv: ["Green building rating system credit checklist and gap analysis", "Building energy modeling conforming to ASHRAE 90.1 / ECBC standards", "Indoor environmental quality (IEQ) and thermal comfort simulation", "Final certification submittal dossier and response to assessor queries"]
  },
  {
    num: 1194,
    title: "Climate Resilience & Disaster Risk Reduction Planning",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Urban and regional disaster management strategy formulating flood barrier engineering, coastal cyclone shelter mapping, and community early warning networks.",
    deliv: ["Multi-hazard vulnerability and risk assessment (HVRA) report", "Stormwater inundation and flash flood hydrodynamic simulation", "Community emergency evacuation plan with mapped relief shelter capacity", "Local government climate adaptation infrastructure investment plan"]
  },
  {
    num: 1195,
    title: "Eco-Tourism & Sustainable Tourism Development Platform",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 30000,
    max: 300000,
    desc: "Sustainable tourism destination management platform connecting travelers with certified eco-homestays, conservation activities, and local artisan markets.",
    deliv: ["Eco-homestay green certification standards and verification checklist", "Low-impact carbon-neutral travel package and itinerary planner", "Local community benefit sharing and conservation fee escrow module", "Destination environmental carrying capacity monitoring dashboard"]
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
  const grad = GRADIENTS[(s.num - 1115) % GRADIENTS.length];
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
