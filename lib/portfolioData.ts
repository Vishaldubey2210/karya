export interface CaseStudy {
  id: string
  title: string
  category: string
  filterKey: 'flagship' | 'engineering' | 'academic' | 'digital' | 'xpress'
  type: string
  objective: string
  solution: string
  technologies: string[]
  deliverables: string[]
  link: string
  isExternal?: boolean
  isFeatured?: boolean
  badge?: string
}

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'All Projects (5)' },
  { id: 'flagship', label: 'Flagship Platform' },
  { id: 'engineering', label: 'Web Engineering' },
  { id: 'academic', label: 'Academic Research' },
  { id: 'digital', label: 'Digital Growth' },
  { id: 'xpress', label: 'Saarthi Xpress' },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'karyasaarthi-net',
    title: 'Karya Saarthi | Real Work. Real Learning. Real Growth.',
    category: 'Flagship Platform',
    filterKey: 'flagship',
    type: 'Production Web Application',
    objective:
      'Engineer and deploy a comprehensive digital ecosystem that connects students, researchers, and enterprises with structured project execution, specialized mentorship, and verified deliverables.',
    solution:
      'Architected and launched the official high-performance Next.js 16 web platform with multi-domain service catalogs, live consultation scheduling, verified legal credentials, and real-time execution tracking.',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Supabase PostgreSQL',
      'Vercel Edge Network',
      'Razorpay Payments',
    ],
    deliverables: [
      'Official Public Portal',
      'Interactive Catalog Engine',
      'Automated Invoicing & Booking',
      'Global Currency & WhatsApp Sync',
    ],
    link: 'https://www.karyasaarthi.net/',
    isExternal: true,
    isFeatured: true,
    badge: 'Live Production',
  },
  {
    id: 'fullstack-portal',
    title: 'Enterprise Project Management & Client Portal',
    category: 'Full-Stack Web Engineering',
    filterKey: 'engineering',
    type: 'Core Platform Engineering',
    objective:
      'Build a unified multi-tenant platform for tracking project deliverables, client communications, milestone approvals, and role-based staff workspaces.',
    solution:
      'Engineered a modern Next.js 16 application with Supabase PostgreSQL, row-level security, real-time status updates, and a responsive design system.',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    deliverables: ['Client dashboard', 'Admin portal', 'Specialist delivery pipeline', 'RBAC security'],
    link: '/services#technical',
  },
  {
    id: 'research-framework',
    title: 'Academic Research & Technical Synthesis System',
    category: 'Academic & Research Support',
    filterKey: 'academic',
    type: 'Methodology & Technical Writing',
    objective:
      'Assist postgraduate researchers with literature review synthesis, statistical data modeling, and peer-review-standard technical documentation.',
    solution:
      'Designed a structured research support workflow pairing academic specialists with researchers, delivering comprehensive analysis and 1-on-1 methodology walkthroughs.',
    technologies: ['LaTeX', 'Python (Pandas / NumPy)', 'Statistical Modeling', 'IEEE / APA Formatting'],
    deliverables: ['Literature matrix', 'Data visualization', 'Thesis chapters', 'Defense preparation'],
    link: '/services#academic',
  },
  {
    id: 'global-seo',
    title: 'International SEO & Content Architecture',
    category: 'Digital Growth',
    filterKey: 'digital',
    type: 'Technical SEO & Performance',
    objective:
      'Establish a strong organic search presence globally, driving high-quality traffic across international markets through white-hat SEO strategies.',
    solution:
      'Implemented semantic Schema.org structured data, dynamic XML sitemaps, localized hreflang tags, and optimized Core Web Vitals for maximum search visibility.',
    technologies: ['Schema.org JSON-LD', 'Hreflang', 'Next.js App Router', 'Google Search Console'],
    deliverables: ['Search audit', 'Structured data architecture', 'Content clusters', 'Core Web Vitals tuning'],
    link: '/services#marketing',
  },
  {
    id: 'xpress-delivery',
    title: 'Saarthi Xpress Rapid Turnaround Module',
    category: 'Saarthi Xpress',
    filterKey: 'xpress',
    type: 'Agile Rapid Deployment',
    objective:
      'Provide a predictable mechanism for urgent, time-sensitive technical and academic tasks with guaranteed feasibility checks before acceptance.',
    solution:
      'Created an accelerated scoping pipeline with designated sprint leads to assess, execute, and deliver verified outputs on tight deadlines.',
    technologies: ['Agile Sprints', 'Rapid QA Testing', 'Express Component Delivery'],
    deliverables: ['Feasibility assessment', 'Expedited build sprint', 'Rapid verification review'],
    link: '/saarthi-xpress',
  },
]

