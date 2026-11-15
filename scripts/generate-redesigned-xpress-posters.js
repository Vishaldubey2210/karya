const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { DEFAULT_EXPRESS_SERVICES } = require('../lib/saarthiXpressData.ts');

const logoBuf = fs.readFileSync(path.join(process.cwd(), 'public', 'images', 'karyasaarthi-logo-hd.jpg'));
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

function formatTitleLines(title) {
  if (!title) return ['', ''];
  if (title.length <= 18) {
    return [title, ''];
  }
  if (title.includes('(')) {
    const parts = title.split('(');
    const line1 = parts[0].trim();
    const line2 = '(' + parts.slice(1).join('(').trim();
    return [line1, line2];
  }
  const words = title.split(' ');
  if (words.length <= 2) return [title, ''];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

function getServiceTheme(svc) {
  const t = (svc.title || '').toLowerCase();
  const c = (svc.category || '').toLowerCase();

  let heroIcon = '📄';
  let categoryTag = (svc.category || 'EXPRESS SERVICE').toUpperCase();
  let tagPill = svc.title;

  if (t.includes('thesis') || t.includes('dissertation')) {
    heroIcon = '🎓';
    categoryTag = 'ACADEMIC & RESEARCH';
    tagPill = 'Thesis & Academic Standard';
  } else if (t.includes('ai content') || t.includes('humanis')) {
    heroIcon = '🤖';
    categoryTag = 'AI & CONTENT POLISH';
    tagPill = 'Bypass AI Detectors';
  } else if (t.includes('plagiarism') || t.includes('turnitin')) {
    heroIcon = '🛡️';
    categoryTag = 'ORIGINALITY & AUDIT';
    tagPill = 'Turnitin Plagiarism Report';
  } else if (t.includes('resume') || t.includes('cv') || t.includes('ats')) {
    heroIcon = '💼';
    categoryTag = 'CAREER & PROFESSIONAL';
    tagPill = 'ATS-Optimized Format';
  } else if (t.includes('presentation') || t.includes('ppt') || t.includes('pitch')) {
    heroIcon = '📊';
    categoryTag = 'DESIGN & PRESENTATION';
    tagPill = 'Corporate & Pitch Deck';
  } else if (t.includes('logo') || t.includes('flyer') || t.includes('design')) {
    heroIcon = '🎨';
    categoryTag = 'CREATIVE & GRAPHICS';
    tagPill = 'High-CTR Visual Design';
  } else if (t.includes('video') || t.includes('reel') || t.includes('motion')) {
    heroIcon = '🎬';
    categoryTag = 'VIDEO & MULTIMEDIA';
    tagPill = 'Shorts, Reels & Motion';
  } else if (t.includes('web') || t.includes('wordpress') || t.includes('shopify') || t.includes('bug')) {
    heroIcon = '💻';
    categoryTag = 'TECH & WEB FIXES';
    tagPill = 'Rapid Web & UI Debug';
  } else if (t.includes('python') || t.includes('api') || t.includes('seo') || t.includes('script')) {
    heroIcon = '⚡';
    categoryTag = 'CODE & INTEGRATION';
    tagPill = 'Fast Code & API Fixes';
  } else if (t.includes('business plan') || t.includes('swot') || t.includes('model canvas')) {
    heroIcon = '📈';
    categoryTag = 'BUSINESS & STRATEGY';
    tagPill = 'Executive Business Plan';
  } else if (t.includes('data') || t.includes('excel') || t.includes('pdf')) {
    heroIcon = '📑';
    categoryTag = 'DATA & CONVERSION';
    tagPill = 'Excel & Document Setup';
  }

  // Ensure tagPill is clean & not too long
  if (tagPill.length > 30) {
    tagPill = tagPill.slice(0, 28) + '...';
  }

  return { heroIcon, categoryTag, tagPill };
}

function generateNewPosterSvg(svc) {
  const theme = getServiceTheme(svc);
  const [line1, line2] = formatTitleLines(svc.title);
  const deliveryHours = svc.delivery_hours || 4;
  const deliveryBadge = `⚡ ${deliveryHours}-HOUR EXPRESS DELIVERY`;
  
  const priceRange = svc.price_min && svc.price_max
    ? `₹${svc.price_min.toLocaleString('en-IN')} - ₹${svc.price_max.toLocaleString('en-IN')}`
    : (svc.price_min ? `Starts ₹${svc.price_min.toLocaleString('en-IN')}` : 'Best Price Guaranteed');

  const titleSize = line2 ? 46 : 50;

  return `
<svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient (Rich Navy #0B192C to Electric Teal #0E4D64) -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#071220" />
      <stop offset="45%" stop-color="#0B192C" />
      <stop offset="100%" stop-color="#0E4D64" />
    </linearGradient>

    <!-- Speed Radial Glows -->
    <radialGradient id="tealGlow" cx="80%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#00F0FF" stop-opacity="0.35" />
      <stop offset="50%" stop-color="#0E4D64" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="orangeGlow" cx="30%" cy="80%" r="55%">
      <stop offset="0%" stop-color="#FF6B00" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <!-- 3D Gold Gradient for Primary Typography & Pills -->
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF275" />
      <stop offset="40%" stop-color="#FFB800" />
      <stop offset="100%" stop-color="#E08B00" />
    </linearGradient>

    <!-- 3D Orange Express Badge Gradient -->
    <linearGradient id="expressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FF3D00" />
      <stop offset="40%" stop-color="#FF7A00" />
      <stop offset="100%" stop-color="#FFB800" />
    </linearGradient>

    <!-- 3D Stopwatch Metallic Bezel -->
    <linearGradient id="metalBezel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E2E8F0" />
      <stop offset="30%" stop-color="#00F0FF" />
      <stop offset="70%" stop-color="#1E293B" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>

    <!-- Dial Gradient -->
    <radialGradient id="dialGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#0B192C" />
      <stop offset="70%" stop-color="#040914" />
      <stop offset="100%" stop-color="#00F0FF" stop-opacity="0.4" />
    </radialGradient>

    <!-- Neon Green Verified Badge -->
    <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34D399" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>

    <!-- Shadow & Glow Filters -->
    <filter id="heroShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#000000" flood-opacity="0.75" />
    </filter>

    <filter id="badgePopGlow" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="8" stdDeviation="14" flood-color="#FF5100" flood-opacity="0.7" />
    </filter>

    <filter id="neonTeal" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0" stdDeviation="12" flood-color="#00F0FF" flood-opacity="0.6" />
    </filter>
  </defs>

  <!-- 1. Background Fill -->
  <rect width="1024" height="1024" fill="url(#bgGrad)" />
  <rect width="1024" height="1024" fill="url(#tealGlow)" />
  <rect width="1024" height="1024" fill="url(#orangeGlow)" />

  <!-- Dynamic Speed Lines & Streaks -->
  <g opacity="0.25" stroke="#00F0FF" stroke-width="2" stroke-linecap="round">
    <line x1="-50" y1="260" x2="420" y2="180" stroke-dasharray="24 32" stroke-width="2.5" />
    <line x1="80" y1="420" x2="680" y2="310" stroke-dasharray="35 45" stroke-width="3" />
    <line x1="20" y1="590" x2="520" y2="500" stroke-dasharray="18 26" stroke-width="2" />
    <line x1="150" y1="740" x2="820" y2="620" stroke-dasharray="40 50" stroke-width="3.5" />
  </g>

  <!-- 2. TOP-LEFT LOGO: Clean, Large & Prominent White Pill Badge -->
  <g transform="translate(56, 48)" filter="url(#heroShadow)">
    <rect width="395" height="92" rx="46" fill="#FFFFFF" stroke="#FFB800" stroke-width="2.5" />
    <circle cx="48" cy="46" r="36" fill="#F8FAFC" />
    <clipPath id="logoClip_${svc.id}">
      <circle cx="48" cy="46" r="35" />
    </clipPath>
    <image href="${logoBase64}" x="12" y="10" width="72" height="72" clip-path="url(#logoClip_${svc.id})" />

    <text x="96" y="44" fill="#0B192C" font-family="'Segoe UI', Roboto, sans-serif" font-size="23" font-weight="900" letter-spacing="0.5">KARYA SAARTHI</text>
    <text x="96" y="68" fill="#D97706" font-family="'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="800" letter-spacing="2.2">YOUR TRUSTED WORK COMPANION</text>
  </g>

  <!-- Top-Right Category Pill -->
  <g transform="translate(680, 64)">
    <rect width="288" height="60" rx="30" fill="rgba(11, 25, 44, 0.75)" stroke="#00F0FF" stroke-width="2" filter="url(#heroShadow)" />
    <text x="144" y="38" text-anchor="middle" fill="#00F0FF" font-family="'Segoe UI', Roboto, sans-serif" font-size="14.5" font-weight="900" letter-spacing="1.5">
      ${escapeXml(theme.categoryTag)}
    </text>
  </g>

  <!-- 3. POP-OUT "⚡ 4-HOUR EXPRESS DELIVERY" HERO BADGE -->
  <g transform="translate(56, 180)" filter="url(#badgePopGlow)">
    <rect width="530" height="76" rx="38" fill="url(#expressGrad)" stroke="#FFE885" stroke-width="3.5" />
    
    <!-- Neon Pulsing Accent Circle with Vector Lightning Bolt -->
    <circle cx="42" cy="38" r="24" fill="#FFFFFF" />
    <g transform="translate(30, 22)">
      <polygon points="14,2 4,18 13,18 9,32 24,14 15,14" fill="#FF7A00" stroke="#FF4500" stroke-width="1.2" />
    </g>

    <text x="82" y="48" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="24.5" font-weight="900" letter-spacing="1.2">
      ${escapeXml(deliveryBadge)}
    </text>
  </g>

  <!-- 4. LEFT-CENTER: BOLD, LARGE TYPOGRAPHY (>55% Hierarchy) -->
  <g transform="translate(56, 305)">
    <!-- Main Service Title Line 1 (Large Crisp White) -->
    <text x="0" y="55" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="${titleSize}" font-weight="900" letter-spacing="-0.5" filter="url(#heroShadow)">
      ${escapeXml(line1)}
    </text>

    <!-- Main Service Title Line 2 (Golden Yellow Accent) -->
    ${line2 ? `
    <text x="0" y="118" fill="#FFB800" font-family="'Segoe UI', Roboto, sans-serif" font-size="${titleSize}" font-weight="900" letter-spacing="-0.5" filter="url(#heroShadow)">
      ${escapeXml(line2)}
    </text>` : ''}

    <!-- Large Bright Yellow Tag Pill (Service Subtitle Badge) -->
    <g transform="translate(0, ${line2 ? 155 : 95})" filter="url(#heroShadow)">
      <rect width="${Math.min(540, Math.max(340, (theme.tagPill.length * 15) + 60))}" height="64" rx="20" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2.5" />
      <text x="22" y="42" font-size="24">${theme.heroIcon}</text>
      <text x="58" y="42" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="900" letter-spacing="-0.2">
        ${escapeXml(theme.tagPill)}
      </text>
    </g>

    <!-- Key Benefit Line (Crisp White + Bright Green Check) -->
    <g transform="translate(0, ${line2 ? 250 : 190})">
      <circle cx="16" cy="18" r="14" fill="url(#greenGrad)" filter="url(#heroShadow)" />
      <text x="16" y="24" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">✓</text>
      <text x="40" y="25" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="800">
        100% Confidential • Verified Experts • Guaranteed
      </text>
    </g>

    <!-- Pricing Callout Badge -->
    <g transform="translate(0, ${line2 ? 305 : 245})">
      <rect width="330" height="56" rx="28" fill="rgba(0, 240, 255, 0.15)" stroke="#00F0FF" stroke-width="2.5" filter="url(#heroShadow)" />
      <circle cx="28" cy="28" r="16" fill="#00F0FF" />
      <text x="28" y="34" text-anchor="middle" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="900">₹</text>
      <text x="56" y="36" fill="#00F0FF" font-family="'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="900">
        ${escapeXml(priceRange)}
      </text>
    </g>
  </g>

  <!-- 5. RIGHT SIDE: 3D EXPRESS DELIVERY VISUALS (Shifted slightly to right) -->
  <g transform="translate(640, 240)" filter="url(#heroShadow)">
    <!-- Speed Aura -->
    <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

    <!-- 3D Rocket Streaking Diagonally -->
    <g transform="translate(200, 30) rotate(-22)">
      <path d="M 0,-40 C 25,-10 25,30 0,60 C -25,30 -25,-10 0,-40 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2" />
      <polygon points="-8,-40 8,-40 0,-60" fill="#FF4500" />
      <circle cx="0" cy="5" r="12" fill="#00F0FF" stroke="#0E4D64" stroke-width="3" />
      <polygon points="-18,20 -38,50 -18,45" fill="#FFB800" />
      <polygon points="18,20 38,50 18,45" fill="#FFB800" />
      <path d="M -10,60 Q 0,110 10,60 Q 0,85 -10,60 Z" fill="url(#expressGrad)" filter="url(#badgePopGlow)" />
    </g>

    <!-- 3D Floating Polished Document Sheet -->
    <g transform="translate(10, 190) rotate(-10)" filter="url(#heroShadow)">
      <rect width="135" height="170" rx="14" fill="#FFFFFF" stroke="#00F0FF" stroke-width="2.5" />
      <rect x="16" y="22" width="68" height="12" rx="6" fill="#0B192C" />
      <rect x="16" y="46" width="100" height="6" rx="3" fill="#94A3B8" />
      <rect x="16" y="62" width="90" height="6" rx="3" fill="#94A3B8" />
      <rect x="16" y="78" width="76" height="6" rx="3" fill="#94A3B8" />
      <rect x="16" y="94" width="100" height="6" rx="3" fill="#94A3B8" />
      <circle cx="92" cy="132" r="20" fill="url(#goldGrad)" />
      <text x="92" y="138" text-anchor="middle" font-size="15">★</text>
    </g>

    <!-- 3D Glowing Stopwatch / Timer -->
    <g transform="translate(130, 160)" filter="url(#neonTeal)">
      <rect x="78" y="-22" width="28" height="24" rx="6" fill="url(#metalBezel)" stroke="#00F0FF" stroke-width="2" />
      <rect x="72" y="-30" width="40" height="12" rx="4" fill="#FFB800" />

      <circle cx="92" cy="92" r="102" fill="url(#metalBezel)" stroke="#00F0FF" stroke-width="3" filter="url(#heroShadow)" />
      <circle cx="92" cy="92" r="85" fill="url(#dialGrad)" />

      <g stroke="#00F0FF" stroke-width="2" opacity="0.75">
        <line x1="92" y1="18" x2="92" y2="28" stroke-width="4" stroke="#FFB800" />
        <line x1="92" y1="166" x2="92" y2="156" stroke-width="4" />
        <line x1="18" y1="92" x2="28" y2="92" stroke-width="4" />
        <line x1="166" y1="92" x2="156" y2="92" stroke-width="4" stroke="#FFB800" />
      </g>

      <circle cx="92" cy="92" r="64" fill="none" stroke="url(#expressGrad)" stroke-width="8" stroke-dasharray="270 380" stroke-linecap="round" />

      <line x1="92" y1="92" x2="136" y2="42" stroke="#FFB800" stroke-width="5" stroke-linecap="round" filter="url(#badgePopGlow)" />
      <circle cx="92" cy="92" r="10" fill="#FFFFFF" stroke="#0B192C" stroke-width="3" />

      <rect x="56" y="110" width="72" height="26" rx="6" fill="#030712" stroke="#00F0FF" stroke-width="1.5" />
      <text x="92" y="128" text-anchor="middle" fill="#00F0FF" font-family="'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="900" letter-spacing="1">
        ${deliveryHours}:00:00
      </text>
    </g>

    <!-- Floating 3D Verified Checkmark Badge -->
    <g transform="translate(180, 310)" filter="url(#heroShadow)">
      <circle cx="48" cy="48" r="44" fill="url(#greenGrad)" stroke="#FFFFFF" stroke-width="3.5" />
      <circle cx="48" cy="48" r="36" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-dasharray="6 6" />
      <text x="48" y="60" text-anchor="middle" fill="#FFFFFF" font-size="36" font-weight="900">✓</text>
    </g>
  </g>

  <!-- 6. BOTTOM BRAND ACCENT FOOTER BAR -->
  <g transform="translate(0, 936)">
    <rect width="1024" height="88" fill="#071220" />
    <line x1="0" y1="0" x2="1024" y2="0" stroke="#FFB800" stroke-width="3" />
    <line x1="0" y1="3" x2="1024" y2="3" stroke="#00F0FF" stroke-width="1" />

    <text x="56" y="52" fill="#FFB800" font-family="'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="900" letter-spacing="1">
      KARYA SAARTHI EXPRESS
    </text>
    <text x="340" y="52" fill="#94A3B8" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700">
      •  FAST TURNAROUND  •  100% CONFIDENTIAL  •  EXPERT QUALITY
    </text>

    <g transform="translate(835, 18)">
      <rect width="145" height="50" rx="25" fill="url(#goldGrad)" filter="url(#heroShadow)" />
      <text x="72" y="32" text-anchor="middle" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="14.5" font-weight="900">
        BOOK NOW ➔
      </text>
    </g>
  </g>
</svg>
`;
}

async function renderAll() {
  const outDir = path.join(process.cwd(), 'public', 'images', 'saarthi-xpress');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  console.log(`Starting generation of ${DEFAULT_EXPRESS_SERVICES.length} high-impact 3D tech banners...`);
  const startTime = Date.now();
  let done = 0;

  for (const svc of DEFAULT_EXPRESS_SERVICES) {
    const filename = `${svc.slug || `express-svc-${svc.id}`}.jpg`;
    const dest = path.join(outDir, filename);
    const svg = generateNewPosterSvg(svc);

    await sharp(Buffer.from(svg))
      .jpeg({ quality: 92 })
      .toFile(dest);

    done++;
    if (done % 20 === 0 || done === DEFAULT_EXPRESS_SERVICES.length) {
      console.log(`[${done}/${DEFAULT_EXPRESS_SERVICES.length}] Generated ${filename}`);
    }
  }

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\nSuccessfully rendered all ${done} redesigned thumbnails in ${elapsed}s!`);
}

renderAll().catch(console.error);
