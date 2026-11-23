const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Ensure target directory exists
const outDir = path.join(process.cwd(), 'public', 'images', 'articles');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Read the official circular logo
const logoPath = path.join(process.cwd(), 'public', 'karya-saarthi-logo.jpg');
const logoBuf = fs.readFileSync(logoPath);
const logoBase64 = 'data:image/jpeg;base64,' + logoBuf.toString('base64');

function escapeXml(unsafe) {
  if (!unsafe) return '';
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const ARTICLES = [
  {
    fileName: 'academic-research-paper-guide.jpg',
    category: 'ACADEMIC RESEARCH',
    categoryBg: '#064E3B',
    categoryBorder: '#10B981',
    categoryText: '#A7F3D0',
    title: "How to Structure and Write a Master's or Doctoral Research Paper",
    subtitle: 'From formulating testable hypotheses to defending citations in viva examinations',
    author: 'Dr. A. Sharma',
    role: 'Academic Director',
    bgStart: '#040D1A',
    bgEnd: '#0A2540',
    accentColor: '#10B981',
    accentSecondary: '#F59E0B',
    topicTag: 'Peer-Reviewed Methodology',
    stats: '5 Min Read • IEEE / APA Matrix',
    iconEmoji: '🎓'
  },
  {
    fileName: 'modern-fullstack-architecture.jpg',
    category: 'SOFTWARE ENGINEERING',
    categoryBg: '#0C4A6E',
    categoryBorder: '#0284C7',
    categoryText: '#BAE6FD',
    title: 'Modern Full-Stack Architecture: Next.js 16 and Supabase at Scale',
    subtitle: 'Server components, row-level security, edge caching, and scalable state management',
    author: 'R. K. Verma',
    role: 'Lead Architect',
    bgStart: '#030B17',
    bgEnd: '#0F1E36',
    accentColor: '#0EA5E9',
    accentSecondary: '#14B8A6',
    topicTag: 'Production Web Architecture',
    stats: '6 Min Read • Enterprise Cloud',
    iconEmoji: '💻'
  },
  {
    fileName: 'international-technical-seo.jpg',
    category: 'DIGITAL GROWTH',
    categoryBg: '#3B0764',
    categoryBorder: '#9333EA',
    categoryText: '#E9D5FF',
    title: 'International Technical SEO: Structuring Web Platforms for Global Audiences',
    subtitle: 'Multi-region search optimization, structured data schemas, canonical URL hygiene',
    author: 'P. Nair',
    role: 'Growth Strategist',
    bgStart: '#080A1C',
    bgEnd: '#1A1838',
    accentColor: '#A855F7',
    accentSecondary: '#06B6D4',
    topicTag: 'Global Search Architecture',
    stats: '4 Min Read • Schema.org JSON-LD',
    iconEmoji: '🌐'
  },
  {
    fileName: 'agile-project-scoping-milestones.jpg',
    category: 'PROJECT MANAGEMENT',
    categoryBg: '#78350F',
    categoryBorder: '#D97706',
    categoryText: '#FDE68A',
    title: 'Agile Project Scoping: Turning Complex Ideas into Verifiable Milestones',
    subtitle: 'Eliminating ambiguity, scope creep, and delivery bottlenecks in client sprints',
    author: 'S. Patel',
    role: 'Operations Lead',
    bgStart: '#0A0E18',
    bgEnd: '#1F2417',
    accentColor: '#10B981',
    accentSecondary: '#F59E0B',
    topicTag: 'Structured Execution Blueprint',
    stats: '4 Min Read • Escrow Verified',
    iconEmoji: '📋'
  },
  {
    fileName: 'saarthi-xpress-podcast-banner.jpg',
    category: 'PODCAST • AUDIO SERIES',
    categoryBg: '#7C2D12',
    categoryBorder: '#EA580C',
    categoryText: '#FFEDD5',
    title: 'Sprint Engineering & Rapid Delivery: Behind Saarthi Xpress',
    subtitle: 'How technical specialists evaluate feasibility within hours and build verified deliverables',
    author: 'Karya Saarthi Audio Series',
    role: '18 Min Listen • Episode 04',
    bgStart: '#0C0A14',
    bgEnd: '#24142A',
    accentColor: '#F97316',
    accentSecondary: '#EAB308',
    topicTag: 'Behind the Scenes Engineering',
    stats: 'Audio Master • 320kbps Stereo',
    iconEmoji: '🎙️'
  }
];

function wrapTitle(text, maxCharsPerLine = 38) {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxCharsPerLine) {
      lines.push(current.trim());
      current = w;
    } else {
      current = (current + ' ' + w).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines;
}

async function generateBanner(art) {
  const width = 1200;
  const height = 675;

  const titleLines = wrapTitle(art.title, 36);
  const titleSvgLines = titleLines.map((line, i) => {
    return `<text x="70" y="${280 + i * 54}" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="800" fill="#FFFFFF" letter-spacing="-0.02em">${escapeXml(line)}</text>`;
  }).join('\n');

  const subtitleY = 280 + titleLines.length * 54 + 20;

  const svg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${art.bgStart}"/>
      <stop offset="60%" stop-color="${art.bgEnd}"/>
      <stop offset="100%" stop-color="${art.bgStart}"/>
    </linearGradient>

    <!-- Mesh Glow Gradient -->
    <radialGradient id="meshGlow" cx="20%" cy="20%" r="70%">
      <stop offset="0%" stop-color="${art.accentColor}" stop-opacity="0.25"/>
      <stop offset="50%" stop-color="${art.accentSecondary}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <!-- Right Corner Glow -->
    <radialGradient id="rightGlow" cx="85%" cy="85%" r="60%">
      <stop offset="0%" stop-color="${art.accentColor}" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <!-- Decorative Top Ribbon -->
    <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${art.accentColor}"/>
      <stop offset="50%" stop-color="${art.accentSecondary}"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>

    <!-- Clip Path for circular logo -->
    <clipPath id="logoCircle">
      <circle cx="1070" cy="110" r="65"/>
    </clipPath>
  </defs>

  <!-- 1. Base Canvas Background -->
  <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>
  <rect width="${width}" height="${height}" fill="url(#meshGlow)"/>
  <rect width="${width}" height="${height}" fill="url(#rightGlow)"/>

  <!-- 2. Architectural Dot Grid -->
  <g opacity="0.10">
    ${Array.from({ length: 15 }).map((_, r) =>
      Array.from({ length: 25 }).map((_, c) =>
        `<circle cx="${50 + c * 46}" cy="${40 + r * 44}" r="1.5" fill="#FFFFFF"/>`
      ).join('')
    ).join('')}
  </g>

  <!-- 3. Top Decorative Color Ribbon -->
  <rect x="0" y="0" width="${width}" height="6" fill="url(#ribbonGrad)"/>

  <!-- 4. Category Badge -->
  <g transform="translate(70, 75)">
    <rect width="210" height="38" rx="19" fill="${art.categoryBg}" stroke="${art.categoryBorder}" stroke-width="1.5"/>
    <circle cx="20" cy="19" r="4.5" fill="${art.accentColor}"/>
    <text x="34" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="${art.categoryText}" letter-spacing="0.08em">${escapeXml(art.category)}</text>
  </g>

  <!-- Topic Pill -->
  <g transform="translate(295, 75)">
    <rect width="220" height="38" rx="19" fill="#0F172A" stroke="#334155" stroke-width="1.2"/>
    <text x="18" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#94A3B8">${escapeXml(art.topicTag)}</text>
  </g>

  <!-- 5. Karya Saarthi Official Logo Container (Top-Right) -->
  <g>
    <!-- Outer Glow Ring -->
    <circle cx="1070" cy="110" r="74" fill="none" stroke="${art.accentColor}" stroke-width="2" opacity="0.6"/>
    <!-- Soft White Backdrop Disc -->
    <circle cx="1070" cy="110" r="68" fill="#FFFFFF" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
    <!-- Logo Image -->
    <image href="${logoBase64}" x="1005" y="45" width="130" height="130" clip-path="url(#logoCircle)" preserveAspectRatio="xMidYMid slice"/>
  </g>

  <!-- Watermark / Brand Tag below logo -->
  <text x="1070" y="202" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8" letter-spacing="0.06em">KARYA SAARTHI</text>
  <text x="1070" y="217" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="600" fill="#64748B" letter-spacing="0.04em">YOUR TRUSTED COMPANION</text>

  <!-- 6. Decorative Floating Accents -->
  <g opacity="0.35">
    <circle cx="950" cy="380" r="140" fill="none" stroke="${art.accentColor}" stroke-width="1.5" stroke-dasharray="6 6"/>
    <circle cx="950" cy="380" r="190" fill="none" stroke="${art.accentSecondary}" stroke-width="1" stroke-dasharray="4 8"/>
    <line x1="850" y1="380" x2="1050" y2="380" stroke="${art.accentColor}" stroke-width="1"/>
    <line x1="950" y1="280" x2="950" y2="480" stroke="${art.accentColor}" stroke-width="1"/>
  </g>

  <!-- 7. Main Article Title Lines -->
  ${titleSvgLines}

  <!-- 8. Subtitle -->
  <text x="70" y="${subtitleY}" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="400" fill="#94A3B8" letter-spacing="-0.01em">
    ${escapeXml(art.subtitle)}
  </text>

  <!-- 9. Bottom Metadata Card / Footer Bar -->
  <g transform="translate(70, 560)">
    <!-- Glass Panel Background -->
    <rect width="1060" height="65" rx="14" fill="#0B132B" fill-opacity="0.80" stroke="#1E293B" stroke-width="1.5"/>

    <!-- Author Avatar Disc -->
    <circle cx="32" cy="32" r="19" fill="${art.accentColor}"/>
    <text x="32" y="38" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">${escapeXml(art.author.charAt(0))}</text>

    <!-- Author Info -->
    <text x="64" y="27" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">${escapeXml(art.author)}</text>
    <text x="64" y="47" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#64748B">${escapeXml(art.role)} • Karya Saarthi Insights</text>

    <!-- Stats & Read Time -->
    <text x="1030" y="38" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="${art.accentColor}">${escapeXml(art.stats)}</text>
  </g>
</svg>
`;

  const destPath = path.join(outDir, art.fileName);
  await sharp(Buffer.from(svg))
    .jpeg({ quality: 95, mozjpeg: true })
    .toFile(destPath);

  console.log('✓ Generated:', art.fileName);
}

async function main() {
  console.log('Starting article banners generation with official Karya Saarthi logo...');
  for (const art of ARTICLES) {
    await generateBanner(art);
  }
  console.log('All banners generated successfully in /public/images/articles/');
}

main().catch(err => {
  console.error('Error generating banners:', err);
  process.exit(1);
});
