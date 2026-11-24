const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const outDir = path.join(process.cwd(), 'public', 'images', 'podcasts');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Read official circular logo
const logoPath = path.join(process.cwd(), 'public', 'karya-saarthi-logo.jpg');
const logoBuf = fs.readFileSync(logoPath);
const logoBase64 = 'data:image/jpeg;base64,' + logoBuf.toString('base64');

function escapeXml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const PODCASTS = [
  // Episode 1: Huma Sheikh
  {
    fileName: 'from-fear-to-confidence-huma-sheikh.jpg',
    category: '🎙️ KARYA SAARTHI PODCAST • EPISODE 05',
    badge1: 'Student Confidence & Mindset',
    guest: 'Huma Sheikh (The Sheikh Consulting Group)',
    accentColor: '#F59E0B',
    accentSecondary: '#F97316',
    bgStart: '#080F1E',
    bgMid: '#241407',
    bgEnd: '#060B14',
    title: 'From Fear to Confidence: What Students Really Need to Succeed',
    subtitle: 'Overcoming Viva Anxiety, Self-Doubt & Career Transition • Guest: Huma Sheikh',
    renderCenterVisual: `
      <!-- Center: 3D Broadcast Studio Microphone with Golden Aura -->
      <g transform="translate(600, 230)">
        <!-- Outer Glowing Aura -->
        <circle cx="0" cy="-20" r="60" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="8 6" opacity="0.8"/>
        <!-- Pop filter mesh ring -->
        <ellipse cx="0" cy="-20" rx="38" ry="55" fill="#0B132B" stroke="#FBBF24" stroke-width="2.5" filter="drop-shadow(0 0 20px rgba(245,158,11,0.5))"/>

        <!-- Mic Grille Top Half -->
        <rect x="-24" y="-55" width="48" height="40" rx="16" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
        <line x1="-20" y1="-42" x2="20" y2="-42" stroke="#64748B" stroke-width="1.5"/>
        <line x1="-20" y1="-30" x2="20" y2="-30" stroke="#64748B" stroke-width="1.5"/>

        <!-- Mic Body Lower Half -->
        <rect x="-22" y="-15" width="44" height="42" rx="4" fill="#0F172A" stroke="#CBD5E1" stroke-width="2"/>
        <!-- Golden Audio Indicator -->
        <circle cx="0" cy="5" r="5" fill="#F59E0B" filter="drop-shadow(0 0 8px #F59E0B)"/>
        <!-- Mic Stem & Base -->
        <rect x="-6" y="28" width="12" height="35" fill="#334155"/>
        <ellipse cx="0" cy="63" rx="42" ry="12" fill="#0B132B" stroke="#475569" stroke-width="2"/>
      </g>

      <!-- Left: Ascending 3D Growth Steps (Fear -> Confidence) -->
      <g transform="translate(380, 245)">
        <rect x="-80" y="-45" width="160" height="90" rx="14" fill="#0B132B" stroke="#F59E0B" stroke-width="1.8" filter="drop-shadow(0 8px 22px rgba(0,0,0,0.6))"/>
        <text x="-65" y="-22" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FBBF24">GROWTH PATHWAY</text>
        <!-- 3 Ascending Steps -->
        <!-- Step 1: Fear -->
        <rect x="-65" y="15" width="34" height="15" rx="3" fill="#7F1D1D" stroke="#EF4444" stroke-width="1"/>
        <text x="-48" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#FEE2E2">FEAR</text>
        <!-- Step 2: Mindset -->
        <rect x="-25" y="0" width="38" height="30" rx="3" fill="#78350F" stroke="#F59E0B" stroke-width="1"/>
        <text x="-6" y="18" text-anchor="middle" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#FEF3C7">MINDSET</text>
        <!-- Step 3: Confidence (Top) -->
        <rect x="18" y="-15" width="46" height="45" rx="3" fill="#064E3B" stroke="#10B981" stroke-width="1.5"/>
        <text x="41" y="8" text-anchor="middle" font-family="system-ui, sans-serif" font-size="7.5" font-weight="800" fill="#D1FAE5">SUCCESS</text>
        <circle cx="41" cy="-22" r="6" fill="#F59E0B" filter="drop-shadow(0 0 6px #F59E0B)"/>
      </g>

      <!-- Right: YouTube Video Live Badge & Guest Profile Card -->
      <g transform="translate(820, 245)">
        <rect x="-85" y="-45" width="170" height="90" rx="14" fill="#0B132B" stroke="#F97316" stroke-width="1.8" filter="drop-shadow(0 8px 22px rgba(0,0,0,0.6))"/>
        <!-- YouTube Red Play Icon -->
        <rect x="-65" y="-30" width="34" height="24" rx="6" fill="#FF0000"/>
        <polygon points="-52,-22 -52,-14 -44,-18" fill="#FFFFFF"/>
        <text x="-25" y="-14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FFFFFF">YOUTUBE</text>
        <!-- Guest Details -->
        <text x="-65" y="12" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FBBF24">Huma Sheikh</text>
        <text x="-65" y="27" font-family="system-ui, sans-serif" font-size="9" font-weight="500" fill="#94A3B8">The Sheikh Consulting</text>
      </g>
    `
  },

  // Episode 2: Dr. Monika Gulati
  {
    fileName: 'understanding-research-papers-spss-monika-gulati.jpg',
    category: '🎙️ KARYA SAARTHI PODCAST • EPISODE 06',
    badge1: 'SPSS & Research Methodology',
    guest: 'Prof. (Dr.) Monika Gulati',
    accentColor: '#10B981',
    accentSecondary: '#0EA5E9',
    bgStart: '#040F1F',
    bgMid: '#062B34',
    bgEnd: '#031720',
    title: 'Understanding Research Papers & Statistical Modeling with SPSS',
    subtitle: 'Literature Deconstruction, Empirical Testing & Viva Defense • Guest: Dr. Monika Gulati',
    renderCenterVisual: `
      <!-- Center: 3D Open Thesis Manuscript with Scientific Atom -->
      <g transform="translate(600, 230)">
        <!-- Manuscript Book Base -->
        <ellipse cx="0" cy="45" rx="85" ry="18" fill="rgba(0,0,0,0.5)"/>
        <!-- Left Open Page -->
        <path d="M-80,20 Q-40,10 0,20 L0,-45 Q-40,-55 -80,-45 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
        <!-- Right Open Page -->
        <path d="M0,20 Q40,10 80,20 L80,-45 Q40,-55 0,-45 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <!-- Scientific Data Lines -->
        <line x1="-65" y1="-30" x2="-15" y2="-30" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-65" y1="-18" x2="-20" y2="-18" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-65" y1="-6" x2="-30" y2="-6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-65" y1="6" x2="-15" y2="6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>

        <line x1="15" y1="-30" x2="65" y2="-30" stroke="#0EA5E9" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="15" y1="-18" x2="60" y2="-18" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="15" y1="-6" x2="50" y2="-6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="15" y1="6" x2="65" y2="6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>

        <!-- Golden Bookmark Ribbon -->
        <path d="M0,-45 Q-8,0 -6,40 L0,34 L6,40 Q-2,0 0,-45" fill="#F59E0B"/>
      </g>

      <!-- Left: SPSS Statistical Bell Curve & Data Points -->
      <g transform="translate(380, 245)">
        <rect x="-80" y="-45" width="160" height="90" rx="14" fill="#0A1E35" stroke="#10B981" stroke-width="1.8" filter="drop-shadow(0 8px 22px rgba(0,0,0,0.6))"/>
        <text x="-65" y="-22" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#34D399">SPSS ANALYTICS</text>
        <!-- Gaussian Normal Curve -->
        <path d="M-65,22 Q-40,22 -25,5 Q0,-30 25,5 Q40,22 65,22" fill="none" stroke="#10B981" stroke-width="2.5"/>
        <circle cx="0" cy="-28" r="4.5" fill="#F59E0B" filter="drop-shadow(0 0 6px #F59E0B)"/>
        <!-- Statistical values -->
        <text x="-65" y="32" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#94A3B8">p &lt; 0.05 • ANOVA</text>
      </g>

      <!-- Right: YouTube Video Live Badge & Guest Profile Card -->
      <g transform="translate(820, 245)">
        <rect x="-85" y="-45" width="170" height="90" rx="14" fill="#0A1E35" stroke="#0EA5E9" stroke-width="1.8" filter="drop-shadow(0 8px 22px rgba(0,0,0,0.6))"/>
        <!-- YouTube Red Play Icon -->
        <rect x="-65" y="-30" width="34" height="24" rx="6" fill="#FF0000"/>
        <polygon points="-52,-22 -52,-14 -44,-18" fill="#FFFFFF"/>
        <text x="-25" y="-14" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FFFFFF">YOUTUBE</text>
        <!-- Guest Details -->
        <text x="-65" y="12" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#38BDF8">Dr. Monika Gulati</text>
        <text x="-65" y="27" font-family="system-ui, sans-serif" font-size="9" font-weight="500" fill="#94A3B8">Senior Dean &amp; Mentor</text>
      </g>
    `
  }
];

async function generatePodcastImage(art) {
  const width = 1200;
  const height = 675;

  const svg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Multi-stop Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${art.bgStart}"/>
      <stop offset="50%" stop-color="${art.bgMid}"/>
      <stop offset="100%" stop-color="${art.bgEnd}"/>
    </linearGradient>

    <!-- Center Glow Aura -->
    <radialGradient id="centerGlow" cx="50%" cy="38%" r="55%">
      <stop offset="0%" stop-color="${art.accentColor}" stop-opacity="0.32"/>
      <stop offset="45%" stop-color="${art.accentSecondary}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <!-- Top Border Color Ribbon -->
    <linearGradient id="topRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${art.accentColor}"/>
      <stop offset="50%" stop-color="${art.accentSecondary}"/>
      <stop offset="100%" stop-color="#10B981"/>
    </linearGradient>

    <!-- Circular clip path for Karya Saarthi official logo -->
    <clipPath id="logoClip">
      <circle cx="1065" cy="115" r="58"/>
    </clipPath>
  </defs>

  <!-- 1. Background Layers -->
  <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>
  <rect width="${width}" height="${height}" fill="url(#centerGlow)"/>

  <!-- 2. Tech Dot Matrix Grid -->
  <g opacity="0.10">
    ${Array.from({ length: 14 }).map((_, r) =>
      Array.from({ length: 24 }).map((_, c) =>
        `<circle cx="${65 + c * 46}" cy="${55 + r * 42}" r="1.5" fill="#FFFFFF"/>`
      ).join('')
    ).join('')}
  </g>

  <!-- Top Accent Color Bar -->
  <rect x="0" y="0" width="${width}" height="6" fill="url(#topRibbon)"/>

  <!-- 3. TOP-LEFT: Category Pill + Topic Badge -->
  <g transform="translate(65, 55)">
    <rect width="280" height="38" rx="19" fill="#0B1E38" stroke="${art.accentColor}" stroke-width="1.8" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
    <text x="24" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#E2E8F0" letter-spacing="0.06em">${escapeXml(art.category)}</text>
  </g>

  <g transform="translate(360, 55)">
    <rect width="230" height="38" rx="19" fill="#07192F" stroke="#334155" stroke-width="1.2"/>
    <circle cx="20" cy="19" r="4" fill="${art.accentSecondary}"/>
    <text x="32" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">${escapeXml(art.badge1)}</text>
  </g>

  <!-- 4. TOP-RIGHT: Official Karya Saarthi Seal Container -->
  <g>
    <!-- Outer Brand Aura Ring -->
    <circle cx="1065" cy="115" r="66" fill="none" stroke="${art.accentColor}" stroke-width="2" opacity="0.8"/>
    <!-- Clean Solid White Backdrop Disc -->
    <circle cx="1065" cy="115" r="61" fill="#FFFFFF" filter="drop-shadow(0 8px 20px rgba(0,0,0,0.7))"/>
    <!-- Official Logo Image clipped in circle -->
    <image href="${logoBase64}" x="1007" y="57" width="116" height="116" clip-path="url(#logoClip)" preserveAspectRatio="xMidYMid slice"/>
  </g>

  <!-- Brand watermark badge below logo -->
  <g transform="translate(1065, 192)">
    <text x="0" y="0" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#E2E8F0" letter-spacing="0.08em">KARYA SAARTHI</text>
    <text x="0" y="14" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="600" fill="#94A3B8" letter-spacing="0.04em">YOUR TRUSTED WORK COMPANION</text>
  </g>

  <!-- 5. CENTER THEMATIC ARTWORK (Thematic Visuals) -->
  ${art.renderCenterVisual}

  <!-- 6. BOTTOM SAFE TITLE PLATE -->
  <g transform="translate(600, 520)">
    <rect x="-480" y="-45" width="960" height="120" rx="20" fill="#07192F" fill-opacity="0.92" stroke="#1E3A5F" stroke-width="2" filter="drop-shadow(0 15px 35px rgba(0,0,0,0.7))"/>
    <rect x="-480" y="-45" width="8" height="120" rx="4" fill="${art.accentColor}"/>

    <text x="-450" y="2" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#FFFFFF" letter-spacing="-0.02em">
      ${escapeXml(art.title)}
    </text>

    <text x="-450" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="500" fill="#94A3B8">
      ${escapeXml(art.subtitle)}
    </text>

    <!-- Watch on YouTube Badge -->
    <g transform="translate(370, 5)">
      <rect x="-65" y="-20" width="130" height="34" rx="10" fill="#CC0000" stroke="#FF4D4D" stroke-width="1.2"/>
      <text x="0" y="2" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#FFFFFF">▶ WATCH VIDEO</text>
    </g>
  </g>
</svg>
`;

  const targetPath = path.join(outDir, art.fileName);
  await sharp(Buffer.from(svg))
    .jpeg({ quality: 95, progressive: true })
    .toFile(targetPath);

  console.log(`Generated Podcast: ${art.fileName}`);
}

async function run() {
  console.log('Generating 2 responsive podcast cover images with Karya Saarthi logo...');
  for (const art of PODCASTS) {
    await generatePodcastImage(art);
  }
  console.log('Done! Both podcast images created in /public/images/podcasts/');
}

run().catch(err => {
  console.error('Error generating podcast images:', err);
  process.exit(1);
});
