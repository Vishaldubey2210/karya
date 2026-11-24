export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  featured_image: string | null
  is_featured: boolean
  views: number
  created_at: string
  published_at: string
  updated_at?: string
  category: { id: number; name: string; slug: string }
  author: { id: number; fullname: string; role?: string }
  tags: string[]
  readingTime: string
}

export const FALLBACK_BLOGS: BlogPost[] = [
  {
    id: 1,
    title: 'How to Structure and Write a Master’s or Doctoral Research Paper',
    slug: 'how-to-write-a-winning-research-paper',
    excerpt: 'A comprehensive, step-by-step methodology guide for university researchers - from formulating testable hypotheses to defending technical literature citations.',
    content: `
      <h2>1. The Foundation: Formulating an Actionable Research Problem</h2>
      <p>A rigorous academic research paper begins with a well-delimited research question. Avoid broad generalities; focus instead on an identified gap within existing scholarly literature.</p>
      
      <h2>2. Literature Matrix & Critical Synthesis</h2>
      <p>Rather than merely summarizing prior publications serially, construct a thematic synthesis matrix comparing methodology, sample sizes, experimental controls, and analytical constraints across peer-reviewed papers.</p>
      
      <h2>3. Methodological Transparency and Reproducibility</h2>
      <p>Document your experimental framework, statistical tests (such as ANOVA, regression analysis, or p-value significance bounds), and dataset preprocessing steps so that an independent researcher can reproduce your findings identically.</p>
      
      <h2>4. Formatting and Defense Preparation</h2>
      <p>Adhere strictly to target citation styles (IEEE, APA 7th edition, Harvard, or Chicago) and prepare an executive summary of key contributions to defend confidently during viva voce examinations.</p>
    `,
    featured_image: '/images/articles/academic-research-paper-guide-v2.jpg',
    is_featured: true,
    views: 342,
    created_at: '2026-03-15T10:00:00Z',
    published_at: '2026-03-15T10:00:00Z',
    category: { id: 1, name: 'Academic Research', slug: 'academic' },
    author: { id: 101, fullname: 'Dr. A. Sharma', role: 'Academic Director' },
    tags: ['Research Methodology', 'Thesis', 'Academic Writing'],
    readingTime: '5 min read',
  },
  {
    id: 2,
    title: 'Modern Full-Stack Architecture: Next.js 16 and Supabase at Scale',
    slug: 'modern-web-development-architecture-guide',
    excerpt: 'Architectural patterns for server components, row-level security, edge caching, and scalable state management in modern web engineering.',
    content: `
      <h2>1. Server-First Mental Model</h2>
      <p>Modern web engineering balances server-rendered speed with rich client interactivity. Next.js App Router allows fine-grained separation between data-fetching Server Components and interactive UI boundaries.</p>
      
      <h2>2. Database Security via Row-Level Policies</h2>
      <p>Securing multi-tenant web applications requires defense-in-depth. Instead of relying solely on API middleware, configure declarative PostgreSQL Row-Level Security (RLS) policies directly in Supabase.</p>
      
      <h2>3. Core Web Vitals & Performance Engineering</h2>
      <p>Minimize Layout Shifts (CLS) and maximize Largest Contentful Paint (LCP) by utilizing modern font display swap rules, image dimension attributes, and sensible edge caching headers.</p>
    `,
    featured_image: '/images/articles/modern-fullstack-architecture-v2.jpg',
    is_featured: false,
    views: 520,
    created_at: '2026-03-18T14:30:00Z',
    published_at: '2026-03-18T14:30:00Z',
    category: { id: 2, name: 'Software Engineering', slug: 'software' },
    author: { id: 102, fullname: 'R. K. Verma', role: 'Lead Architect' },
    tags: ['Next.js', 'TypeScript', 'Web Architecture', 'Supabase'],
    readingTime: '6 min read',
  },
  {
    id: 3,
    title: 'International Technical SEO: Structuring Web Platforms for Global Audiences',
    slug: 'international-technical-seo-strategy',
    excerpt: 'Best practices for multi-region search optimization, structured data schemas, canonical URL hygiene, and avoiding SEO penalties.',
    content: `
      <h2>1. Beyond Superficial Keyword Stuffing</h2>
      <p>International SEO requires clear semantic structure, correct hreflang annotations, and genuine regional relevance rather than generating dozens of thin duplicate pages.</p>
      
      <h2>2. Schema.org JSON-LD Implementation</h2>
      <p>Provide search engines with explicit semantic graphs using valid Organization, WebSite, and FAQPage schemas, helping search crawlers index your brand and offerings accurately.</p>
      
      <h2>3. Accessible International UX</h2>
      <p>Do not force disruptive IP redirects on international visitors. Allow users to freely toggle currencies, languages, and regional settings through clear UI controls.</p>
    `,
    featured_image: '/images/articles/international-technical-seo-v2.jpg',
    is_featured: false,
    views: 289,
    created_at: '2026-03-22T09:15:00Z',
    published_at: '2026-03-22T09:15:00Z',
    category: { id: 3, name: 'Digital Growth', slug: 'growth' },
    author: { id: 103, fullname: 'P. Nair', role: 'Growth Strategist' },
    tags: ['SEO', 'Schema.org', 'International Growth'],
    readingTime: '4 min read',
  },
  {
    id: 4,
    title: 'Agile Project Scoping: Turning Complex Ideas into Verifiable Milestones',
    slug: 'agile-project-scoping-guide',
    excerpt: 'How structured technical blueprints eliminate misaligned expectations, scope creep, and delivery bottlenecks in client engagements.',
    content: `
      <h2>1. The Anatomy of a Concrete Blueprint</h2>
      <p>Ambiguity is the primary cause of project failure. Before writing a line of code or drafting chapter outlines, define explicit inputs, expected outputs, and acceptance criteria.</p>
      
      <h2>2. Saarthi Xpress Feasibility Rules</h2>
      <p>For accelerated delivery requirements, feasibility analysis must precede commitment. If a deliverable cannot be completed with verifiable quality in the available timeframe, scope must be responsibly calibrated.</p>
    `,
    featured_image: '/images/articles/agile-project-scoping-milestones-v2.jpg',
    is_featured: false,
    views: 195,
    created_at: '2026-03-25T11:45:00Z',
    published_at: '2026-03-25T11:45:00Z',
    category: { id: 4, name: 'Project Management', slug: 'management' },
    author: { id: 104, fullname: 'S. Patel', role: 'Operations Lead' },
    tags: ['Agile', 'Scoping', 'Saarthi Xpress'],
    readingTime: '4 min read',
  },
]
