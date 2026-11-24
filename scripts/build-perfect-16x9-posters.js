const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const brainDir = 'C:\\Users\\Damini Yadav\\.gemini\\antigravity\\brain\\d10c45a5-ada7-4df9-852b-7ff03eb8c71e';
const logoPath = path.join(process.cwd(), 'public', 'karya-saarthi-logo.jpg');
const logoBuf = fs.readFileSync(logoPath);
const logoBase64 = 'data:image/jpeg;base64,' + logoBuf.toString('base64');

const articlesDir = path.join(process.cwd(), 'public', 'images', 'articles');
const podcastsDir = path.join(process.cwd(), 'public', 'images', 'podcasts');

if (!fs.existsSync(articlesDir)) fs.mkdirSync(articlesDir, { recursive: true });
if (!fs.existsSync(podcastsDir)) fs.mkdirSync(podcastsDir, { recursive: true });

function escapeXml(unsafe) {
  if (!unsafe) return '';
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const POSTERS = [
  // 1. Academic Research Paper Guide
  {
    rawImage: path.join(brainDir, 'academic_research_dissertation_guide_1795503692728.jpg'),
    v2Name: 'academic-research-paper-guide-v2.jpg',
    v1Name: 'academic-research-paper-guide.jpg',
    badgeIcon: '🎓',
    badgeText: 'ACADEMIC RESEARCH & THESIS',
    subText: 'RESEARCH METHODOLOGY',
    accentColor: '#10B981',
    secondaryColor: '#F59E0B'
  },
  // 2. Modern Full-Stack Architecture
  {
    rawImage: path.join(brainDir, 'fullstack_cloud_architecture_nextjs_supabase_1795503697917.jpg'),
    v2Name: 'modern-fullstack-architecture-v2.jpg',
    v1Name: 'modern-fullstack-architecture.jpg',
    badgeIcon: '💻',
    badgeText: 'FULL-STACK CLOUD ARCHITECTURE',
    subText: 'NEXT.JS 16 & SUPABASE',
    accentColor: '#0EA5E9',
    secondaryColor: '#10B981'
  },
  // 3. International Technical SEO
  {
    rawImage: path.join(brainDir, 'international_technical_seo_global_platforms_1795503700577.jpg'),
    v2Name: 'international-technical-seo-v2.jpg',
    v1Name: 'international-technical-seo.jpg',
    badgeIcon: '🌐',
    badgeText: 'INTERNATIONAL TECHNICAL SEO',
    subText: 'GLOBAL WEB PLATFORMS',
    accentColor: '#8B5CF6',
    secondaryColor: '#06B6D4'
  },
  // 4. Agile Project Scoping & Milestones
  {
    rawImage: path.join(brainDir, 'agile_project_scoping_milestones_1795503711122.jpg'),
    v2Name: 'agile-project-scoping-milestones-v2.jpg',
    v1Name: 'agile-project-scoping-milestones.jpg',
    badgeIcon: '📋',
    badgeText: 'AGILE SPRINT SCOPING & DELIVERY',
    subText: 'VERIFIED MILESTONES',
    accentColor: '#F59E0B',
    secondaryColor: '#10B981'
  },
  // 5. Saarthi Xpress Podcast Banner
  {
    rawImage: path.join(brainDir, 'sprint_velocity_concept_1795501722403.jpg'),
    v2Name: 'saarthi-xpress-podcast-banner-v2.jpg',
    v1Name: 'saarthi-xpress-podcast-banner.jpg',
    badgeIcon: '⚡',
    badgeText: 'SAARTHI XPRESS • SPRINT ENGINE',
    subText: '1-24H FAST-TRACK',
    accentColor: '#F97316',
    secondaryColor: '#FBBF24'
  },
  // 6. Podcast Episode 1 (Fear to Confidence)
  {
    rawImage: path.join(brainDir, 'podcast_confidence_wings_poster_1795501724765.jpg'),
    v2Name: 'from-fear-to-confidence-huma-sheikh-v2.jpg',
    v1Name: 'from-fear-to-confidence-huma-sheikh.jpg',
    isPodcast: true,
    badgeIcon: '🎙️',
    badgeText: 'KARYA SAARTHI PODCAST • EPISODE 01',
    subText: 'FEAT. HUMA SHEIKH',
    accentColor: '#F59E0B',
    secondaryColor: '#EF4444'
  },
  // 7. Podcast Episode 2 (Research & SPSS)
  {
    rawImage: path.join(brainDir, 'spss_academic_podcast_poster_1795501732328.jpg'),
    v2Name: 'understanding-research-papers-spss-monika-gulati-v2.jpg',
    v1Name: 'understanding-research-papers-spss-monika-gulati.jpg',
    isPodcast: true,
    badgeIcon: '🎙️',
    badgeText: 'KARYA SAARTHI PODCAST • EPISODE 02',
    subText: 'FEAT. DR. MONIKA GULATI',
    accentColor: '#10B981',
    secondaryColor: '#3B82F6'
  }
];

async function generateSinglePoster(cfg) {
  const width = 1200;
  const height = 675; // Exactly 16:9

  if (!fs.existsSync(cfg.rawImage)) {
    throw new Error(`Raw image not found: ${cfg.rawImage}`);
  }

  // 1. Resize the 16:9 1376x768 raw render to exactly 1200x675 without losing any artwork
  const bgBuffer = await sharp(cfg.rawImage)
    .resize(width, height, { fit: 'cover', position: 'center' })
    .toBuffer();

  // 2. High-precision vector SVG overlay with official KS logo and branding
  const overlaySvg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Soft cinematic vignette to blend beautifully with light and dark themes -->
    <radialGradient id="vignette" cx="50%" cy="50%" r="72%">
      <stop offset="60%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="88%" stop-color="#030E1F" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#020813" stop-opacity="0.75"/>
    </radialGradient>

    <!-- Top metallic border ribbon -->
    <linearGradient id="topGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${cfg.accentColor}"/>
      <stop offset="50%" stop-color="${cfg.secondaryColor}"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>

    <!-- Clip path for circular logo -->
    <clipPath id="logoClip">
      <circle cx="1085" cy="85" r="46"/>
    </clipPath>
  </defs>

  <!-- 1. Soft Vignette -->
  <rect width="${width}" height="${height}" fill="url(#vignette)"/>

  <!-- 2. Top Color Ribbon -->
  <rect x="0" y="0" width="${width}" height="5" fill="url(#topGlow)"/>

  <!-- 3. TOP-LEFT: Category Badge (Safe margin 42px) -->
  <g transform="translate(42, 38)">
    <rect width="390" height="46" rx="23" fill="#07192F" fill-opacity="0.92" stroke="${cfg.accentColor}" stroke-width="1.8" filter="drop-shadow(0 6px 18px rgba(0,0,0,0.65))"/>
    <circle cx="23" cy="23" r="14" fill="#0B2545"/>
    <text x="23" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14">${escapeXml(cfg.badgeIcon)}</text>
    <text x="46" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="800" fill="#FFFFFF" letter-spacing="0.06em">
      ${escapeXml(cfg.badgeText)}
    </text>
  </g>

  <!-- 4. TOP-RIGHT: Official Karya Saarthi Stamp (Safe margin 1085px) -->
  <g>
    <!-- Outer Glow Ring -->
    <circle cx="1085" cy="85" r="52" fill="none" stroke="${cfg.accentColor}" stroke-width="2.5" opacity="0.9" filter="drop-shadow(0 0 10px ${cfg.accentColor})"/>
    <!-- Pure White Circular Backdrop Disc -->
    <circle cx="1085" cy="85" r="48" fill="#FFFFFF" filter="drop-shadow(0 8px 24px rgba(0,0,0,0.85))"/>
    <!-- Official Logo -->
    <image href="${logoBase64}" x="1039" y="39" width="92" height="92" clip-path="url(#logoClip)" preserveAspectRatio="xMidYMid slice"/>
  </g>

  <!-- Brand Label underneath Logo -->
  <g transform="translate(1085, 152)">
    <rect x="-90" y="-13" width="180" height="26" rx="13" fill="#07192F" fill-opacity="0.92" stroke="#334155" stroke-width="1" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
    <text x="0" y="4" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" letter-spacing="0.1em">
      KARYA SAARTHI
    </text>
  </g>

  <!-- 5. BOTTOM-LEFT: Sub-topic Tag -->
  <g transform="translate(42, 605)">
    <rect width="200" height="30" rx="15" fill="#07192F" fill-opacity="0.88" stroke="#334155" stroke-width="1"/>
    <text x="100" y="19" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#94A3B8" letter-spacing="0.08em">
      ${escapeXml(cfg.subText)}
    </text>
  </g>
</svg>
`;

  const destDir = cfg.isPodcast ? podcastsDir : articlesDir;
  const outPathV2 = path.join(destDir, cfg.v2Name);
  const outPathV1 = path.join(destDir, cfg.v1Name);

  const composited = await sharp(bgBuffer)
    .composite([
      {
        input: Buffer.from(overlaySvg),
        top: 0,
        left: 0
      }
    ])
    .jpeg({ quality: 96, progressive: true })
    .toBuffer();

  // Save to both -v2 and -v1 so both URLs work seamlessly
  fs.writeFileSync(outPathV2, composited);
  fs.writeFileSync(outPathV1, composited);

  console.log(`Saved: ${cfg.v2Name} & ${cfg.v1Name}`);
}

async function run() {
  console.log('Generating 7 perfect 16:9 widescreen posters with official branding...');
  for (const p of POSTERS) {
    await generateSinglePoster(p);
  }
  console.log('ALL 7 WIDESCREEN POSTERS BUILT SUCCESSFULLY!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
