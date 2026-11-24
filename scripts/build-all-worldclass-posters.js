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

const POSTER_CONFIGS = [
  // 1. Academic Research Paper Guide
  {
    rawImage: path.join(brainDir, 'academic_dissertation_guide_poster_1795501716169.jpg'),
    outFile: path.join(articlesDir, 'academic-research-paper-guide.jpg'),
    badgeIcon: '🎓',
    badgeText: 'ACADEMIC RESEARCH & THESIS',
    subText: 'METHODOLOGY GUIDE',
    accentColor: '#10B981',
    secondaryColor: '#F59E0B'
  },
  // 2. Modern Full-Stack Architecture
  {
    rawImage: path.join(brainDir, 'modern_cloud_architecture_1795501706963.jpg'),
    outFile: path.join(articlesDir, 'modern-fullstack-architecture.jpg'),
    badgeIcon: '💻',
    badgeText: 'FULL-STACK CLOUD ARCHITECTURE',
    subText: 'NEXT.JS 16 & SUPABASE',
    accentColor: '#0EA5E9',
    secondaryColor: '#10B981'
  },
  // 3. International Technical SEO
  {
    rawImage: path.join(brainDir, 'international_technical_seo_globe_1795501708982.jpg'),
    outFile: path.join(articlesDir, 'international-technical-seo.jpg'),
    badgeIcon: '🌐',
    badgeText: 'INTERNATIONAL TECHNICAL SEO',
    subText: 'GLOBAL WEB PLATFORMS',
    accentColor: '#8B5CF6',
    secondaryColor: '#06B6D4'
  },
  // 4. Agile Project Scoping & Milestones
  {
    rawImage: path.join(brainDir, 'agile_milestone_delivery_3d_1795501723585.jpg'),
    outFile: path.join(articlesDir, 'agile-project-scoping-milestones.jpg'),
    badgeIcon: '📋',
    badgeText: 'AGILE SPRINT SCOPING & DELIVERY',
    subText: 'VERIFIED MILESTONES',
    accentColor: '#F59E0B',
    secondaryColor: '#10B981'
  },
  // 5. Saarthi Xpress Podcast Banner
  {
    rawImage: path.join(brainDir, 'sprint_velocity_concept_1795501722403.jpg'),
    outFile: path.join(articlesDir, 'saarthi-xpress-podcast-banner.jpg'),
    badgeIcon: '⚡',
    badgeText: 'SAARTHI XPRESS • SPRINT ENGINE',
    subText: '1-24H FAST-TRACK',
    accentColor: '#F97316',
    secondaryColor: '#FBBF24'
  },
  // 6. Podcast Episode 1: From Fear to Confidence with Huma Sheikh
  {
    rawImage: path.join(brainDir, 'podcast_confidence_wings_poster_1795501724765.jpg'),
    outFile: path.join(podcastsDir, 'from-fear-to-confidence-huma-sheikh.jpg'),
    badgeIcon: '🎙️',
    badgeText: 'KARYA SAARTHI PODCAST • EPISODE 01',
    subText: 'FEAT. HUMA SHEIKH',
    accentColor: '#F59E0B',
    secondaryColor: '#EF4444',
    isYouTube: true
  },
  // 7. Podcast Episode 2: Understanding Research Papers & SPSS with Dr. Monika Gulati
  {
    rawImage: path.join(brainDir, 'spss_academic_podcast_poster_1795501732328.jpg'),
    outFile: path.join(podcastsDir, 'understanding-research-papers-spss-monika-gulati.jpg'),
    badgeIcon: '🎙️',
    badgeText: 'KARYA SAARTHI PODCAST • EPISODE 02',
    subText: 'FEAT. DR. MONIKA GULATI',
    accentColor: '#10B981',
    secondaryColor: '#3B82F6',
    isYouTube: true
  }
];

async function compositeItem(config) {
  const width = 1200;
  const height = 675;

  let bgBuffer;
  if (fs.existsSync(config.rawImage)) {
    bgBuffer = await sharp(config.rawImage)
      .resize(width, height, { fit: 'cover', position: 'center' })
      .toBuffer();
  } else {
    throw new Error(`Raw image not found: ${config.rawImage}`);
  }

  const overlaySvg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Cinematic Vignette framing -->
    <radialGradient id="vignette" cx="50%" cy="50%" r="72%">
      <stop offset="60%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="88%" stop-color="#051326" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#020713" stop-opacity="0.80"/>
    </radialGradient>

    <!-- Top Glow Ribbon -->
    <linearGradient id="topGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${config.accentColor}"/>
      <stop offset="50%" stop-color="${config.secondaryColor}"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>

    <!-- Clip Path for Karya Saarthi circular logo -->
    <clipPath id="logoClip">
      <circle cx="1090" cy="85" r="48"/>
    </clipPath>
  </defs>

  <!-- 1. Vignette -->
  <rect width="${width}" height="${height}" fill="url(#vignette)"/>

  <!-- 2. Sleek Top Accent Line -->
  <rect x="0" y="0" width="${width}" height="5" fill="url(#topGlow)"/>

  <!-- 3. TOP-LEFT: Clean Frosted Glass Badge -->
  <g transform="translate(42, 38)">
    <rect width="390" height="46" rx="23" fill="#07192F" fill-opacity="0.90" stroke="${config.accentColor}" stroke-width="1.8" filter="drop-shadow(0 8px 20px rgba(0,0,0,0.65))"/>
    <circle cx="23" cy="23" r="14" fill="#0B2545"/>
    <text x="23" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14">${escapeXml(config.badgeIcon)}</text>
    <text x="46" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="800" fill="#FFFFFF" letter-spacing="0.06em">
      ${escapeXml(config.badgeText)}
    </text>
  </g>

  <!-- 4. TOP-RIGHT: Official Karya Saarthi Stamp -->
  <g>
    <!-- Outer Glow Ring -->
    <circle cx="1090" cy="85" r="54" fill="none" stroke="${config.accentColor}" stroke-width="2.5" opacity="0.9" filter="drop-shadow(0 0 10px ${config.accentColor})"/>
    <!-- Solid Crisp Pure White Circular Backdrop Disc -->
    <circle cx="1090" cy="85" r="50" fill="#FFFFFF" filter="drop-shadow(0 8px 24px rgba(0,0,0,0.85))"/>
    <!-- Official High-Resolution Karya Saarthi Circular Logo -->
    <image href="${logoBase64}" x="1042" y="37" width="96" height="96" clip-path="url(#logoClip)" preserveAspectRatio="xMidYMid slice"/>
  </g>

  <!-- Brand Label Ribbon underneath Logo -->
  <g transform="translate(1090, 154)">
    <rect x="-95" y="-13" width="190" height="26" rx="13" fill="#07192F" fill-opacity="0.92" stroke="#334155" stroke-width="1" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
    <text x="0" y="4" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800" fill="#FFFFFF" letter-spacing="0.1em">
      KARYA SAARTHI
    </text>
  </g>

  ${config.isYouTube ? `
  <!-- YouTube Stream Badge for Podcasts -->
  <g transform="translate(42, 600)">
    <rect width="180" height="36" rx="18" fill="#DC2626" fill-opacity="0.95" filter="drop-shadow(0 6px 16px rgba(220,38,38,0.5))"/>
    <polygon points="26,18 36,23 26,28" fill="#FFFFFF"/>
    <text x="44" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#FFFFFF" letter-spacing="0.05em">
      WATCH ON YOUTUBE
    </text>
  </g>
  ` : `
  <!-- Subtle Category Pill in Bottom-Left -->
  <g transform="translate(42, 605)">
    <rect width="190" height="30" rx="15" fill="#07192F" fill-opacity="0.88" stroke="#334155" stroke-width="1"/>
    <text x="95" y="19" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#94A3B8" letter-spacing="0.08em">
      ${escapeXml(config.subText)}
    </text>
  </g>
  `}
</svg>
`;

  await sharp(bgBuffer)
    .composite([
      {
        input: Buffer.from(overlaySvg),
        top: 0,
        left: 0
      }
    ])
    .jpeg({ quality: 96, progressive: true })
    .toFile(config.outFile);

  console.log(`Successfully generated and saved: ${path.basename(config.outFile)}`);
}

async function run() {
  console.log('Generating 7 world-class 3D posters with official Karya Saarthi branding...');
  for (const item of POSTER_CONFIGS) {
    await compositeItem(item);
  }
  console.log('ALL POSTERS GENERATED SUCCESSFULLY!');
}

run().catch(err => {
  console.error('Error generating posters:', err);
  process.exit(1);
});
