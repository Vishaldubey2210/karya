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

// 108 New Services (853 to 960)
const newServicesRaw = [
  // Page 40 (853 - 872: Biomedical, Medical Specializations & Education Start)
  {
    num: 853,
    title: "Biomedical Engineering Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 15000,
    max: 100000,
    desc: "End-to-end biomedical engineering systems design including biosignal acquisition (ECG/EMG), physiological telemetry, sensor interfacing, and biocompatible testing.",
    deliv: ["Biosignal filtering and analog front-end schematic", "Embedded firmware and micro-controller code repository", "Biocompatibility and electrical safety compliance checklist", "Testing validation report with signal-to-noise ratio charts"]
  },
  {
    num: 854,
    title: "Medical Device Design",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Medical grade diagnostic and therapeutic device engineering conforming to ISO 13485 and IEC 60601 design control and risk management protocols.",
    deliv: ["ISO 13485 compliant Design History File (DHF) outline", "3D CAD enclosure models with ergonomic considerations", "ISO 14971 medical risk management and FMEA matrix", "Prototyping bill of materials and component sourcing list"]
  },
  {
    num: 855,
    title: "Prosthetics Design Projects",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 15000,
    max: 150000,
    desc: "Custom upper and lower limb prosthetic design featuring 3D scan socket adaptation, myoelectric sensor routing, kinematics simulation, and lightweight materials.",
    deliv: ["Patient specific 3D socket mesh modeling from 3D scan data", "Myoelectric electrode mounting and motor actuation design", "Finite Element Analysis (FEA) stress distribution simulation", "3D print fabrication files (STL/STEP) and assembly manual"]
  },
  {
    num: 856,
    title: "Orthopedic Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Orthopedic clinical research investigations covering joint arthroplasty outcomes, fracture fixation biomechanics, spinal deformity, and implant wear analysis.",
    deliv: ["Orthopedic clinical trial protocol or observational study design", "Implant biomechanical stress and kinematic analysis data", "Standardized patient outcome scores (Harris Hip/Knee Society Score)", "Manuscript formatted for indexed orthopedic journals"]
  },
  {
    num: 857,
    title: "Cardiology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 100000,
    desc: "Cardiovascular clinical investigations analyzing coronary interventions, heart failure hemodynamics, arrhythmia telemetry, and cardiac imaging datasets.",
    deliv: ["Cardiovascular study methodology and ethical review dossier", "Echocardiography and angiography statistical analysis", "Kaplan-Meier survival and MACE event hazard ratio calculations", "Publication-ready manuscript conforming to ACC/AHA guidelines"]
  },
  {
    num: 858,
    title: "Neurology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 100000,
    desc: "Neurological clinical studies focusing on stroke management, epilepsy EEG telemetry, Parkinson disease progression, and neurodegenerative biomarkers.",
    deliv: ["Neurological trial protocol and patient stratification schema", "Neuroimaging volumetric and cognitive test score correlations", "Multivariate statistical modeling of neuro-functional recovery", "Full thesis chapter or peer-reviewed journal draft"]
  },
  {
    num: 859,
    title: "Oncology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 100000,
    desc: "Cancer research investigations examining tumor staging, targeted immunotherapy response, chemotherapeutic toxicity, and oncogenic mutation profiling.",
    deliv: ["Oncology study protocol with RECIST 1.1 tumor evaluation criteria", "Survival analysis (Progression-Free and Overall Survival)", "Biomarker immunohistochemistry (IHC) statistical correlations", "Manuscript preparation for oncology medical journals"]
  },
  {
    num: 860,
    title: "Immunology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Immunological studies evaluating antibody titers, autoimmune disease markers, cellular immunity flow cytometry, and cytokine profile expressions.",
    deliv: ["Immunological experimental design and assay protocol (ELISA/FACS)", "Flow cytometry gating strategy and cellular population quantification", "Cytokine expression statistical significance and pathway mapping", "Comprehensive research paper with annotated figures"]
  },
  {
    num: 861,
    title: "Microbiology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 8000,
    max: 50000,
    desc: "Microbiological research on antimicrobial resistance (AMR), bacterial identification, biofilm inhibition assays, and environmental microbial isolates.",
    deliv: ["Standardized microbiological culture and assay methodology", "Antimicrobial susceptibility testing (AST) zone and MIC datasets", "Biofilm quantification and growth curve statistical charts", "Formatted academic dissertation and reference bibliography"]
  },
  {
    num: 862,
    title: "Virology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Virological research support covering viral load PCR quantification, viral genome phylogenetic sequencing, antiviral compound assays, and serology.",
    deliv: ["RT-qPCR viral load quantification and standard curve data", "Viral genomic phylogenetic tree reconstruction and mutation analysis", "Antiviral plaque reduction neutralization assay (PRNT) statistics", "Research paper manuscript conforming to virology standards"]
  },
  {
    num: 863,
    title: "Parasitology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 8000,
    max: 50000,
    desc: "Parasitological studies covering protozoan and helminthic infections, vector-borne transmission epidemiology, diagnostic microscopy, and antiparasitic efficacy.",
    deliv: ["Parasite morphological identification and staining protocol", "Prevalence and intensity of infection demographic statistical tables", "In vitro antiparasitic drug susceptibility analysis", "Comprehensive academic report and literature synthesis"]
  },
  {
    num: 864,
    title: "Dermatology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Clinical dermatological investigations covering inflammatory skin conditions, dermoscopy photographic scoring, cosmetic dermatology, and topical therapeutics.",
    deliv: ["Dermatology clinical study protocol with PASI/SCORAD indices", "Dermoscopy image categorization and blinded clinical scoring", "Topical therapeutic comparative efficacy statistics", "Journal manuscript formatted for indexed dermatology periodicals"]
  },
  {
    num: 865,
    title: "Ophthalmology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Ophthalmic clinical research examining cataract surgery techniques, diabetic retinopathy screening, glaucoma progression, and OCT retinal thickness data.",
    deliv: ["Ophthalmology clinical protocol and visual acuity measurement rules", "Optical Coherence Tomography (OCT) retinal layer statistical analysis", "Intraocular pressure (IOP) longitudinal trajectory modeling", "Peer-reviewed manuscript ready for journal submission"]
  },
  {
    num: 866,
    title: "ENT Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Otorhinolaryngology clinical studies covering endoscopic sinus surgery outcomes, audiological pure tone audiometry, cochlear implant efficacy, and voice disorders.",
    deliv: ["ENT clinical methodology and ethical board documentation", "Pre and post-operative audiometric and endoscopic score comparisons", "Acoustic voice analysis (jitter/shimmer) statistical assessment", "Thesis manuscript conforming to medical board guidelines"]
  },
  {
    num: 867,
    title: "Urology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Urological clinical research investigations analyzing endourological procedures, uro-oncology outcomes, urodynamic studies, and renal calculus management.",
    deliv: ["Urology surgical technique comparative study design", "Urodynamic pressure-flow curve interpretation and statistical analysis", "Post-operative stone clearance rate and complication tracking", "Publication-ready medical manuscript with formatted tables"]
  },
  {
    num: 868,
    title: "Gynecology Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Obstetrics and gynecology research focusing on minimally invasive laparoscopic interventions, high-risk pregnancy outcomes, infertility, and PCOS management.",
    deliv: ["OB/GYN clinical research protocol and ethics submission pack", "Hormonal profile and ultrasonography statistical correlations", "Obstetric outcome maternal/neonatal complication risk analysis", "Dissertation chapters with full Vancouver style citations"]
  },
  {
    num: 869,
    title: "Pediatrics Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Pediatric clinical studies examining neonatal intensive care outcomes, developmental milestones, pediatric infectious diseases, and pediatric nutrition.",
    deliv: ["Pediatric study protocol with parental consent and assent documents", "WHO child growth percentile and anthropometric z-score calculations", "NICU survival and morbidity regression analysis", "Formatted MD Pediatrics thesis and viva presentation deck"]
  },
  {
    num: 870,
    title: "Geriatrics Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Geriatric clinical investigations evaluating multi-morbidity patterns, polypharmacy interventions, frailty index scores, and cognitive preservation in elder care.",
    deliv: ["Comprehensive geriatric assessment study methodology", "Frailty index and Charlson Comorbidity Index statistical analysis", "Polypharmacy drug interaction and Beers criteria audit", "Publication-ready research paper with policy recommendations"]
  },
  {
    num: 871,
    title: "Curriculum Development",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 25000,
    max: 200000,
    desc: "Academic and vocational curriculum engineering aligned with National Education Policy (NEP 2020), Outcome-Based Education (OBE), and Bloom taxonomy.",
    deliv: ["Semester-wise course structure and credit framework mapping", "Course Learning Outcomes (CLOs) and Program Outcomes (POs) matrix", "Unit-wise syllabus breakdown with pedagogy and textbook references", "Continuous Internal Evaluation (CIE) and rubric schema"]
  },
  {
    num: 872,
    title: "Course Content Creation",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 150000,
    desc: "Professional instructional design creating structured lecture notes, reading materials, slide presentations, hands-on lab exercises, and assignment packs.",
    deliv: ["Comprehensive course module lecture notes and summaries", "Interactive presentation slide decks with instructional graphics", "Graded student assignments, case studies, and solution keys", "Recommended supplementary reading and online reference list"]
  },

  // Page 41 (873 - 895: E-Learning, Educational Management & Career Training)
  {
    num: 873,
    title: "E-learning Module Development",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 100000,
    desc: "Interactive SCORM and xAPI compliant digital learning modules featuring animated simulations, embedded knowledge checks, and multimedia content.",
    deliv: ["SCORM 1.2 / 2004 and xAPI compliant interactive e-Learning package", "Instructional storyboard and branching scenario design", "Embedded interactive quizzes and self-assessment checks", "LMS compatibility verification and responsive testing report"]
  },
  {
    num: 874,
    title: "Online Course Creation",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 25000,
    max: 300000,
    desc: "Complete end-to-end online course development from curriculum scripting to video production, quizzes, student community guidelines, and certification.",
    deliv: ["Course blueprint with modular video scripts and reading decks", "Discussion forum prompts and graded peer assessment rubrics", "Capstone project specifications with grading criteria", "Course landing page copy, thumbnail assets, and launch guide"]
  },
  {
    num: 875,
    title: "Video Lecture Production",
    cat: "marketing",
    catLabel: "Marketing & Media",
    min: 5000,
    max: 50000,
    desc: "High-definition educational video production featuring multi-camera recording, green-screen slide compositing, motion callouts, and clean studio audio.",
    deliv: ["1080p/4K master video lecture file per module", "Synchronized slide animation and presenter compositing", "Pristine audio cleanup with background noise reduction", "Closed captions subtitle file (SRT/VTT) and lecture summary PDF"]
  },
  {
    num: 876,
    title: "Educational App Development",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 300000,
    max: 1500000,
    desc: "Bespoke iOS and Android educational mobile applications featuring offline lecture access, interactive flashcards, live quizzes, and push notifications.",
    deliv: ["Cross-platform mobile application codebase (Flutter/React Native)", "Student and parent portal with progress tracking dashboards", "Secure offline content download and DRM video playback", "App Store and Google Play deployment documentation"]
  },
  {
    num: 877,
    title: "Learning Management System Setup",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 600000,
    max: 1500000,
    desc: "Enterprise LMS implementation (Moodle, Canvas, or custom Open edX) configured with university SSO, gradebooks, payment gateways, and automated certificates.",
    deliv: ["Fully deployed and branded LMS installation on cloud infrastructure", "Single Sign-On (SSO) and student information system (SIS) sync", "Automated gradebook, attendance tracker, and proctored exam plugin", "Administrator and faculty technical onboarding training"]
  },
  {
    num: 878,
    title: "Teacher Training Programs",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Professional faculty development programs (FDP) focusing on modern hybrid pedagogy, flipped classrooms, digital assessment tools, and student engagement.",
    deliv: ["Comprehensive faculty development curriculum and workshop manual", "Practical toolkits for digital classroom management and LMS usage", "Formative assessment rubrics and active learning techniques", "Participant assessment test and completion certificates"]
  },
  {
    num: 879,
    title: "Student Assessment Design",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Standardized student examination design creating high-order thinking question banks, multiple-choice distractors, scenario questions, and automated rubrics.",
    deliv: ["Comprehensive question bank indexed by Bloom taxonomy cognitive levels", "Item difficulty and discrimination index calibration guidelines", "Automated grading rubrics for descriptive and technical responses", "Plagiarism and academic integrity verification guidelines"]
  },
  {
    num: 880,
    title: "Educational Research Projects",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 100000,
    desc: "Scholarly institutional research evaluating pedagogy efficacy, student learning loss, retention dynamics, and socioeconomic education disparities.",
    deliv: ["Educational research methodology and survey questionnaire toolkits", "Quantitative student achievement and demographic statistical analysis", "Qualitative classroom observation and focus group findings", "Policy paper for academic leadership and journal submission"]
  },
  {
    num: 881,
    title: "School Development Plans",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 25000,
    max: 200000,
    desc: "Strategic 5-year school development blueprints covering infrastructure upgrades, NEP 2020 pedagogical integration, teacher-student ratios, and safety audits.",
    deliv: ["5-year institutional vision and operational roadmap", "Academic performance enhancement and remedial coaching plan", "Campus safety, POCSO, and fire safety compliance audit report", "Annual capital outlay and parent-teacher association engagement strategy"]
  },
  {
    num: 882,
    title: "College Development Plans",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 25000,
    max: 200000,
    desc: "Higher education institutional modernization plans targeting academic autonomy, research incubation centers, industry MoUs, and infrastructure growth.",
    deliv: ["Comprehensive Institutional Development Plan (IDP) as per UGC norms", "Industry-academia partnership and placement improvement framework", "Research incubation and patent commercialization roadmap", "Financial sustainability model and alumni endowment strategy"]
  },
  {
    num: 883,
    title: "University Accreditation Support",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 50000,
    max: 500000,
    desc: "Complete documentation and regulatory advisory for UGC 12(B), 2(f) recognitions, state university approvals, and private university charter compliances.",
    deliv: ["University regulatory compliance audit across all statutory bodies", "Master documentation dossier for peer review committee visits", "Governance, faculty cadre ratio, and student amenity verification", "Pre-inspection mock audit findings and corrective action plan"]
  },
  {
    num: 884,
    title: "NAAC Accreditation Support",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 50000,
    max: 500000,
    desc: "End-to-end NAAC accreditation consulting covering Self Study Report (SSR) drafting across 7 criteria, Data Validation and Verification (DVV), and mock peer visits.",
    deliv: ["Comprehensive Self Study Report (SSR) with qualitative write-ups", "Data Validation and Verification (DVV) quantitative metrics verification", "Standard Operating Procedure (SOP) metric-wise evidence compilation", "Mock peer team inspection review and grade improvement roadmap"]
  },
  {
    num: 885,
    title: "NBA Accreditation Support",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 50000,
    max: 500000,
    desc: "National Board of Accreditation (NBA) support for engineering and technical programs, establishing Outcome Based Education (OBE) and SAR documentation.",
    deliv: ["Complete Self Assessment Report (SAR) for Tier-I / Tier-II institutes", "Course Outcome (CO) and Program Outcome (PO) attainment calculation sheets", "Continuous improvement and faculty research documentation", "Laboratory equipment calibration and compliance logbook audit"]
  },
  {
    num: 886,
    title: "NIRF Ranking Support",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 30000,
    max: 300000,
    desc: "Strategic data optimization for National Institutional Ranking Framework (NIRF), focusing on Teaching Learning, Research Productivity, and Perception scores.",
    deliv: ["NIRF 5-parameter institutional diagnostic gap analysis", "Scopus/Web of Science citation and publication count reconciliation", "Graduate outcome, median salary, and placement verification audit", "Targeted strategy roadmap to improve national percentile ranking"]
  },
  {
    num: 887,
    title: "Scholarship Application Support",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 2000,
    max: 15000,
    desc: "Personalized advisory for prestigious international and national scholarships (Fulbright, Chevening, Rhodes, Erasmus, DAAD) including essays and CVs.",
    deliv: ["Tailored scholarship motivation essay and Statement of Purpose (SOP)", "Academic Curriculum Vitae (CV) formatted to international standards", "Letter of Recommendation (LOR) guidance and drafting prompts", "Interview preparation coaching and mock panel questions"]
  },
  {
    num: 888,
    title: "Educational Grant Writing",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 150000,
    desc: "Preparation of competitive educational grant proposals for government and philanthropic foundations supporting classroom tech, labs, and rural education.",
    deliv: ["Comprehensive grant application conforming to funder criteria", "Needs assessment data synthesis and problem statement framing", "Itemized capital expenditure budget and justification narrative", "Milestone evaluation matrix and impact sustainability plan"]
  },
  {
    num: 889,
    title: "Research Grant Writing",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 15000,
    max: 150000,
    desc: "High-impact research grant proposal preparation for funding agencies including SERB, DST, DBT, ICMR, CSIR, and international research consortiums.",
    deliv: ["Research proposal with state-of-the-art literature review", "Rigorous scientific methodology, hypothesis, and work packages", "Equipment, consumables, and manpower itemized budget plan", "Expected research outcomes, patents, and publication milestones"]
  },
  {
    num: 890,
    title: "Academic Counseling Services",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 2000,
    max: 15000,
    desc: "One-on-one personalized academic counseling for students navigating university selection, subject specializations, thesis topics, and academic setbacks.",
    deliv: ["Comprehensive student academic aptitude and profile assessment", "Curated shortlist of target universities and specialization pathways", "Actionable study timeline and milestone roadmap", "One-on-one video advisory session with structured follow-up summary"]
  },
  {
    num: 891,
    title: "Career Guidance Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "Structured career development frameworks for institutions, encompassing psychometric career profiling, industry trend analysis, and placement mentorship.",
    deliv: ["Psychometric career assessment interpretation for student cohorts", "Industry hiring demand reports across technology, business, and sciences", "Professional resume building and LinkedIn optimization masterclass deck", "Campus placement training schedule and interview simulation guide"]
  },
  {
    num: 892,
    title: "Skill Development Training",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "National Skill Qualification Framework (NSQF) aligned vocational and technical training modules with practical assessments and industry certifications.",
    deliv: ["NSQF aligned competency training syllabus and lesson plans", "Hands-on practical training manuals with safety protocols", "Trainee skill assessment rubric and practical exam question papers", "Industry trainer onboarding guide and qualification checklist"]
  },
  {
    num: 893,
    title: "Vocational Training Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 15000,
    max: 100000,
    desc: "Specialized trade and technician training curricula covering electrical systems, CNC machining, welding, electronics repair, and automotive maintenance.",
    deliv: ["Technical trade curriculum with 70% practical workshop focus", "Machine workshop tool lists and safety maintenance manuals", "Modular skill certification levels with industry alignment", "Apprenticeship placement and industry liaison guide"]
  },
  {
    num: 894,
    title: "Entrepreneurship Training",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 15000,
    max: 100000,
    desc: "Intensive venture creation programs guiding aspiring founders through ideation, customer validation, business model canvas, and seed pitch readiness.",
    deliv: ["Step-by-step startup creation curriculum and founder workbook", "Lean canvas, customer discovery, and MVP design frameworks", "Unit economics and financial projection spreadsheet models", "Investor pitch deck template and pitch rehearsal guidelines"]
  },
  {
    num: 895,
    title: "Digital Literacy Programs",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Community digital enablement workshops teaching fundamental computer operations, smartphone utilities, internet safety, digital banking, and government apps.",
    deliv: ["Vernacular digital literacy training modules with visual guides", "Hands-on exercises for online payments (UPI) and DigiLocker usage", "Cyber hygiene, password protection, and fraud awareness checklist", "Pre and post-training digital competency assessment tool"]
  },

  // Page 42 (896 - 918: Literacy, Corporate Soft Skills, Tech Bootcamps & Workshops)
  {
    num: 896,
    title: "Financial Literacy Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "Practical financial education programs covering household budgeting, debt management, mutual funds, taxation fundamentals, and retirement planning.",
    deliv: ["Structured personal finance and investment curriculum", "Interactive budgeting and financial goal tracking calculators", "Tax savings and insurance planning advisory worksheets", "Participant workbook and session recording access"]
  },
  {
    num: 897,
    title: "Leadership Development Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Executive leadership training focused on strategic vision, cross-functional decision making, organizational empathy, and crisis leadership.",
    deliv: ["Executive leadership competency framework and 360 assessment", "Interactive case study simulations on strategic organizational crises", "Personal leadership philosophy and growth action plan", "Post-training executive coaching sessions roadmap"]
  },
  {
    num: 898,
    title: "Soft Skills Training",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "Comprehensive workplace interpersonal training covering emotional intelligence, active listening, conflict resolution, and collaborative team dynamics.",
    deliv: ["Modular soft skills workshop curriculum and facilitator guide", "Roleplay simulation scripts and peer feedback rubrics", "Workplace emotional intelligence self-assessment toolkit", "Participant resource handbook with actionable daily habits"]
  },
  {
    num: 899,
    title: "Communication Skills Training",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "Professional communication enhancement training covering assertive verbal articulation, professional business emails, cross-cultural etiquette, and meeting moderation.",
    deliv: ["Corporate communication manual with email and memo templates", "Voice modulation, body language, and articulation exercises", "Live speaking critique framework and video feedback session", "Personalized improvement scorecard for each participant"]
  },
  {
    num: 900,
    title: "Presentation Skills Training",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "High-impact presentation coaching focused on structured executive storytelling, slide deck design aesthetics, stage presence, and handling challenging Q&A.",
    deliv: ["Presentation structure masterclass guide (Hook, Story, Call-to-action)", "Slide design principles and visual hierarchy template deck", "Video recorded speech delivery critique with timekeeping training", "Tough question handling strategies and impromptu speaking framework"]
  },
  {
    num: 901,
    title: "Interview Skills Training",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 10000,
    max: 75000,
    desc: "Rigorous job interview preparation covering behavioral STAR method responses, technical competency questions, salary negotiation, and executive presence.",
    deliv: ["STAR technique competency response bank for common scenarios", "Mock interview simulation with senior industry panel feedback", "Salary negotiation scripts and total compensation review guide", "Personalized candidate strengths and weaknesses audit report"]
  },
  {
    num: 902,
    title: "Corporate Training Programs",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 300000,
    desc: "Tailored enterprise training initiatives driving workforce upskilling in project management (Agile/Scrum), design thinking, and operational efficiency.",
    deliv: ["Custom enterprise training needs analysis (TNA) report", "Tailored corporate workshop curriculum and hands-on exercises", "Pre and post training competency evaluation with ROI metrics", "Enterprise training completion certificates and LMS integration"]
  },
  {
    num: 903,
    title: "Technical Training Programs",
    cat: "technical",
    catLabel: "Engineering & Technology",
    min: 25000,
    max: 200000,
    desc: "Engineering and technology upskilling programs covering industrial automation, IoT hardware programming, embedded systems, and CAD modeling.",
    deliv: ["Engineering hardware/software hands-on laboratory manual", "Step-by-step technical tutorial slides and code repositories", "Practical capstone mini-project specifications with grading schema", "Trainer guide with troubleshooting steps for lab environments"]
  },
  {
    num: 904,
    title: "Coding Bootcamp Design",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 500000,
    desc: "Comprehensive full-stack software development bootcamp curriculum covering MERN/PERN stacks, Data Structures & Algorithms, system design, and Git CI/CD.",
    deliv: ["12-week intensive coding syllabus with daily schedule and milestones", "Over 100 coding challenges with automated unit test suites", "3 production-ready full-stack capstone project briefs", "Code review guidelines and mentor grading rubrics"]
  },
  {
    num: 905,
    title: "Data Science Bootcamp Design",
    cat: "datascience",
    catLabel: "Data Science & Analytics",
    min: 75000,
    max: 800000,
    desc: "Production-grade data science bootcamp curriculum encompassing Python data analysis, machine learning pipelines, deep learning, and cloud deployment.",
    deliv: ["End-to-end data science syllabus with real-world industry datasets", "Jupyter notebook lab assignments with solutions and grading scripts", "Kaggle-style competitive challenge design and evaluation rubric", "Portfolio project deployment guide on AWS/GCP"]
  },
  {
    num: 906,
    title: "AI/ML Training Programs",
    cat: "ai",
    catLabel: "AI & Machine Learning",
    min: 50000,
    max: 500000,
    desc: "Hands-on corporate and institutional training in modern AI covering transformer architectures, fine-tuning LLMs, retrieval augmented generation, and PyTorch.",
    deliv: ["Modern AI/ML slide decks covering neural networks to LLMs", "Ready-to-run Google Colab / Kaggle interactive code notebooks", "Hands-on RAG application project with vector database setup", "Model evaluation and ethical AI deployment best practices guide"]
  },
  {
    num: 907,
    title: "Cybersecurity Training Programs",
    cat: "cybersecurity",
    catLabel: "Cybersecurity & Ethical Hacking",
    min: 50000,
    max: 500000,
    desc: "Practical security training covering network vulnerability scanning, web application pentesting, SOC incident handling, and ISO 27001 compliance.",
    deliv: ["Hands-on ethical hacking lab exercises in virtualized environments", "Vulnerability assessment walkthroughs using industry standard tools", "Incident response playbooks and digital forensics exercise pack", "Certification prep primer (CEH / CompTIA Security+ mapping)"]
  },
  {
    num: 908,
    title: "Cloud Computing Training",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 40000,
    max: 400000,
    desc: "Multi-cloud architecture training across AWS, Azure, and GCP covering compute instances, serverless, object storage, and microservices clustering.",
    deliv: ["Cloud architecture reference patterns and hands-on lab guides", "Step-by-step console and CLI provisioning walkthroughs", "Cost optimization and security hardening best practice checklists", "Cloud certification study guide and mock test question bank"]
  },
  {
    num: 909,
    title: "DevOps Training Programs",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 40000,
    max: 400000,
    desc: "Modern DevOps engineering curriculum covering Docker containerization, Kubernetes orchestration, Terraform infrastructure as code, and GitHub Actions CI/CD.",
    deliv: ["DevOps pipeline curriculum with containerized lab environments", "Production-grade GitHub Actions and GitLab CI pipeline templates", "Kubernetes cluster configuration manifests and Helm charts", "Site Reliability Engineering (SRE) monitoring and alert setup"]
  },
  {
    num: 910,
    title: "Blockchain Training Programs",
    cat: "web3",
    catLabel: "Web3 & Blockchain",
    min: 50000,
    max: 500000,
    desc: "Comprehensive Web3 developer training covering Ethereum EVM, Solidity smart contracts, Hardhat testing, DeFi protocols, and Web3 security audits.",
    deliv: ["Web3 curriculum covering cryptography, consensus, and smart contracts", "Solidity smart contract code examples with automated tests", "Full-stack dApp frontend integration with ethers.js/wagmi", "Smart contract vulnerability exploitation and security defense lab"]
  },
  {
    num: 911,
    title: "Quantum Computing Workshops",
    cat: "quantum",
    catLabel: "Quantum Computing",
    min: 50000,
    max: 500000,
    desc: "Advanced workshops introducing quantum mechanics principles, Qiskit programming, Grover search, Shor factorization, and variational quantum eigensolvers.",
    deliv: ["Quantum computing theory slide deck and circuit algebra notes", "Interactive Jupyter notebooks running quantum simulations on Qiskit", "Hands-on quantum optimization problem formulation guide", "IBM Quantum cloud hardware execution walkthrough"]
  },
  {
    num: 912,
    title: "Research Methodology Workshops",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Specialized workshops for doctoral candidates and faculty on research design, sampling methods, qualitative/quantitative triangulation, and ethical clearances.",
    deliv: ["Research methodology workshop manual and presentation slides", "Hypothesis formulation and experimental design worksheets", "Sample size calculation and statistical test selection guide", "Research ethics and participant consent framework templates"]
  },
  {
    num: 913,
    title: "Academic Writing Workshops",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Intensive training on scientific prose structure, eliminating verbosity, citation ethics, peer review responses, and avoiding predatory publishing traps.",
    deliv: ["IMRaD manuscript structure toolkit and writing templates", "Paraphrasing and ethical citation rules avoiding plagiarism", "Effective abstract and title crafting exercise worksheets", "Journal peer review response letter drafting guide"]
  },
  {
    num: 914,
    title: "Thesis Writing Workshops",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Doctoral and master thesis coaching sessions addressing chapter progression, literature matrix synthesis, viva voce defense strategies, and LaTeX formatting.",
    deliv: ["Comprehensive thesis structuring roadmap from proposal to defense", "Literature review synthesis matrix and reference management guide", "LaTeX and Word thesis formatting template stylesheets", "Viva voce defense mock Q&A and presentation slides design"]
  },
  {
    num: 915,
    title: "Journal Publication Workshops",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Guidance on selecting indexed SCI/Scopus journals, understanding journal impact metrics, submission workflows, and editorial communication.",
    deliv: ["Scopus / Web of Science journal targeting and vetting checklist", "Journal submission checklist with cover letter templates", "Strategies for addressing major and minor revision referee remarks", "Ethical publication guidelines adhering to COPE standards"]
  },
  {
    num: 916,
    title: "Grant Writing Workshops",
    cat: "academic",
    catLabel: "Academic & Research",
    min: 10000,
    max: 75000,
    desc: "Interactive grant development workshops deconstructing funding agency calls, crafting compelling impact narratives, and drafting accurate budgets.",
    deliv: ["Grant proposal deconstruction toolkit with winning proposal samples", "Logframe and project milestone formulation worksheets", "Itemized research budget calculation spreadsheet with justification notes", "Funder review criteria scoring rubrics and mock panel exercise"]
  },
  {
    num: 917,
    title: "Business Plan Competitions",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Organization, judging framework design, mentoring pipeline, and execution of institutional and collegiate business plan competitions and venture challenges.",
    deliv: ["Competition rulebook, submission guidelines, and eligibility criteria", "Multi-stage judging rubric and investor scoring matrix", "Student venture mentoring session schedules and templates", "Final pitch event execution guide and presentation deck formats"]
  },
  {
    num: 918,
    title: "Hackathon Organization",
    cat: "software",
    catLabel: "Software & Web Development",
    min: 50000,
    max: 500000,
    desc: "Turnkey planning and execution for technical hackathons including problem statement formulation, platform setup, mentor pools, and automated code judging.",
    deliv: ["Hackathon problem statement tracks with datasets and APIs", "Participant onboarding portal and Discord/Slack community setup", "Technical evaluation criteria and automated code repo grading schema", "Sponsor branding guidelines and winner certification kit"]
  },

  // Page 43 (919 - 938: Challenges, Bootcamps & International Development)
  {
    num: 919,
    title: "Innovation Challenge Design",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Open innovation challenges connecting corporate R&D and government departments with external researchers and startup problem-solvers.",
    deliv: ["Open innovation challenge problem brief and evaluation milestones", "Intellectual Property (IP) sharing and non-disclosure framework", "Scouting and outreach strategy for technical innovator networks", "Prototype proof-of-concept evaluation protocol"]
  },
  {
    num: 920,
    title: "Startup Bootcamp Design",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Accelerated 3 to 5 day immersive startup bootcamps taking founders from problem-solution fit to minimum viable product (MVP) and demo day readiness.",
    deliv: ["Immersive 5-day bootcamp schedule, slide decks, and facilitator notes", "Daily milestone deliverable templates (Customer interviews, Figma MVP)", "Mock pitch sessions with angel investor critique criteria", "Demo day presentation templates and graduation certificates"]
  },
  {
    num: 921,
    title: "International Development Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Advisory and project documentation for multilateral cross-border development programs addressing poverty alleviation, rural infrastructure, and governance.",
    deliv: ["International development program project charter and logframe", "Multilateral funding compliance and disbursement milestones", "Cross-border stakeholder consultation and monitoring plan", "Impact assessment framework conforming to international metrics"]
  },
  {
    num: 922,
    title: "World Bank Project Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 100000,
    max: 1000000,
    desc: "Specialized project reporting conforming to World Bank Investment Project Financing (IPF) guidelines, Environmental and Social Framework (ESF), and procurement.",
    deliv: ["World Bank Project Appraisal Document (PAD) input draft", "Environmental and Social Commitment Plan (ESCP) documentation", "Economic and financial internal rate of return (EIRR/FIRR) model", "Results Framework and Monitoring indicators report"]
  },
  {
    num: 923,
    title: "UNDP Project Support",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 75000,
    max: 800000,
    desc: "Technical assistance for United Nations Development Programme (UNDP) initiatives in sustainable livelihoods, climate resilience, and democratic governance.",
    deliv: ["UNDP Country Programme Document (CPD) alignment report", "Theory of Change (ToC) diagram and results-based management matrix", "Gender equality and social inclusion (GESI) action plan", "Quarterly progress reporting and mid-term evaluation review"]
  },
  {
    num: 924,
    title: "WHO Project Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 100000,
    max: 1000000,
    desc: "Public health project documentation adhering to World Health Organization guidelines on disease control, health systems strengthening, and universal coverage.",
    deliv: ["WHO strategic framework aligned health project proposal", "Epidemiological surveillance data and burden of disease indicators", "Health systems building blocks strengthening roadmap", "Annual health program technical report with statistical annexures"]
  },
  {
    num: 925,
    title: "UNICEF Project Support",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 75000,
    max: 800000,
    desc: "Child welfare and development project support focusing on early childhood education, nutrition interventions, child protection systems, and WASH programs.",
    deliv: ["Child rights centered baseline and needs assessment study", "Water, Sanitation, and Hygiene (WASH) institutional intervention plan", "Child protection policy and safeguarding framework documentation", "Program monitoring indicator tracking and donor report"]
  },
  {
    num: 926,
    title: "FAO Project Documentation",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 75000,
    max: 800000,
    desc: "Food and Agriculture Organization (FAO) aligned documentation supporting sustainable agriculture, food security, smallholder productivity, and climate-smart farming.",
    deliv: ["Sustainable agrifood systems project document and logframe", "Smallholder farmer productivity and value chain analysis", "Climate-smart agriculture adoption metrics and training guide", "Food security and dietary diversity survey report"]
  },
  {
    num: 927,
    title: "UNESCO Project Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 75000,
    max: 800000,
    desc: "Comprehensive project dossiers for cultural heritage conservation, biosphere reserves, intangible cultural practices, and global education goals.",
    deliv: ["UNESCO World Heritage nomination or conservation dossier", "Heritage impact assessment and sustainable tourism management plan", "Intangible cultural heritage inventory and documentation archive", "Monitoring report on education for sustainable development"]
  },
  {
    num: 928,
    title: "Global Health Initiative Reports",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Documentation for multilateral global health financing mechanisms (Global Fund, Gavi, CEPI) covering immunization, tuberculosis, malaria, and pandemic response.",
    deliv: ["Grant application dossier conforming to global health fund guidelines", "Immunization and cold chain logistics operational plan", "High-risk population coverage metrics and epidemiological tracking", "Fiduciary compliance and independent verification report"]
  },
  {
    num: 929,
    title: "Climate Change Mitigation Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Technical reports and carbon offset project design documents (PDD) for renewable energy transitions, industrial decarbonization, and carbon credit issuance.",
    deliv: ["Verified Carbon Standard (VCS) or Gold Standard compliant PDD", "Greenhouse gas (GHG) baseline calculation and emissions reduction model", "Environmental and social safeguards compliance review", "Carbon credit validation and third-party verification roadmap"]
  },
  {
    num: 930,
    title: "Biodiversity Conservation Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 50000,
    max: 500000,
    desc: "Ecological studies and conservation management plans targeting wildlife corridors, endangered species habitat restoration, and wetlands protection.",
    deliv: ["Flora and fauna ecological baseline inventory and GIS maps", "Species recovery and habitat restoration action plan", "Community-based anti-poaching and eco-development framework", "Biodiversity Management Committee (BMC) People's Biodiversity Register"]
  },
  {
    num: 931,
    title: "International Trade Reports",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Comprehensive global trade investigations analyzing bilateral trade balances, tariff barriers, non-tariff sanitary measures, and export opportunities.",
    deliv: ["Bilateral trade flow and comparative advantage economic model", "Harmonized System (HS) code tariff and non-tariff barrier analysis", "Export competitiveness index across regional markets", "Policy briefing on Free Trade Agreement (FTA) utilization"]
  },
  {
    num: 932,
    title: "Cross-Border Investment Reports",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Cross-border capital deployment studies covering currency hedging, geopolitical risk assessment, bilateral investment treaty (BIT) protections, and repatriation.",
    deliv: ["Target jurisdiction macroeconomic and geopolitical risk analysis", "Foreign investment statutory approval pathway and regulatory matrix", "Currency volatility exposure and hedging strategy recommendations", "Repatriation of capital and double taxation avoidance (DTAA) review"]
  },
  {
    num: 933,
    title: "Global Market Entry Strategy",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Comprehensive market expansion roadmap for emerging international markets covering competitive moats, pricing localization, regulatory barriers, and distributors.",
    deliv: ["Target country market sizing, addressable audience, and CAGR forecast", "Entry mode analysis (Direct export, Joint venture, Wholly owned)", "Local competitor benchmarking and price positioning model", "Channel partner and distributor identification matrix"]
  },
  {
    num: 934,
    title: "International Business Plans",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 30000,
    max: 300000,
    desc: "Global business plans prepared for multinational banks, cross-border venture capital, and commercial overseas entity incorporations.",
    deliv: ["Multi-currency 5-year financial model with cross-border P&L", "Global supply chain and international logistics operational plan", "International regulatory, patent, and licensing compliance overview", "Executive presentation deck for foreign investors and board directors"]
  },
  {
    num: 935,
    title: "Global Supply Chain Reports",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Supply chain resilience and vulnerability audits analyzing multi-tier suppliers, maritime bottleneck risks, nearshoring opportunities, and inventory buffers.",
    deliv: ["End-to-end supply chain mapping and critical single-point failure analysis", "Total landed cost comparison across alternative sourcing countries", "Lead time volatility and strategic safety stock optimization model", "Supply chain geopolitical disruption contingency playbook"]
  },
  {
    num: 936,
    title: "Foreign Direct Investment Analysis",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Strategic FDI research evaluating sectoral caps, automatic versus government approval routes, repatriation mechanisms, and state-level industrial incentives.",
    deliv: ["Sectoral FDI policy review and entry condition checklist", "Comparative state-level industrial policy incentive analysis", "Foreign investment filing documentation and timeline schedule", "Post-incorporation statutory compliance and reporting guidelines"]
  },
  {
    num: 937,
    title: "International Joint Venture Reports",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Detailed advisory reports structuring international joint ventures, technology transfers, equity splits, management control, and dispute resolution mechanisms.",
    deliv: ["Joint venture governance structure and equity split model", "Technology transfer licensing terms and intellectual property ownership", "Deadlock resolution, buy-sell clauses, and exit strategy mechanisms", "Due diligence checklist for vetting cross-border joint venture partners"]
  },
  {
    num: 938,
    title: "Global Expansion Strategy",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Corporate strategic roadmap for expanding enterprise footprints into North American, European, Middle Eastern, and Southeast Asian geographic markets.",
    deliv: ["Regional market readiness and customer acquisition cost benchmarking", "Legal entity selection and corporate structuring recommendations", "Local hiring, payroll, and cultural integration roadmap", "18-month execution milestones with localized marketing budget"]
  },

  // Page 44 (939 - 960: Global Trade Compliance, SDG Projects & Social Housing)
  {
    num: 939,
    title: "Cross-Cultural Management Studies",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Empirical workplace research and organizational consulting on cross-cultural leadership, Hofstede cultural dimension modeling, and global team cohesion.",
    deliv: ["Hofstede and Trompenaars cultural dimension comparative analysis", "Cross-cultural negotiation and communication training guide", "Global team conflict resolution and collaboration protocol", "Expatriate executive cultural adaptation handbook"]
  },
  {
    num: 940,
    title: "International Marketing Strategy",
    cat: "marketing",
    catLabel: "Marketing & Media",
    min: 30000,
    max: 300000,
    desc: "Targeted international marketing campaigns localized for language nuances, consumer search behavior, foreign social channels, and cultural aesthetics.",
    deliv: ["Multi-country market customer persona and consumer behavior profile", "Localized digital marketing campaign strategy and budget allocation", "International SEO keyword mapping across regional languages", "Compliance checklist for foreign advertising regulations (GDPR/FTC)"]
  },
  {
    num: 941,
    title: "Global Brand Strategy",
    cat: "marketing",
    catLabel: "Marketing & Media",
    min: 30000,
    max: 300000,
    desc: "Worldwide brand architecture establishing consistent brand equity, localized brand naming conventions, global trademark protection, and cultural adaptation.",
    deliv: ["Global brand positioning matrix and value proposition blueprint", "Linguistic and cultural connotation audit of brand naming in 10+ languages", "International brand identity guidelines and color usage manual", "Global trademark registration and trademark search dossier"]
  },
  {
    num: 942,
    title: "International HR Strategy",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 30000,
    max: 300000,
    desc: "Global talent strategy managing remote cross-border hiring, Employer of Record (EOR) structures, expatriate relocation, and multi-country labor compliance.",
    deliv: ["Global employment models comparison (Direct entity vs EOR/PEO)", "Multi-country statutory benefits, leave policies, and termination rules", "Expatriate compensation benchmarking and cost-of-living adjustments", "International remote work policy and tax residency compliance guide"]
  },
  {
    num: 943,
    title: "Global Talent Acquisition",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "International executive search and specialized engineering talent acquisition across global innovation hubs with work visa and background verification support.",
    deliv: ["Targeted global talent sourcing pipeline and competitor mapping", "Cross-border candidate competency interview and evaluation dossier", "Work visa feasibility analysis and immigration sponsorship roadmap", "Executive onboarding and cross-timezone integration plan"]
  },
  {
    num: 944,
    title: "International Tax Planning",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 50000,
    max: 500000,
    desc: "Strategic international tax advisory covering Base Erosion and Profit Shifting (BEPS), Double Taxation Avoidance Agreements (DTAA), and withholding taxes.",
    deliv: ["OECD BEPS compliant international tax structure report", "DTAA treaty benefit analysis across parent and subsidiary jurisdictions", "Withholding tax optimization on royalties, dividends, and technical fees", "Permanent Establishment (PE) risk assessment and mitigation rules"]
  },
  {
    num: 945,
    title: "Transfer Pricing Documentation",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 50000,
    max: 500000,
    desc: "Statutory transfer pricing documentation fulfilling Master File, Local File, and Country-by-Country Reporting (CbCR) requirements with arm length benchmarking.",
    deliv: ["Transfer pricing Master File and Local File statutory documentation", "Functions, Assets, and Risks (FAR) comprehensive economic analysis", "Benchmarking search study using global databases (Prowess/TP Catalyst)", "Inter-company master service agreement and transfer pricing policy"]
  },
  {
    num: 946,
    title: "International Trade Compliance",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 30000,
    max: 300000,
    desc: "Export control and trade sanctions compliance auditing covering Dual-Use goods, SCOMET licensing, EAR/ITAR regulations, and restricted party screenings.",
    deliv: ["SCOMET and Dual-Use export control classification analysis", "Denied and sanctioned party screening workflow and protocol", "Internal Compliance Program (ICP) manual for export operations", "Trade sanctions audit report and voluntary disclosure assistance"]
  },
  {
    num: 947,
    title: "Export-Import Documentation",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 15000,
    max: 100000,
    desc: "Comprehensive preparation of commercial export documentation including Letters of Credit (LC), Commercial Invoices, Bills of Lading, and Certificates of Origin.",
    deliv: ["Complete export documentation dossier (Invoice, Packing List, BL, COO)", "UCP 600 compliant Letter of Credit (LC) vetting and discrepancy review", "Incoterms 2020 contractual risk allocation guidance", "Customs clearance pre-filing validation checklist"]
  },
  {
    num: 948,
    title: "Customs Compliance Services",
    cat: "legal",
    catLabel: "Legal & HR Advisory",
    min: 25000,
    max: 200000,
    desc: "Advisory on customs valuation, Authorized Economic Operator (AEO) certification, Free Trade Agreement tariff concessions, and dispute representation.",
    deliv: ["Customs tariff classification (HS Code) verification opinion", "Authorized Economic Operator (AEO-T1/T2) accreditation dossier", "Duty drawback and export promotion scheme (RoDTEP/EPCG) claims", "Customs valuation and Special Valuation Branch (SVB) documentation"]
  },
  {
    num: 949,
    title: "International Logistics Planning",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 30000,
    max: 300000,
    desc: "Multi-modal international freight forwarding strategy optimizing ocean container routes, air cargo consolidation, demurrage avoidance, and transit tracking.",
    deliv: ["Multi-modal freight routing and carrier benchmarking analysis", "Container utilization and load optimization plan", "Port demurrage and detention risk mitigation framework", "End-to-end international shipment tracking and KPI dashboard"]
  },
  {
    num: 950,
    title: "Global Supply Chain Optimization",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 50000,
    max: 500000,
    desc: "Advanced mathematical modeling and linear programming to optimize global distribution network footprints, warehouse locations, and freight spend.",
    deliv: ["Supply chain network footprint optimization mathematical model", "Center-of-gravity warehouse location analysis and cost trade-offs", "Freight transportation spend rationalization and vendor contracts", "Inventory holding cost reduction and safety stock re-balancing"]
  },
  {
    num: 951,
    title: "Sustainable Development Goals (SDG) Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Design and alignment of corporate CSR and municipal development initiatives with the 17 UN Sustainable Development Goals (SDGs) and national NITI Aayog indices.",
    deliv: ["Institutional SDG alignment matrix across 17 global goals", "Targeted project intervention design with verifiable indicators", "NITI Aayog SDG India Index benchmarking and gap analysis", "Comprehensive SDG impact report with community case studies"]
  },
  {
    num: 952,
    title: "SDG Impact Assessment",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Empirical evaluation measuring the tangible socioeconomic and ecological return on investment of development programs against international SDG targets.",
    deliv: ["Rigorous SDG impact assessment methodology and field surveys", "Quantitative indicator achievement scores against baseline targets", "Social Return on Investment (SROI) calculated financial ratio", "Executive dashboard for board presentation and public disclosure"]
  },
  {
    num: 953,
    title: "SDG Reporting Services",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Preparation of annual sustainability and SDG progress reports conforming to Global Reporting Initiative (GRI) Standards and SEBI BRSR guidelines.",
    deliv: ["GRI Standards compliant annual SDG and sustainability report", "SEBI Business Responsibility and Sustainability Report (BRSR) data", "Stakeholder materiality matrix and sustainability goal narrative", "Publication-ready designed annual report with verified data infographics"]
  },
  {
    num: 954,
    title: "Social Enterprise Development",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 25000,
    max: 200000,
    desc: "Business model architecture for social enterprises balancing commercial profitability with systemic positive social impact and community empowerment.",
    deliv: ["Hybrid social enterprise business model canvas and revenue strategy", "Impact measurement and management (IMM) framework", "Section 8 company incorporation and Social Stock Exchange listing guide", "Social impact investor pitch deck and financial projection model"]
  },
  {
    num: 955,
    title: "Social Innovation Projects",
    cat: "business",
    catLabel: "Business & Enterprise",
    min: 20000,
    max: 150000,
    desc: "Human-centered design thinking projects developing low-cost technological and service innovations for underserved grassroots populations.",
    deliv: ["Field ethnography and grassroots user pain-point discovery report", "Low-cost frugal innovation prototype concept and user test results", "Community co-creation workshop findings and iterative refinements", "Pilot implementation roadmap and local scaling strategy"]
  },
  {
    num: 956,
    title: "Community Development Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Comprehensive neighborhood and community upliftment initiatives incorporating clean water access, youth skill centers, public health, and women self-help groups.",
    deliv: ["Community needs assessment and asset-based development plan", "Self-Help Group (SHG) micro-livelihood training modules", "Community infrastructure maintenance governance framework", "Participatory monitoring and periodic impact review reports"]
  },
  {
    num: 957,
    title: "Rural Development Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Integrated village development plans covering agrarian market linkages, solar mini-grids, digital education centers, and watershed rejuvenation.",
    deliv: ["Gram Panchayat integrated development plan (GPDP) dossier", "Watershed and check-dam hydrological feasibility study", "Solar mini-grid and rural electrification project cost model", "Farmer Producer Organization (FPO) business setup blueprint"]
  },
  {
    num: 958,
    title: "Urban Development Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Technical reports and strategies for urban renewal, pedestrian mobility, public park restorations, waste segregation, and municipal bond financing.",
    deliv: ["Urban renewal and heritage zone revitalization master plan", "Non-motorized transport (NMT) and pedestrian sidewalk design", "Solid waste decentralized biomethanation facility report", "Municipal credit rating and municipal bond issuance advisory"]
  },
  {
    num: 959,
    title: "Slum Rehabilitation Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 25000,
    max: 200000,
    desc: "Slum redevelopment planning under PMAY (Urban) featuring in-situ rehabilitation, socio-demographic biometric surveys, and transit accommodation logistics.",
    deliv: ["Biometric household socio-economic eligibility survey register", "In-situ slum redevelopment architectural and zoning concept", "Private developer cross-subsidy and Floor Space Index (FSI) model", "Community transit accommodation and grievance redressal plan"]
  },
  {
    num: 960,
    title: "Affordable Housing Projects",
    cat: "government",
    catLabel: "Government & Public Sector",
    min: 30000,
    max: 300000,
    desc: "Detailed project reports for Economically Weaker Section (EWS) and LIG housing incorporating precast concrete technologies, subsidies, and credit-linked plans.",
    deliv: ["Pradhan Mantri Awas Yojana (PMAY) compliant DPR and financial plan", "Precast and monolithic concrete rapid construction specifications", "Credit-Linked Subsidy Scheme (CLSS) beneficiary eligibility matrix", "Township infrastructure (Water, Sewage, Solar) master layout"]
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
  const grad = GRADIENTS[(s.num - 853) % GRADIENTS.length];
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
