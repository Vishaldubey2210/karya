export type CraftCategoryKey =
  | 'all'
  | 'bed-tlm'
  | 'medical-nursing'
  | 'legal-commerce'
  | 'robotics-engineering'
  | 'science-exhibition'
  | 'handmade-gifts'

export interface CraftCategoryMeta {
  key: CraftCategoryKey
  label: string
  shortLabel: string
  icon: string
  rangeLabel: string
}

export interface SaarthiCraftItem {
  id: number
  title: string
  description: string
  minPrice: number
  maxPrice: number
  category: Exclude<CraftCategoryKey, 'all'>
  categoryLabel: string
  image: string
  deliveryDays: string
}

export const CRAFT_CATEGORIES: CraftCategoryMeta[] = [
  {
    key: 'all',
    label: 'All Saarthi Craft',
    shortLabel: 'All Craft',
    icon: 'palette',
    rangeLabel: '1–500',
  },
  {
    key: 'bed-tlm',
    label: 'B.Ed, D.El.Ed & Educational Files/TLM',
    shortLabel: 'B.Ed & TLM',
    icon: 'book',
    rangeLabel: '1–100',
  },
  {
    key: 'medical-nursing',
    label: 'Medical, Nursing, MBBS & Psychology',
    shortLabel: 'Medical & Nursing',
    icon: 'activity',
    rangeLabel: '101–200',
  },
  {
    key: 'legal-commerce',
    label: 'Legal, Commerce & Professional Files',
    shortLabel: 'Legal & Commerce',
    icon: 'scale',
    rangeLabel: '201–250',
  },
  {
    key: 'robotics-engineering',
    label: 'Robotics, Engineering & Working Models',
    shortLabel: 'Robotics & Engg',
    icon: 'bot',
    rangeLabel: '251–350',
  },
  {
    key: 'science-exhibition',
    label: 'Science Exhibition & Working Models',
    shortLabel: 'Science Exhibition',
    icon: 'cpu',
    rangeLabel: '351–450',
  },
  {
    key: 'handmade-gifts',
    label: 'Handmade Assignments, Art & Gifts',
    shortLabel: 'Art & Custom Gifts',
    icon: 'gift',
    rangeLabel: '451–500',
  },
]

const CATEGORY_LABELS: Record<Exclude<CraftCategoryKey, 'all'>, string> = {
  'bed-tlm': 'B.Ed, D.El.Ed & Educational Files/TLM',
  'medical-nursing': 'Medical, Nursing, MBBS & Psychology',
  'legal-commerce': 'Legal, Commerce & Professional Files',
  'robotics-engineering': 'Robotics, Engineering & Working Models',
  'science-exhibition': 'Science Exhibition & Working Models',
  'handmade-gifts': 'Handmade Assignments, Art & Gifts',
}

type RawCraftTuple = [number, string, string, number, number]

const RAW_BED_TLM: RawCraftTuple[] = [
  [1, 'B.Ed ICT File', 'Handmade file with practicals & charts', 600, 2000],
  [2, 'B.Ed Understanding of Self File', 'Complete handwritten/printed file', 600, 1800],
  [3, 'B.Ed Reading & Reflecting on Text', 'Detailed handwritten file', 600, 1800],
  [4, 'B.Ed Internship File (Complete)', 'All 4 phases documentation', 1000, 3500],
  [5, 'B.Ed Lesson Plan File (Set of 10)', 'Subject-specific handwritten plans', 800, 2500],
  [6, 'B.Ed Action Research File', 'Handmade project & report', 600, 2000],
  [7, 'B.Ed Case Study File', 'Detailed case study documentation', 600, 2000],
  [8, 'B.Ed Psychology Practical File', 'Handmade experiments & reports', 700, 2200],
  [9, 'B.Ed Pedagogy Subject File', 'Subject-specific handmade file', 800, 2500],
  [10, 'TLM English (Flashcards)', 'Hand-painted teaching aids', 300, 1200],
  [11, 'TLM Maths (Geo-Board)', 'Wooden/cardboard working aid', 400, 1500],
  [12, 'TLM Science (Human Skeleton)', '3D handmade model', 800, 2500],
  [13, 'TLM Science (Digestive System)', 'Clay/thermocol model', 700, 2000],
  [14, 'TLM Science (Water Cycle)', 'Working model with moving parts', 600, 1800],
  [15, 'TLM Social Studies (Map of India)', 'Handmade topographical map', 500, 1500],
  [16, 'TLM Hindi (Varnamala Chart)', 'Hand-painted chart', 300, 1000],
  [17, 'TLM EVS (Food Pyramid)', 'Paper craft model', 400, 1200],
  [18, 'TLM Computer (Input/Output)', 'Cardboard model', 400, 1500],
  [19, 'TLM Kindergarten (Shape Sorting)', 'Wooden/cardboard toy', 500, 1500],
  [20, 'Special Education Sensory Board', 'Tactile handmade board', 800, 2500],
  [21, 'B.Ed Micro Teaching File', 'Handmade observation file', 500, 1500],
  [22, 'B.Ed Simulated Teaching File', 'Detailed handmade file', 500, 1500],
  [23, 'B.Ed School Observation File', 'Handwritten report', 500, 1500],
  [24, 'TLM Hindi (Matra Chart)', 'Hand-painted teaching aid', 300, 1000],
  [25, 'TLM English (Action Verb Wheel)', 'Interactive handmade wheel', 400, 1200],
  [26, 'TLM Science (Solar System Wheel)', 'Rotating paper model', 500, 1500],
  [27, 'TLM Maths (Abacus)', 'Wooden beads counting aid', 500, 1500],
  [28, 'TLM Maths (Fraction Kit)', 'Handmade fraction tiles', 400, 1200],
  [29, 'TLM Science (Lung Model)', 'Balloon-based breathing model', 600, 1800],
  [30, 'TLM EVS (Life Cycle of Butterfly)', '3D handmade model', 500, 1500],
  [31, 'B.Ed Yoga Education File', 'Handmade/printed practical file', 500, 1500],
  [32, 'B.Ed Health & Physical Edu File', 'Complete documentation', 500, 1500],
  [33, 'B.Ed Language Across Curriculum', 'Detailed academic file', 600, 1800],
  [34, 'B.Ed Gender, School & Society', 'Handmade project file', 600, 1800],
  [35, 'B.Ed Creating an Inclusive School', 'Handwritten/printed file', 600, 1800],
  [36, 'B.Ed Knowledge & Curriculum', 'Academic documentation', 600, 1800],
  [37, 'B.Ed Assessment for Learning', 'Practical file', 600, 1800],
  [38, 'D.El.Ed Practical File', 'Complete handmade file', 500, 1500],
  [39, 'Nursery Teacher Training (NTT) File', 'Handmade TLM & file', 500, 1500],
  [40, 'TLM Science (Magnetic Poles)', 'Working model', 400, 1200],
  [41, 'TLM Science (Electric Circuit)', 'Working model', 400, 1200],
  [42, 'TLM Maths (Place Value Chart)', 'Hand-painted chart', 300, 1000],
  [43, 'TLM English (Story Sequencing)', 'Handmade cards', 400, 1200],
  [44, 'TLM Hindi (Sangya Chart)', 'Educational chart', 300, 1000],
  [45, 'TLM Science (Human Eye)', '3D Anatomy model', 700, 2000],
  [46, 'TLM Science (Human Ear)', '3D Anatomy model', 700, 2000],
  [47, 'TLM Science (Plant Cell)', '3D handmade model', 600, 1800],
  [48, 'TLM Science (Animal Cell)', '3D handmade model', 600, 1800],
  [49, 'TLM Social Studies (Landforms)', '3D mountain/river model', 600, 1800],
  [50, 'TLM Social Studies (Types of Houses)', '3D house models', 600, 1800],
  [51, 'TLM EVS (Parts of Plant)', 'Real leaf/flower display', 400, 1200],
  [52, 'TLM EVS (Weather Chart)', 'Interactive chart', 300, 1000],
  [53, 'TLM Maths (Clock Model)', 'Working wooden/cardboard clock', 400, 1200],
  [54, 'TLM Maths (Multiplication Wheel)', 'Spinning educational toy', 300, 1000],
  [55, 'TLM English (Punctuation Board)', 'Interactive board', 400, 1200],
  [56, 'TLM Computer (Keyboard Model)', 'Cardboard interactive model', 300, 1000],
  [57, 'TLM Art (Color Wheel)', 'Hand-painted chart', 300, 1000],
  [58, 'TLM Music (Instrument Models)', 'Handmade shaker/drum', 400, 1200],
  [59, 'TLM Physical Edu (Yoga Chart)', 'Hand-painted chart', 300, 1000],
  [60, 'TLM Science (Brain Structure)', '3D Clay model', 700, 2000],
  [61, 'B.Ed Philosophy of Education File', 'Academic project', 500, 1500],
  [62, 'B.Ed Sociological Foundations File', 'Academic project', 500, 1500],
  [63, 'B.Ed Historical Foundations File', 'Academic project', 500, 1500],
  [64, 'B.Ed Educational Technology File', 'Handmade models + report', 600, 1800],
  [65, 'B.Ed Guidance & Counselling File', 'Detailed file', 500, 1500],
  [66, 'TLM English (Vocabulary Tree)', 'Classroom display model', 400, 1200],
  [67, 'TLM Hindi (Muhavare Chart)', 'Hand-painted chart', 300, 1000],
  [68, 'TLM Science (Human Heart)', '3D model', 800, 2500],
  [69, 'TLM Science (Kidney)', '3D model', 600, 1800],
  [70, 'TLM Science (Liver)', '3D model', 600, 1800],
  [71, 'TLM Science (Stomach)', '3D model', 600, 1800],
  [72, 'TLM Science (Skin Layers)', '3D model', 600, 1800],
  [73, 'TLM Science (Skeleton Hand)', 'Articulated model', 500, 1500],
  [74, 'TLM Science (Skeleton Foot)', 'Articulated model', 500, 1500],
  [75, 'TLM Science (DNA Structure)', 'Clay/pipe cleaner model', 500, 1500],
  [76, 'TLM Maths (3D Shapes)', 'Wooden/cardboard solids', 400, 1200],
  [77, 'TLM Maths (Number Line)', 'Floor/desk display', 300, 1000],
  [78, 'TLM Maths (Money Kit)', 'Handmade currency notes/coins', 400, 1200],
  [79, 'TLM English (Alphabet Puzzle)', 'Wooden/cardboard puzzle', 400, 1200],
  [80, 'TLM Kindergarten (Counting Board)', 'Wooden interactive board', 400, 1200],
  [81, 'Special Edu (Braille Chart)', 'Handmade tactile chart', 500, 1500],
  [82, 'Special Edu (Sign Language)', 'Hand-painted chart', 400, 1200],
  [83, 'B.Ed Community Service File', 'Handwritten report', 500, 1500],
  [84, 'B.Ed SUPW File', 'Socially Useful Productive Work', 500, 1500],
  [85, 'B.Ed Art Education File', 'Handmade portfolio', 500, 1500],
  [86, 'B.Ed Work Education File', 'Practical report', 500, 1500],
  [87, 'TLM Science (Wind Vane)', 'Working weather model', 400, 1200],
  [88, 'TLM Science (Rain Gauge)', 'Working measurement model', 400, 1200],
  [89, 'TLM Science (Compass)', 'Handmade working compass', 400, 1200],
  [90, "TLM Science (Newton's Disk)", 'Working color wheel', 400, 1200],
  [91, 'TLM Science (Periscope)', 'Cardboard working model', 400, 1200],
  [92, 'TLM Science (Kaleidoscope)', 'Handmade visual model', 400, 1200],
  [93, 'TLM Science (Pin Hole Camera)', 'Working light model', 400, 1200],
  [94, 'TLM Maths (Protractor)', 'Handmade geometry tool', 300, 1000],
  [95, 'TLM Maths (T-square)', 'Handmade drawing tool', 300, 1000],
  [96, 'TLM English (Sight Words)', 'Flashcards set', 300, 1000],
  [97, 'TLM English (Phonics Wheel)', 'Interactive reading aid', 400, 1200],
  [98, 'TLM Hindi (Kriya Chart)', 'Educational chart', 300, 1000],
  [99, 'TLM EVS (Seasons Wheel)', 'Interactive weather model', 400, 1200],
  [100, 'TLM EVS (Animal Kingdom)', '3D classification tree', 500, 1500],
]

const RAW_MEDICAL_NURSING: RawCraftTuple[] = [
  [101, 'MBBS Anatomy Practical File', 'Handmade diagrams + theory', 800, 2500],
  [102, 'MBBS Physiology Practical File', 'Complete handwritten file', 800, 2500],
  [103, 'MBBS Pathology Practical File', 'Slides & diagrams documentation', 800, 2500],
  [104, 'MBBS Pharmacology File', 'Drug charts & practicals', 800, 2500],
  [105, 'MBBS Microbiology File', 'Culture & tests documentation', 800, 2500],
  [106, 'MBBS Forensic Medicine File', 'Handwritten medico-legal file', 800, 2500],
  [107, 'MBBS Community Medicine File', 'Survey & report file', 800, 2500],
  [108, 'BDS Dental Anatomy File', 'Tooth models & charts', 800, 2500],
  [109, 'BDS Oral Pathology File', 'Disease charts & models', 800, 2500],
  [110, 'BAMS Ayurveda File', 'Herbal models & charts', 700, 2000],
  [111, 'Nursing Fundamentals File', 'Procedures & charts', 600, 1800],
  [112, 'Nursing Anatomy Model (Torso)', 'Full body dissectible model', 3000, 9000],
  [113, 'Nursing Anatomy Model (Heart)', 'Enlarged dissectible heart', 1200, 4000],
  [114, 'Nursing Anatomy Model (Brain)', 'Enlarged dissectible brain', 1200, 4000],
  [115, 'Nursing Anatomy Model (Lungs)', 'Working/dissectible lungs', 1000, 3000],
  [116, 'Nursing Anatomy Model (Kidney)', 'Enlarged kidney model', 800, 2500],
  [117, 'Nursing Anatomy Model (Eye)', 'Enlarged eye model', 700, 2000],
  [118, 'Nursing Anatomy Model (Ear)', 'Enlarged ear model', 700, 2000],
  [119, 'Nursing Anatomy Model (Skin)', 'Layer cross-section model', 700, 2000],
  [120, 'Nursing Anatomy Model (Skeleton)', 'Life-size/mini skeleton', 2000, 6000],
  [121, 'Nursing Anatomy Model (Pelvis)', 'Female/Male pelvis model', 1500, 4000],
  [122, 'Nursing Anatomy Model (Fetus)', 'Fetal development model', 1200, 3500],
  [123, 'Nursing Anatomy Model (Uterus)', 'Normal & prolapse models', 800, 2500],
  [124, 'Nursing Procedure (IV Cannulation)', 'Practice pad', 600, 1800],
  [125, 'Nursing Procedure (Suturing)', 'Silicone practice pad', 600, 1800],
  [126, 'Nursing Procedure (Injection)', 'Practice pad', 500, 1500],
  [127, 'Nursing Procedure (Catheterization)', 'Male/Female model', 1000, 3000],
  [128, 'Nursing Procedure (Enema)', 'Simulated model', 800, 2500],
  [129, 'Nursing Procedure (Oxygen Therapy)', 'Mask & tube setup', 600, 1800],
  [130, 'Nursing Procedure (Blood Transfusion)', 'Simulated IV setup', 700, 2000],
  [131, 'Nursing Procedure (Wound Dressing)', 'Simulated wound pad', 500, 1500],
  [132, 'Nursing Procedure (Tracheostomy)', 'Simulated neck model', 1200, 3500],
  [133, 'Nursing Doll (Paediatric)', 'Handmade/hybrid care doll', 1000, 3000],
  [134, "Psychology (Maslow's Pyramid)", '3D handmade pyramid', 500, 1500],
  [135, "Psychology (Freud's Iceberg)", '3D handmade model', 500, 1500],
  [136, 'Psychology (Neuron Model)', '3D structure model', 600, 1800],
  [137, 'Psychology (Synapse Model)', 'Working transmission model', 700, 2200],
  [138, 'Psychology (Brain Lobes Model)', '3D color-coded model', 600, 2000],
  [139, 'Psychology (Limbic System)', '3D internal brain model', 700, 2200],
  [140, 'Psychology (Endocrine Glands)', '3D body placement model', 700, 2200],
  [141, 'Psychology (Classical Condition)', 'Working bell/dog model', 600, 1800],
  [142, 'Psychology (Operant Condition)', 'Skinner box handmade model', 700, 2000],
  [143, 'Psychology (Memory Curve Chart)', 'Hand-painted chart', 300, 1000],
  [144, 'Psychology (Dream Analysis Board)', 'Collage/creative board', 400, 1200],
  [145, 'Psychology (Personality Types)', 'Interactive wheel chart', 400, 1200],
  [146, 'Psychology (IQ Test Models)', 'Handmade puzzle blocks', 500, 1500],
  [147, 'Psychology (Projective Tests)', 'Inkblot cards handmade', 400, 1200],
  [148, 'Medical Chart (Digestive System)', 'Large hand-painted chart', 500, 1500],
  [149, 'Medical Chart (Respiratory System)', 'Large hand-painted chart', 500, 1500],
  [150, 'Medical Chart (Circulatory System)', 'Large hand-painted chart', 500, 1500],
  [151, 'Medical Chart (Nervous System)', 'Large hand-painted chart', 500, 1500],
  [152, 'Medical Chart (Skeletal System)', 'Large hand-painted chart', 500, 1500],
  [153, 'Medical Chart (Muscular System)', 'Large hand-painted chart', 500, 1500],
  [154, 'Medical Chart (Endocrine System)', 'Large hand-painted chart', 500, 1500],
  [155, 'Medical Chart (Excretory System)', 'Large hand-painted chart', 500, 1500],
  [156, 'Medical Chart (Reproductive System)', 'Large hand-painted chart', 500, 1500],
  [157, 'Medical Chart (Lymphatic System)', 'Large hand-painted chart', 500, 1500],
  [158, 'Medical Chart (Sense Organs)', 'Large hand-painted chart', 500, 1500],
  [159, 'Medical Chart (Cell Structure)', 'Large hand-painted chart', 400, 1200],
  [160, 'Medical Chart (Bone Structure)', 'Large hand-painted chart', 400, 1200],
  [161, 'Medical Chart (Blood Composition)', 'Large hand-painted chart', 400, 1200],
  [162, 'Medical Chart (Heart Diseases)', 'Large hand-painted chart', 500, 1500],
  [163, 'Medical Chart (Cancer Types)', 'Large hand-painted chart', 500, 1500],
  [164, 'Medical Chart (Diabetes Management)', 'Large hand-painted chart', 500, 1500],
  [165, 'Medical Chart (First Aid Guide)', 'Large hand-painted chart', 400, 1200],
  [166, 'Medical Chart (CPR Steps)', 'Large hand-painted chart', 400, 1200],
  [167, 'Medical Chart (Vaccination Schedule)', 'Large hand-painted chart', 400, 1200],
  [168, 'Medical Chart (Common Diseases)', 'Large hand-painted chart', 400, 1200],
  [169, 'Nursing Practical File (MSN)', 'Medical Surgical Nursing file', 800, 2500],
  [170, 'Nursing Practical File (OBG)', 'Obstetrics file', 800, 2500],
  [171, 'Nursing Practical File (Pediatrics)', 'Child health file', 800, 2500],
  [172, 'Nursing Practical File (Psychiatry)', 'Mental health file', 800, 2500],
  [173, 'Nursing Practical File (Community)', 'Community health file', 800, 2500],
  [174, 'Anatomy Bone Model (Femur)', 'Handmade bone structure', 500, 1500],
  [175, 'Anatomy Bone Model (Skull)', 'Handmade skull structure', 800, 2500],
  [176, 'Anatomy Bone Model (Spine)', 'Handmade vertebral column', 800, 2500],
  [177, 'Anatomy Joint Model (Knee)', 'Working joint model', 600, 1800],
  [178, 'Anatomy Joint Model (Shoulder)', 'Working joint model', 600, 1800],
  [179, 'Anatomy Joint Model (Hip)', 'Working joint model', 600, 1800],
  [180, 'Anatomy Muscle Model (Arm)', 'Handmade muscle structure', 600, 1800],
  [181, 'Anatomy Muscle Model (Leg)', 'Handmade muscle structure', 600, 1800],
  [182, 'Anatomy Muscle Model (Torso)', 'Handmade muscle structure', 1000, 3000],
  [183, 'Anatomy Teeth Model', 'Handmade dental structure', 500, 1500],
  [184, 'Anatomy Tongue Model', 'Handmade papillae structure', 400, 1200],
  [185, 'Anatomy Nose Model', 'Handmade internal structure', 500, 1500],
  [186, 'Anatomy Throat Model', 'Handmade internal structure', 500, 1500],
  [187, 'Anatomy Stomach Model', 'Handmade digestive structure', 700, 2000],
  [188, 'Anatomy Intestine Model', 'Handmade digestive structure', 800, 2500],
  [189, 'Anatomy Liver Model', 'Handmade internal structure', 600, 1800],
  [190, 'Anatomy Pancreas Model', 'Handmade internal structure', 500, 1500],
  [191, 'Anatomy Spleen Model', 'Handmade internal structure', 500, 1500],
  [192, 'Anatomy Gallbladder Model', 'Handmade internal structure', 500, 1500],
  [193, 'Anatomy Thyroid Model', 'Handmade internal structure', 500, 1500],
  [194, 'Anatomy Adrenal Gland Model', 'Handmade internal structure', 500, 1500],
  [195, 'Psychology Case Study File', 'Detailed handwritten report', 700, 2000],
  [196, 'Psychology Practical File', 'Complete experiments file', 700, 2000],
  [197, 'Psychology Testing File', 'Reports & analysis', 700, 2000],
  [198, 'Nursing Drug Study File', 'Handwritten drug charts', 600, 1800],
  [199, 'Nursing Care Plan File', 'Handwritten care plans', 600, 1800],
  [200, 'Nursing Case Presentation File', 'Complete patient study', 800, 2500],
]

const RAW_LEGAL_COMMERCE: RawCraftTuple[] = [
  [201, 'Law Practical File (Sem 1-10)', 'Complete handmade file', 800, 2500],
  [202, 'Legal Methods Case Study File', 'Detailed case analysis', 700, 2000],
  [203, 'Moot Court Memorial File', 'Petitioner/Respondent file', 1000, 3000],
  [204, 'Court Visit Report File', 'Handwritten observation report', 600, 1800],
  [205, 'Law Internship Report File', 'Complete documentation', 800, 2500],
  [206, 'Consumer Protection Act File', 'Handmade project', 600, 1800],
  [207, 'IPC Practical File', 'Handwritten sections & cases', 700, 2000],
  [208, 'CrPC Practical File', 'Handwritten procedures', 700, 2000],
  [209, 'CPC Practical File', 'Handwritten procedures', 700, 2000],
  [210, 'Law of Evidence File', 'Handwritten case laws', 700, 2000],
  [211, 'Constitutional Law File', 'Fundamental rights project', 700, 2000],
  [212, 'Contract Law File', 'Case studies & drafts', 700, 2000],
  [213, 'Family Law File', 'Case studies & drafts', 700, 2000],
  [214, 'Property Law File', 'Case studies & drafts', 700, 2000],
  [215, 'Company Law File', 'Case studies & drafts', 700, 2000],
  [216, 'Environmental Law File', 'Project & case studies', 700, 2000],
  [217, 'Human Rights Law File', 'Project & case studies', 700, 2000],
  [218, 'Cyber Law File', 'Project & case studies', 700, 2000],
  [219, 'BBA Practical File', 'Complete business administration', 600, 1800],
  [220, 'B.Com Practical File', 'Complete commerce file', 600, 1800],
  [221, 'MBA Practical File', 'Management case studies', 800, 2500],
  [222, 'Business Environment File', 'Handmade project', 600, 1800],
  [223, 'Marketing Management File', 'Handmade project', 600, 1800],
  [224, 'Financial Management File', 'Handmade project', 600, 1800],
  [225, 'Human Resource File', 'Handmade project', 600, 1800],
  [226, 'Operations Management File', 'Handmade project', 600, 1800],
  [227, 'Business Ethics File', 'Handmade project', 600, 1800],
  [228, 'Entrepreneurship File', 'Handmade project', 600, 1800],
  [229, 'Marketing Research File', 'Survey & report', 700, 2000],
  [230, 'Consumer Behaviour File', 'Analysis project', 700, 2000],
  [231, 'Financial Accounting File', 'Handwritten ledgers', 600, 1800],
  [232, 'Cost Accounting File', 'Handwritten calculations', 600, 1800],
  [233, 'Income Tax File', 'Handwritten calculations', 600, 1800],
  [234, 'GST Practical File', 'Handwritten calculations', 600, 1800],
  [235, 'Auditing File', 'Handwritten project', 600, 1800],
  [236, 'Banking & Insurance File', 'Project', 600, 1800],
  [237, 'Stock Market File', 'Project', 600, 1800],
  [238, 'Business Communication File', 'Handmade project', 500, 1500],
  [239, 'Office Management File', 'Handmade project', 500, 1500],
  [240, 'Company Law (Commerce) File', 'Project', 600, 1800],
  [241, 'Legal Drafting File (Set)', 'Handwritten agreements', 800, 2500],
  [242, 'Legal Notice Drafting File', 'Handwritten notices', 500, 1500],
  [243, 'Affidavit Drafting File', 'Handwritten affidavits', 500, 1500],
  [244, 'Petition Drafting File', 'Handwritten petitions', 800, 2500],
  [245, 'Plaint Drafting File', 'Handwritten plaints', 800, 2500],
  [246, 'Written Statement File', 'Handwritten statements', 800, 2500],
  [247, 'Arbitration Drafting File', 'Handwritten agreements', 800, 2500],
  [248, 'Mediation Drafting File', 'Handwritten agreements', 800, 2500],
  [249, 'Settlement Drafting File', 'Handwritten agreements', 800, 2500],
  [250, 'Legal File (Custom)', 'Custom-made legal documentation', 1000, 3500],
]

const RAW_ROBOTICS_ENGINEERING: RawCraftTuple[] = [
  [251, 'Smart Dustbin (Sensor)', 'Working IoT/Electronics model', 1500, 4500],
  [252, 'Line Following Robot', 'Working Arduino/Robotics model', 1500, 5000],
  [253, 'Obstacle Avoiding Robot', 'Working Arduino/Robotics model', 1500, 5000],
  [254, 'Bluetooth Controlled Car', 'Working Robotics model', 1800, 5500],
  [255, 'Voice Controlled Robot', 'Working Robotics model', 2000, 6500],
  [256, 'Robotic Arm (Hydraulic)', 'Working mechanics model', 1800, 5500],
  [257, 'Hydraulic JCB Model', 'Working mechanics model', 1500, 4500],
  [258, 'Hydraulic Lift Model', 'Working mechanics model', 1000, 3000],
  [259, 'Solar Tracker Model', 'Working renewable energy model', 1500, 4500],
  [260, 'Wind Turbine Model', 'Working renewable energy model', 1000, 3000],
  [261, 'Hydroelectric Dam Model', 'Working renewable energy model', 1500, 4500],
  [262, 'Smart Street Light (LDR)', 'Working electronics model', 800, 2500],
  [263, 'Water Level Indicator', 'Working electronics model', 700, 2000],
  [264, 'Fire Alarm Model', 'Working electronics model', 600, 1800],
  [265, 'Smart Home Model', 'Working IoT/Miniature model', 2500, 8000],
  [266, 'Smart City Model', 'Working IoT/Miniature model', 3000, 10000],
  [267, 'Smart Village Model', 'Working Miniature model', 2500, 8000],
  [268, 'Conveyor Belt Model', 'Working mechanics model', 1200, 3500],
  [269, 'Escalator Model', 'Working mechanics model', 1500, 4500],
  [270, 'Elevator Model', 'Working mechanics model', 1200, 3500],
  [271, 'Tower Crane Model', 'Working mechanics model', 1000, 3000],
  [272, 'Suspension Bridge Model', 'Architectural/Engineering model', 1500, 4500],
  [273, 'Arch Bridge Model', 'Architectural/Engineering model', 1200, 3500],
  [274, 'Earthquake Resistant Building', 'Architectural/Engineering model', 1500, 4500],
  [275, 'Chandrayaan-3 Lander Model', 'Space/Engineering model', 2000, 6500],
  [276, 'Mars Rover Model', 'Space/Engineering model', 1800, 5500],
  [277, 'Satellite Model (Working)', 'Space/Engineering model', 1500, 4500],
  [278, 'Drone Model (Working)', 'Aerospace/Robotics model', 3500, 12000],
  [279, 'RC Plane Model', 'Aerospace/Working model', 2000, 6500],
  [280, 'Steam Engine Model', 'Mechanics/Thermodynamics model', 1500, 4500],
  [281, 'Stirling Engine Model', 'Mechanics/Thermodynamics model', 1800, 5500],
  [282, '4-Stroke Engine Model', 'Mechanics model', 1500, 4500],
  [283, '2-Stroke Engine Model', 'Mechanics model', 1200, 3500],
  [284, 'Gear Box Model', 'Mechanics model', 1000, 3000],
  [285, 'Differential Gear Model', 'Mechanics model', 1200, 3500],
  [286, 'Clutch Mechanism Model', 'Mechanics model', 1000, 3000],
  [287, 'Brake System Model', 'Mechanics model', 1000, 3000],
  [288, 'Steering System Model', 'Mechanics model', 1200, 3500],
  [289, 'Suspension System Model', 'Mechanics model', 1000, 3000],
  [290, 'Solar Oven Model', 'Renewable energy model', 800, 2500],
  [291, 'Solar Cooker Model', 'Renewable energy model', 800, 2500],
  [292, 'Solar Water Heater Model', 'Renewable energy model', 1000, 3000],
  [293, 'Biogas Plant Model', 'Renewable energy model', 1200, 3500],
  [294, 'Water Filtration Model', 'Environmental model', 800, 2500],
  [295, 'Rainwater Harvesting Model', 'Environmental model', 800, 2500],
  [296, 'Waste Segregation Model', 'Environmental model', 700, 2000],
  [297, 'Air Purifier Model', 'Environmental model', 1000, 3000],
  [298, 'Water Purifier Model', 'Environmental model', 1000, 3000],
  [299, 'Vacuum Cleaner Model', 'Working mechanics model', 800, 2500],
  [300, 'Air Cooler Model', 'Working mechanics model', 900, 2800],
  [301, 'Cotton Candy Machine Model', 'Working mechanics model', 800, 2500],
  [302, 'Popcorn Machine Model', 'Working mechanics model', 800, 2500],
  [303, 'Hydraulic Press Model', 'Working mechanics model', 1000, 3000],
  [304, 'Hydraulic Brake Model', 'Working mechanics model', 1000, 3000],
  [305, 'Pneumatic System Model', 'Working mechanics model', 1200, 3500],
  [306, 'Vacuum Brake Model', 'Working mechanics model', 1000, 3000],
  [307, 'Air Compressor Model', 'Working mechanics model', 1000, 3000],
  [308, 'Water Pump Model', 'Working mechanics model', 800, 2500],
  [309, 'Generator Model', 'Working electronics model', 800, 2500],
  [310, 'Motor Model', 'Working electronics model', 600, 1800],
  [311, 'Transformer Model', 'Working electronics model', 600, 1800],
  [312, 'Substation Model', 'Working electronics model', 1000, 3000],
  [313, 'Transmission Tower Model', 'Working electronics model', 800, 2500],
  [314, 'Smart Grid Model', 'Working electronics model', 1500, 4500],
  [315, 'Nuclear Power Plant Model', 'Working miniature model', 2000, 6500],
  [316, 'Thermal Power Plant Model', 'Working miniature model', 1800, 5500],
  [317, 'Geothermal Plant Model', 'Working miniature model', 1500, 4500],
  [318, 'Tidal Energy Model', 'Working miniature model', 1500, 4500],
  [319, 'Solar Panel Working Model', 'Renewable energy model', 700, 2000],
  [320, 'Wind Mill Working Model', 'Renewable energy model', 800, 2500],
  [321, 'Hand Pump Model', 'Mechanics model', 500, 1500],
  [322, 'Water Wheel Model', 'Mechanics model', 600, 1800],
  [323, 'Periscope Model', 'Optics model', 400, 1200],
  [324, 'Telescope Model', 'Optics model', 800, 2500],
  [325, 'Microscope Model', 'Optics model', 800, 2500],
  [326, 'Kaleidoscope Model', 'Optics model', 400, 1200],
  [327, 'Pin Hole Camera Model', 'Optics model', 400, 1200],
  [328, "Newton's Disk Model", 'Optics model', 400, 1200],
  [329, "Newton's Cradle Model", 'Mechanics model', 500, 1500],
  [330, 'Pulley System Model', 'Mechanics model', 600, 1800],
  [331, 'Simple Circuit Model', 'Electronics model', 300, 1000],
  [332, 'Series/Parallel Circuit Model', 'Electronics model', 400, 1200],
  [333, 'Electromagnet Model', 'Electronics model', 400, 1200],
  [334, 'Electric Bell Model', 'Electronics model', 400, 1200],
  [335, 'Fire Alarm Model (Electronics)', 'Electronics model', 500, 1500],
  [336, 'Water Level Alarm Model', 'Electronics model', 500, 1500],
  [337, 'Rain Alarm Model', 'Electronics model', 400, 1200],
  [338, 'Earthquake Alarm Model', 'Electronics model', 500, 1500],
  [339, 'Automatic Door Model', 'Electronics model', 1000, 3000],
  [340, 'Automatic Light Model', 'Electronics model', 600, 1800],
  [341, 'Automatic Fan Model', 'Electronics model', 600, 1800],
  [342, 'Automatic Water Tap Model', 'Electronics model', 800, 2500],
  [343, 'Smart Parking Model', 'IoT/Miniature model', 1800, 5500],
  [344, 'Traffic Light Model', 'Electronics model', 800, 2500],
  [345, 'Railway Gate Model', 'Electronics model', 1000, 3000],
  [346, 'Metro Train Model', 'Mechanics/Architecture model', 1200, 3500],
  [347, 'Monorail Model', 'Mechanics/Architecture model', 1200, 3500],
  [348, 'Cable Car Model', 'Mechanics/Architecture model', 1000, 3000],
  [349, 'Ropeway Model', 'Mechanics/Architecture model', 1000, 3000],
  [350, 'Ferris Wheel Model', 'Mechanics/Architecture model', 800, 2500],
]

const RAW_SCIENCE_EXHIBITION: RawCraftTuple[] = [
  [351, 'Water Cycle Model', 'Working science model', 600, 1800],
  [352, 'Rainwater Harvesting Model (Science)', 'Working environmental model', 700, 2000],
  [353, 'Volcano Eruption Model', 'Chemistry working model', 500, 1500],
  [354, 'Solar System Model', 'Rotating astronomy model', 1200, 3500],
  [355, 'Human Heart Model', '3D biology model', 1200, 3500],
  [356, 'Human Lungs Model', 'Working biology model', 800, 2500],
  [357, 'Human Brain Model', '3D biology model', 800, 2500],
  [358, 'Human Eye Model', '3D biology model', 600, 1800],
  [359, 'Human Ear Model', '3D biology model', 600, 1800],
  [360, 'Human Skin Model', '3D biology model', 700, 2000],
  [361, 'Human Kidney Model', '3D biology model', 700, 2000],
  [362, 'Human Digestive System', '3D biology model', 800, 2500],
  [363, 'Human Respiratory System', '3D biology model', 800, 2500],
  [364, 'Human Circulatory System', '3D biology model', 900, 2800],
  [365, 'Human Nervous System', '3D biology model', 1000, 3000],
  [366, 'Human Skeleton Model (Mini)', '3D biology model', 1000, 3000],
  [367, 'Human Skeleton Model (Life)', '3D biology model', 2500, 8000],
  [368, 'DNA Structure Model', '3D chemistry/biology model', 500, 1500],
  [369, 'RNA Structure Model', '3D chemistry/biology model', 500, 1500],
  [370, 'Plant Cell Model', '3D biology model', 600, 1800],
  [371, 'Animal Cell Model', '3D biology model', 600, 1800],
  [372, 'Bacteria Model', '3D biology model', 500, 1500],
  [373, 'Virus Model', '3D biology model', 500, 1500],
  [374, 'Mitosis Model', '3D biology model', 700, 2000],
  [375, 'Meiosis Model', '3D biology model', 700, 2000],
  [376, 'Photosynthesis Model', 'Working biology model', 700, 2000],
  [377, 'Transpiration Model', 'Working biology model', 600, 1800],
  [378, 'Pollination Model', 'Working biology model', 600, 1800],
  [379, 'Seed Germination Model', 'Working biology model', 500, 1500],
  [380, 'Plant Life Cycle Model', '3D biology model', 600, 1800],
  [381, 'Frog Life Cycle Model', '3D biology model', 600, 1800],
  [382, 'Butterfly Life Cycle Model', '3D biology model', 600, 1800],
  [383, 'Food Chain Model', '3D environmental model', 600, 1800],
  [384, 'Food Web Model', '3D environmental model', 700, 2000],
  [385, 'Ecosystem Model (Forest)', '3D environmental model', 1000, 3000],
  [386, 'Ecosystem Model (Desert)', '3D environmental model', 1000, 3000],
  [387, 'Ecosystem Model (Aquatic)', '3D environmental model', 1200, 3500],
  [388, 'Water Pollution Model', 'Working environmental model', 800, 2500],
  [389, 'Air Pollution Model', 'Working environmental model', 800, 2500],
  [390, 'Soil Erosion Model', 'Working environmental model', 700, 2000],
  [391, 'Deforestation Model', 'Working environmental model', 800, 2500],
  [392, 'Greenhouse Effect Model', 'Working environmental model', 800, 2500],
  [393, 'Ozone Depletion Model', 'Working environmental model', 800, 2500],
  [394, 'Acid Rain Model', 'Working environmental model', 700, 2000],
  [395, 'Global Warming Model', 'Working environmental model', 900, 2800],
  [396, 'Solar Eclipse Model', 'Working astronomy model', 600, 1800],
  [397, 'Lunar Eclipse Model', 'Working astronomy model', 600, 1800],
  [398, 'Day & Night Model', 'Working astronomy model', 500, 1500],
  [399, 'Phases of Moon Model', 'Working astronomy model', 500, 1500],
  [400, 'Seasons Model', 'Working astronomy model', 600, 1800],
  [401, 'Tides Model', 'Working astronomy model', 600, 1800],
  [402, 'Rocket Model (Water)', 'Working physics model', 500, 1500],
  [403, 'Rocket Model (Chemical)', 'Working chemistry model', 800, 2500],
  [404, 'Satellite Model (3D)', '3D space model', 800, 2500],
  [405, 'Space Station Model', '3D space model', 1200, 3500],
  [406, 'Lunar Lander Model', '3D space model', 1000, 3000],
  [407, 'Mars Rover Model (3D)', '3D space model', 1200, 3500],
  [408, 'Aircraft Model (Static)', '3D physics model', 600, 1800],
  [409, 'Helicopter Model (Static)', '3D physics model', 600, 1800],
  [410, 'Glider Model', '3D physics model', 400, 1200],
  [411, 'Parachute Model', '3D physics model', 300, 1000],
  [412, 'Hot Air Balloon Model', '3D physics model', 500, 1500],
  [413, 'Submarine Model', '3D physics model', 700, 2000],
  [414, 'Ship Model', '3D physics model', 600, 1800],
  [415, 'Boat Model', '3D physics model', 400, 1200],
  [416, 'Hovercraft Model', 'Working physics model', 800, 2500],
  [417, 'Telescope Model (Working)', 'Working optics model', 800, 2500],
  [418, 'Microscope Model (Working)', 'Working optics model', 800, 2500],
  [419, 'Periscope Model (Working)', 'Working optics model', 400, 1200],
  [420, 'Kaleidoscope Model (Working)', 'Working optics model', 400, 1200],
  [421, 'Pin Hole Camera Model (Working)', 'Working optics model', 400, 1200],
  [422, "Newton's Disk Model (Working)", 'Working optics model', 400, 1200],
  [423, 'Electric Motor Model', 'Working electronics model', 600, 1800],
  [424, 'Electric Generator Model', 'Working electronics model', 600, 1800],
  [425, 'Transformer Model (Working)', 'Working electronics model', 600, 1800],
  [426, 'Electromagnet Model (Working)', 'Working electronics model', 400, 1200],
  [427, 'Electric Bell Model (Working)', 'Working electronics model', 400, 1200],
  [428, 'Simple Circuit Model (Working)', 'Working electronics model', 300, 1000],
  [429, 'Series/Parallel Circuit Model (Working)', 'Working electronics model', 400, 1200],
  [430, 'Logic Gates Model', 'Working electronics model', 800, 2500],
  [431, 'Half Adder Model', 'Working electronics model', 1000, 3000],
  [432, 'Full Adder Model', 'Working electronics model', 1200, 3500],
  [433, 'Flip Flop Model', 'Working electronics model', 1000, 3000],
  [434, 'Counter Model', 'Working electronics model', 1000, 3000],
  [435, 'Shift Register Model', 'Working electronics model', 1000, 3000],
  [436, 'Multiplexer Model', 'Working electronics model', 1000, 3000],
  [437, 'Demultiplexer Model', 'Working electronics model', 1000, 3000],
  [438, 'Encoder Model', 'Working electronics model', 1000, 3000],
  [439, 'Decoder Model', 'Working electronics model', 1000, 3000],
  [440, '7 Segment Display Model', 'Working electronics model', 800, 2500],
  [441, 'LED Matrix Model', 'Working electronics model', 1000, 3000],
  [442, 'Arduino Based Project', 'Working microcontroller model', 1500, 4500],
  [443, 'Raspberry Pi Based Project', 'Working microcontroller model', 1800, 5500],
  [444, 'IoT Based Project', 'Working IoT model', 2000, 6500],
  [445, 'Bluetooth Based Project', 'Working IoT model', 1500, 4500],
  [446, 'WiFi Based Project', 'Working IoT model', 1500, 4500],
  [447, 'RFID Based Project', 'Working IoT model', 1500, 4500],
  [448, 'Fingerprint Based Project', 'Working IoT model', 1800, 5500],
  [449, 'GPS Based Project', 'Working IoT model', 1500, 4500],
  [450, 'GSM Based Project', 'Working IoT model', 1800, 5500],
]

const RAW_HANDMADE_GIFTS: RawCraftTuple[] = [
  [451, 'Handmade School Assignment', 'Handwritten & decorated', 300, 1200],
  [452, 'Handmade Project File', 'Theme-based file', 400, 1500],
  [453, 'Scrapbook (Small)', 'Memory/educational', 500, 1800],
  [454, 'Scrapbook (Large)', 'Memory/educational', 800, 2500],
  [455, 'Memory Book', 'Handmade photo book', 600, 2000],
  [456, 'Greeting Card (Simple)', 'Handmade card', 100, 400],
  [457, 'Greeting Card (Pop-up)', '3D handmade card', 200, 600],
  [458, 'Origami Art', 'Paper folding project', 200, 800],
  [459, 'Quilling Art', 'Paper quilling project', 300, 1000],
  [460, 'Paper Mache Model', 'Handmade 3D model', 400, 1500],
  [461, 'Clay Modelling', '3D clay art', 300, 1200],
  [462, 'Wall Hanging (Paper)', 'Handmade decor', 250, 900],
  [463, 'Wall Hanging (Macrame)', 'Handmade decor', 400, 1500],
  [464, 'Dream Catcher', 'Handmade wall decor', 250, 900],
  [465, 'Wind Chime', 'Handmade hanging decor', 200, 700],
  [466, 'Handmade Calendar', 'Creative calendar', 250, 900],
  [467, 'Handmade Diary', 'Decorated journal', 350, 1200],
  [468, 'Puppet Making (Cloth)', 'Storytelling puppet', 300, 1200],
  [469, 'Mask Making (Paper)', 'Cultural/Art mask', 200, 800],
  [470, 'Best Out of Waste', 'Upcycled craft project', 300, 1200],
  [471, 'Hand Painted Tote Bag', 'Customized bag', 350, 1200],
  [472, 'Hand Painted T-Shirt', 'Customized apparel', 400, 1500],
  [473, 'Hand Painted Mug', 'Customized mug', 250, 800],
  [474, 'Handmade Jewelry (Beads)', 'Custom jewelry', 250, 900],
  [475, 'Handmade Jewelry (Resin)', 'Custom jewelry', 400, 1500],
  [476, 'Handmade Candle', 'Scented/decorative', 200, 700],
  [477, 'Handmade Soap', 'Organic/decorative', 200, 700],
  [478, 'Customized Keychain', 'Photo/Name keychain', 150, 500],
  [479, 'Customized Photo Frame', 'Decorated frame', 250, 900],
  [480, 'Customized Nameplate', 'Handmade door sign', 400, 1500],
  [481, 'Customized Pen Stand', 'Desk organizer', 200, 700],
  [482, 'Customized Bookmark', 'Set of 5', 100, 400],
  [483, 'Customized Explosion Box', 'Gift box with photos', 350, 1200],
  [484, 'Customized Pop-up Box', '3D gift box', 350, 1200],
  [485, 'Customized Gift Hamper', 'Curated handmade hamper', 800, 3000],
  [486, 'Customized Corporate Gift', 'Branded handmade item', 600, 2000],
  [487, 'Festival Decor (Diwali)', 'Handmade diyas/toran', 300, 1200],
  [488, 'Festival Decor (Christmas)', 'Handmade ornaments', 300, 1200],
  [489, 'Wedding Decor (Handmade)', 'Customized centerpieces', 800, 3000],
  [490, 'Birthday Decor (Handmade)', 'Customized party props', 500, 2000],
  [491, 'DIY Candle Kit', 'Make your own candle', 400, 1500],
  [492, 'DIY Soap Kit', 'Make your own soap', 400, 1500],
  [493, 'DIY Slime Kit', 'Safe slime making kit', 250, 900],
  [494, 'DIY Jewelry Kit', 'Beads & wires kit', 400, 1500],
  [495, 'DIY Painting Kit', 'Canvas & colors kit', 400, 1500],
  [496, 'DIY Embroidery Kit', 'Thread & hoop kit', 350, 1200],
  [497, 'DIY Science Kit', 'Experiment materials', 500, 1800],
  [498, 'DIY Robotics Kit (Basic)', 'Motors & wheels kit', 800, 2500],
  [499, 'DIY Miniature Garden', 'Mini garden kit', 600, 2000],
  [500, 'DIY Dollhouse Kit', 'Miniature wooden house', 1000, 3500],
]

function resolveCraftImage(
  title: string,
  description: string,
  category: Exclude<CraftCategoryKey, 'all'>
): string {
  const text = `${title} ${description}`.toLowerCase()

  if (category === 'bed-tlm') {
    if (
      text.includes('skeleton') ||
      text.includes('digestive') ||
      text.includes('lung') ||
      text.includes('human') ||
      text.includes('brain') ||
      text.includes('heart') ||
      text.includes('kidney') ||
      text.includes('liver') ||
      text.includes('stomach') ||
      text.includes('skin') ||
      text.includes('dna') ||
      text.includes('cell')
    ) {
      return '/images/saarthi-craft/anatomy-models.jpg'
    }
    if (
      text.includes('water cycle') ||
      text.includes('solar system') ||
      text.includes('butterfly') ||
      text.includes('magnetic') ||
      text.includes('electric circuit') ||
      text.includes('wind vane') ||
      text.includes('rain gauge') ||
      text.includes('periscope') ||
      text.includes('kaleidoscope') ||
      text.includes('pin hole') ||
      text.includes('newton')
    ) {
      return '/images/saarthi-craft/science-exhibition.jpg'
    }
    if (text.includes('tlm') || text.includes('special edu') || text.includes('sensory')) {
      return '/images/saarthi-craft/tlm-teaching.jpg'
    }
    return '/images/saarthi-craft/bed-files.jpg'
  }

  if (category === 'medical-nursing') {
    if (
      text.includes('file') ||
      text.includes('chart') ||
      text.includes('memory curve') ||
      text.includes('projective') ||
      text.includes('dream analysis')
    ) {
      return '/images/saarthi-craft/medical-files.jpg'
    }
    return '/images/saarthi-craft/anatomy-models.jpg'
  }

  if (category === 'legal-commerce') {
    return '/images/saarthi-craft/legal-commerce.jpg'
  }

  if (category === 'robotics-engineering') {
    if (
      text.includes('chandrayaan') ||
      text.includes('mars') ||
      text.includes('satellite') ||
      text.includes('drone') ||
      text.includes('rc plane')
    ) {
      return '/images/saarthi-craft/space-aero.jpg'
    }
    if (
      text.includes('solar') ||
      text.includes('wind') ||
      text.includes('hydroelectric') ||
      text.includes('smart city') ||
      text.includes('smart village') ||
      text.includes('smart home') ||
      text.includes('biogas') ||
      text.includes('rainwater') ||
      text.includes('water filtration') ||
      text.includes('waste segregation') ||
      text.includes('purifier') ||
      text.includes('power plant') ||
      text.includes('geothermal') ||
      text.includes('tidal') ||
      text.includes('smart grid')
    ) {
      return '/images/saarthi-craft/renewable-env.jpg'
    }
    if (
      text.includes('hydraulic') ||
      text.includes('conveyor') ||
      text.includes('escalator') ||
      text.includes('elevator') ||
      text.includes('crane') ||
      text.includes('bridge') ||
      text.includes('earthquake resistant') ||
      text.includes('engine') ||
      text.includes('gear') ||
      text.includes('clutch') ||
      text.includes('brake') ||
      text.includes('steering') ||
      text.includes('suspension') ||
      text.includes('pneumatic') ||
      text.includes('compressor') ||
      text.includes('pump') ||
      text.includes('water wheel') ||
      text.includes('pulley') ||
      text.includes('cradle') ||
      text.includes('metro') ||
      text.includes('monorail') ||
      text.includes('cable car') ||
      text.includes('ropeway') ||
      text.includes('ferris') ||
      text.includes('vacuum cleaner') ||
      text.includes('cooler') ||
      text.includes('candy') ||
      text.includes('popcorn')
    ) {
      return '/images/saarthi-craft/mechanics-hydraulic.jpg'
    }
    if (
      text.includes('periscope') ||
      text.includes('telescope') ||
      text.includes('microscope') ||
      text.includes('kaleidoscope') ||
      text.includes('pin hole') ||
      text.includes('newton')
    ) {
      return '/images/saarthi-craft/science-exhibition.jpg'
    }
    return '/images/saarthi-craft/robotics-iot.jpg'
  }

  if (category === 'science-exhibition') {
    if (
      text.includes('arduino') ||
      text.includes('raspberry') ||
      text.includes('iot') ||
      text.includes('bluetooth') ||
      text.includes('wifi') ||
      text.includes('rfid') ||
      text.includes('fingerprint') ||
      text.includes('gps') ||
      text.includes('gsm') ||
      text.includes('logic gates') ||
      text.includes('adder') ||
      text.includes('flip flop') ||
      text.includes('counter') ||
      text.includes('register') ||
      text.includes('multiplexer') ||
      text.includes('encoder') ||
      text.includes('decoder') ||
      text.includes('7 segment') ||
      text.includes('led matrix') ||
      text.includes('circuit') ||
      text.includes('motor') ||
      text.includes('generator') ||
      text.includes('transformer') ||
      text.includes('electromagnet') ||
      text.includes('electric bell')
    ) {
      return '/images/saarthi-craft/robotics-iot.jpg'
    }
    if (
      text.includes('human') ||
      text.includes('skeleton') ||
      text.includes('heart') ||
      text.includes('lung') ||
      text.includes('brain') ||
      text.includes('eye') ||
      text.includes('ear') ||
      text.includes('skin') ||
      text.includes('kidney') ||
      text.includes('digestive') ||
      text.includes('respiratory') ||
      text.includes('circulatory') ||
      text.includes('nervous')
    ) {
      return '/images/saarthi-craft/anatomy-models.jpg'
    }
    if (
      text.includes('rocket') ||
      text.includes('satellite') ||
      text.includes('space station') ||
      text.includes('lunar lander') ||
      text.includes('mars rover') ||
      text.includes('aircraft') ||
      text.includes('helicopter') ||
      text.includes('glider') ||
      text.includes('parachute') ||
      text.includes('hot air')
    ) {
      return '/images/saarthi-craft/space-aero.jpg'
    }
    if (
      text.includes('rainwater') ||
      text.includes('ecosystem') ||
      text.includes('pollution') ||
      text.includes('soil erosion') ||
      text.includes('deforestation') ||
      text.includes('greenhouse') ||
      text.includes('ozone') ||
      text.includes('acid rain') ||
      text.includes('global warming')
    ) {
      return '/images/saarthi-craft/renewable-env.jpg'
    }
    return '/images/saarthi-craft/science-exhibition.jpg'
  }

  // handmade-gifts
  if (
    text.includes('tote bag') ||
    text.includes('t-shirt') ||
    text.includes('mug') ||
    text.includes('jewelry') ||
    text.includes('candle') ||
    text.includes('soap') ||
    text.includes('keychain') ||
    text.includes('photo frame') ||
    text.includes('nameplate') ||
    text.includes('pen stand') ||
    text.includes('hamper') ||
    text.includes('corporate gift') ||
    text.includes('festival') ||
    text.includes('wedding') ||
    text.includes('birthday') ||
    text.includes('diy')
  ) {
    if (text.includes('diy robotics')) return '/images/saarthi-craft/robotics-iot.jpg'
    if (text.includes('diy science')) return '/images/saarthi-craft/science-exhibition.jpg'
    return '/images/saarthi-craft/customized-gifts.jpg'
  }
  if (text.includes('school assignment') || text.includes('project file')) {
    return '/images/saarthi-craft/bed-files.jpg'
  }
  return '/images/saarthi-craft/handmade-art.jpg'
}

function buildItems(
  tuples: RawCraftTuple[],
  category: Exclude<CraftCategoryKey, 'all'>
): SaarthiCraftItem[] {
  return tuples.map(([id, title, description, minPrice, maxPrice]) => ({
    id,
    title,
    description,
    minPrice,
    maxPrice,
    category,
    categoryLabel: CATEGORY_LABELS[category],
    image: resolveCraftImage(title, description, category),
    deliveryDays: maxPrice >= 5000 ? '5–7d' : maxPrice >= 2000 ? '3–5d' : '2–4d',
  }))
}

export const ALL_SAARTHI_CRAFT_ITEMS: SaarthiCraftItem[] = [
  ...buildItems(RAW_BED_TLM, 'bed-tlm'),
  ...buildItems(RAW_MEDICAL_NURSING, 'medical-nursing'),
  ...buildItems(RAW_LEGAL_COMMERCE, 'legal-commerce'),
  ...buildItems(RAW_ROBOTICS_ENGINEERING, 'robotics-engineering'),
  ...buildItems(RAW_SCIENCE_EXHIBITION, 'science-exhibition'),
  ...buildItems(RAW_HANDMADE_GIFTS, 'handmade-gifts'),
]

export const SAARTHI_CRAFT_TERMS = [
  {
    title: 'Production & Delivery Time (3–7 Working Days)',
    text: 'Handmade models and physical files take 3–7 working days to craft depending on pages, hand-drawn diagrams, and electronic/IoT materials. Saarthi Express (1–24 hr) does not apply to physical models.',
  },
  {
    title: 'Shipping Charges & Bulk College Orders',
    text: 'Shipping charges are NOT included in the project price and are calculated separately based on weight, size, fragility, and delivery pin code via trusted third-party couriers. Special bulk pricing & timelines apply for 100+ college files.',
  },
  {
    title: 'Fragile Packing, 24-Hr Unboxing Video & Returns',
    text: 'Models ship in bubble wrap/thermocol. If damaged on arrival, share an unboxing video within 24 hours of delivery for repair or partial refund. Customized handwritten/physical files cannot be returned or refunded once delivered.',
  },
]
