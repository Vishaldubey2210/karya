const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const outDir = path.join(process.cwd(), 'public', 'images', 'articles');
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

const POSTERS = [
  // 1. Academic Research Paper Guide
  {
    fileName: 'academic-research-paper-guide.jpg',
    badge: '🎓 ACADEMIC RESEARCH • THESIS & DISSERTATION',
    subBadge: 'Peer-Reviewed Methods • Scopus & UGC',
    title: 'Research Methodology Guide',
    accentColor: '#10B981',
    accentSecondary: '#F59E0B',
    bgStart: '#04132B',
    bgMid: '#06283B',
    bgEnd: '#020E1F',
    centerArtwork: `
      <!-- 3D Mortarboard Graduation Cap -->
      <g transform="translate(600, 235)">
        <!-- Cap Diamond Top -->
        <polygon points="0,-75 160,-25 0,25 -160,-25" fill="#0B2545" stroke="#10B981" stroke-width="3" filter="drop-shadow(0 12px 28px rgba(0,0,0,0.7))"/>
        <!-- Skullcap -->
        <path d="M-80,-10 Q0,55 80,-10 L60,35 Q0,75 -60,35 Z" fill="#081A32" stroke="#0D9488" stroke-width="2"/>
        <!-- Gold Center Button & Tassel -->
        <circle cx="0" cy="-25" r="8" fill="#F59E0B" stroke="#FDE68A" stroke-width="2"/>
        <path d="M0,-25 Q80,-5 100,45 Q106,75 104,105" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
        <polygon points="98,105 110,105 107,135 101,135" fill="#F59E0B"/>
      </g>

      <!-- Illuminated Manuscript Book -->
      <g transform="translate(400, 310)">
        <ellipse cx="0" cy="55" rx="100" ry="20" fill="rgba(0,0,0,0.5)"/>
        <!-- Left Open Page -->
        <path d="M-95,25 Q-45,15 0,25 L0,-50 Q-45,-60 -95,-50 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
        <!-- Right Open Page -->
        <path d="M0,25 Q45,15 95,25 L95,-50 Q45,-60 0,-50 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <!-- Data lines -->
        <line x1="-80" y1="-32" x2="-20" y2="-32" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="-80" y1="-18" x2="-25" y2="-18" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="-80" y1="-4" x2="-35" y2="-4" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="-80" y1="10" x2="-20" y2="10" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="20" y1="-32" x2="80" y2="-32" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
        <line x1="20" y1="-18" x2="75" y2="-18" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="20" y1="-4" x2="65" y2="-4" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <line x1="20" y1="10" x2="80" y2="10" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
        <!-- Golden Ribbon -->
        <path d="M0,-50 Q-10,5 -8,55 L0,47 L8,55 Q-2,5 0,-50" fill="#F59E0B"/>
      </g>

      <!-- Scientific Orbitals & Data Graph -->
      <g transform="translate(800, 300)">
        <circle cx="0" cy="0" r="18" fill="#10B981" filter="drop-shadow(0 0 16px #10B981)"/>
        <ellipse cx="0" cy="0" rx="85" ry="30" fill="none" stroke="#34D399" stroke-width="2.5" stroke-dasharray="8 6" transform="rotate(30)"/>
        <circle cx="65" cy="22" r="7" fill="#F59E0B" filter="drop-shadow(0 0 10px #F59E0B)"/>
        <ellipse cx="0" cy="0" rx="85" ry="30" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="8 6" transform="rotate(-30)"/>
        <circle cx="-60" cy="28" r="6" fill="#38BDF8" filter="drop-shadow(0 0 10px #38BDF8)"/>
      </g>
    `
  },

  // 2. Modern Full-Stack Architecture
  {
    fileName: 'modern-fullstack-architecture.jpg',
    badge: '💻 SOFTWARE ENGINEERING • NEXT.JS 16 & CLOUD',
    subBadge: 'Supabase PostgreSQL • Server Architecture',
    title: 'Full-Stack Web Architecture',
    accentColor: '#0EA5E9',
    accentSecondary: '#10B981',
    bgStart: '#030E1F',
    bgMid: '#06203D',
    bgEnd: '#020A17',
    centerArtwork: `
      <!-- Central Cloud Server Rack -->
      <g transform="translate(600, 240)">
        <path d="M-120,15 C-155,15 -165,-25 -135,-48 C-142,-82 -105,-105 -70,-90 C-48,-128 20,-132 55,-100 C90,-122 132,-95 125,-60 C155,-50 162,-5 135,15 Z" fill="#0E7490" fill-opacity="0.22" stroke="#06B6D4" stroke-width="2" stroke-dasharray="6 4" filter="drop-shadow(0 0 25px rgba(6,182,212,0.4))"/>

        <!-- Server Blade 1 -->
        <g transform="translate(-110, -55)">
          <rect width="220" height="38" rx="10" fill="#0B2545" stroke="#38BDF8" stroke-width="2" filter="drop-shadow(0 6px 16px rgba(0,0,0,0.6))"/>
          <circle cx="22" cy="19" r="5" fill="#10B981" filter="drop-shadow(0 0 8px #10B981)"/>
          <circle cx="38" cy="19" r="5" fill="#38BDF8"/>
          <line x1="85" y1="19" x2="175" y2="19" stroke="#1E3A5F" stroke-width="5" stroke-linecap="round"/>
          <rect x="185" y="11" width="20" height="16" rx="3" fill="#0284C7"/>
        </g>
        <!-- Server Blade 2 -->
        <g transform="translate(-110, -8)">
          <rect width="220" height="38" rx="10" fill="#0B2545" stroke="#0284C7" stroke-width="2" filter="drop-shadow(0 6px 16px rgba(0,0,0,0.6))"/>
          <circle cx="22" cy="19" r="5" fill="#10B981" filter="drop-shadow(0 0 8px #10B981)"/>
          <circle cx="38" cy="19" r="5" fill="#06B6D4"/>
          <line x1="85" y1="19" x2="155" y2="19" stroke="#1E3A5F" stroke-width="5" stroke-linecap="round"/>
          <rect x="185" y="11" width="20" height="16" rx="3" fill="#10B981"/>
        </g>
        <!-- Server Blade 3 -->
        <g transform="translate(-110, 38)">
          <rect width="220" height="38" rx="10" fill="#0B2545" stroke="#0369A1" stroke-width="2" filter="drop-shadow(0 6px 16px rgba(0,0,0,0.6))"/>
          <circle cx="22" cy="19" r="5" fill="#10B981" filter="drop-shadow(0 0 8px #10B981)"/>
          <circle cx="38" cy="19" r="5" fill="#38BDF8"/>
          <line x1="85" y1="19" x2="165" y2="19" stroke="#1E3A5F" stroke-width="5" stroke-linecap="round"/>
          <rect x="185" y="11" width="20" height="16" rx="3" fill="#38BDF8"/>
        </g>
      </g>

      <!-- Left Code Terminal -->
      <g transform="translate(360, 270)">
        <rect x="-90" y="-60" width="180" height="120" rx="14" fill="#020617" stroke="#1E293B" stroke-width="2" filter="drop-shadow(0 12px 28px rgba(0,0,0,0.7))"/>
        <circle cx="-70" cy="-42" r="4.5" fill="#EF4444"/>
        <circle cx="-56" cy="-42" r="4.5" fill="#F59E0B"/>
        <circle cx="-42" cy="-42" r="4.5" fill="#10B981"/>
        <text x="-70" y="-16" font-family="'JetBrains Mono', Consolas, monospace" font-size="11" font-weight="700" fill="#38BDF8">&lt;NextServer /&gt;</text>
        <text x="-70" y="3" font-family="'JetBrains Mono', Consolas, monospace" font-size="10" fill="#94A3B8">export async ()</text>
        <text x="-70" y="21" font-family="'JetBrains Mono', Consolas, monospace" font-size="10" fill="#34D399">const db = sql()</text>
        <text x="-70" y="39" font-family="'JetBrains Mono', Consolas, monospace" font-size="10" fill="#FDE047">return cached;</text>
      </g>

      <!-- Right Supabase Database Stack -->
      <g transform="translate(840, 270)">
        <g transform="translate(0, 35)">
          <path d="M-65,0 L-65,28 Q0,45 65,28 L65,0 Q0,20 -65,0 Z" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.8"/>
          <ellipse cx="0" cy="0" rx="65" ry="18" fill="#0369A1" stroke="#38BDF8" stroke-width="1.8"/>
        </g>
        <g transform="translate(0, 6)">
          <path d="M-65,0 L-65,25 Q0,42 65,25 L65,0 Q0,18 -65,0 Z" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.8"/>
          <ellipse cx="0" cy="0" rx="65" ry="18" fill="#0284C7" stroke="#38BDF8" stroke-width="1.8"/>
        </g>
        <g transform="translate(0, -22)">
          <path d="M-65,0 L-65,25 Q0,42 65,25 L65,0 Q0,18 -65,0 Z" fill="#0284C7" stroke="#38BDF8" stroke-width="1.8"/>
          <ellipse cx="0" cy="0" rx="65" ry="18" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2.5"/>
        </g>
      </g>
    `
  },

  // 3. International Technical SEO
  {
    fileName: 'international-technical-seo.jpg',
    badge: '🌐 DIGITAL GROWTH • INTERNATIONAL TECHNICAL SEO',
    subBadge: 'Schema.org JSON-LD • Multi-Region Scaling',
    title: 'Global Search Optimization',
    accentColor: '#A855F7',
    accentSecondary: '#06B6D4',
    bgStart: '#080820',
    bgMid: '#161438',
    bgEnd: '#050514',
    centerArtwork: `
      <!-- 3D Holographic Globe -->
      <g transform="translate(600, 245)">
        <circle cx="0" cy="0" r="100" fill="#0F1035" stroke="#A855F7" stroke-width="3" filter="drop-shadow(0 0 35px rgba(168,85,247,0.5))"/>
        <!-- Longitude Ellipses -->
        <ellipse cx="0" cy="0" rx="35" ry="100" fill="none" stroke="#C084FC" stroke-width="1.5" stroke-dasharray="6 4"/>
        <ellipse cx="0" cy="0" rx="72" ry="100" fill="none" stroke="#A855F7" stroke-width="1.5" stroke-dasharray="6 4"/>
        <!-- Latitude Lines -->
        <line x1="-95" y1="-35" x2="95" y2="-35" stroke="#60A5FA" stroke-width="1.5" stroke-dasharray="6 4"/>
        <line x1="-100" y1="0" x2="100" y2="0" stroke="#06B6D4" stroke-width="2.5"/>
        <line x1="-95" y1="35" x2="95" y2="35" stroke="#60A5FA" stroke-width="1.5" stroke-dasharray="6 4"/>

        <!-- Orbiting Ring -->
        <ellipse cx="0" cy="0" rx="145" ry="45" fill="none" stroke="#06B6D4" stroke-width="2.5" stroke-dasharray="10 6" transform="rotate(-25)"/>
        <!-- Ranking #1 Beacon -->
        <g transform="translate(65, -60)">
          <rect x="-24" y="-24" width="48" height="48" rx="12" fill="#F59E0B" filter="drop-shadow(0 0 16px #F59E0B)"/>
          <text x="0" y="8" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#FFFFFF">#1</text>
        </g>
      </g>

      <!-- Left Schema JSON-LD Card -->
      <g transform="translate(360, 275)">
        <rect x="-85" y="-55" width="170" height="110" rx="14" fill="#0B0D2A" stroke="#8B5CF6" stroke-width="2" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.6))"/>
        <text x="-65" y="-30" font-family="'JetBrains Mono', Consolas, monospace" font-size="10" font-weight="800" fill="#C084FC">{ @context }</text>
        <text x="-65" y="-12" font-family="'JetBrains Mono', Consolas, monospace" font-size="9" fill="#94A3B8">"type": "Article"</text>
        <text x="-65" y="6" font-family="'JetBrains Mono', Consolas, monospace" font-size="9" fill="#38BDF8">"hreflang": "en-US"</text>
        <text x="-65" y="24" font-family="'JetBrains Mono', Consolas, monospace" font-size="9" fill="#34D399">"canonical": true</text>
      </g>

      <!-- Right Search Metrics Card -->
      <g transform="translate(840, 275)">
        <rect x="-85" y="-55" width="170" height="110" rx="14" fill="#0B0D2A" stroke="#06B6D4" stroke-width="2" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.6))"/>
        <text x="-65" y="-30" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#38BDF8">CORE WEB VITALS</text>
        <text x="-65" y="-5" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#34D399">0.4s LCP</text>
        <text x="-65" y="16" font-family="system-ui, sans-serif" font-size="9" font-weight="600" fill="#94A3B8">CLS: 0.00 • FID: 12ms</text>
        <text x="-65" y="34" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FBBF24">Top 1% Global Speed</text>
      </g>
    `
  },

  // 4. Agile Project Scoping & Milestones
  {
    fileName: 'agile-project-scoping-milestones.jpg',
    badge: '📋 ENTERPRISE DELIVERY • AGILE SCOPING & MILESTONES',
    subBadge: 'Sprint Architecture • Milestone Escrow',
    title: 'Agile Project Engineering',
    accentColor: '#F59E0B',
    accentSecondary: '#3B82F6',
    bgStart: '#140E04',
    bgMid: '#261A07',
    bgEnd: '#0F0902',
    centerArtwork: `
      <!-- Ascending Agile Milestone Steps -->
      <g transform="translate(600, 245)">
        <!-- Milestone Pathway Base Grid -->
        <ellipse cx="0" cy="85" rx="180" ry="40" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.4"/>

        <!-- Step 1: Scoping -->
        <g transform="translate(-130, 20)">
          <rect x="-40" y="-30" width="80" height="60" rx="12" fill="#1C1917" stroke="#78716C" stroke-width="2"/>
          <text x="0" y="-5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#D6D3D1">PHASE 1</text>
          <text x="0" y="15" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="600" fill="#A8A29E">Scoping</text>
        </g>

        <!-- Step 2: Sprint Arch -->
        <g transform="translate(-45, -20)">
          <rect x="-45" y="-35" width="90" height="70" rx="14" fill="#292524" stroke="#F59E0B" stroke-width="2.5"/>
          <text x="0" y="-8" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FDE047">PHASE 2</text>
          <text x="0" y="12" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600" fill="#FED7AA">Sprint Build</text>
        </g>

        <!-- Step 3: Verified Delivery (Summit) -->
        <g transform="translate(65, -70)">
          <rect x="-55" y="-40" width="110" height="80" rx="16" fill="#042F2E" stroke="#10B981" stroke-width="3" filter="drop-shadow(0 10px 25px rgba(16,185,129,0.5))"/>
          <circle cx="0" cy="-12" r="14" fill="#10B981"/>
          <text x="0" y="-7" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">✓</text>
          <text x="0" y="14" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#A7F3D0">DEPLOY</text>
          <text x="0" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#6EE7B7">100% Quality</text>
        </g>
      </g>

      <!-- Left Escrow Shield -->
      <g transform="translate(360, 275)">
        <rect x="-85" y="-55" width="170" height="110" rx="14" fill="#1C1917" stroke="#F59E0B" stroke-width="2" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.6))"/>
        <path d="M0,-30 L30,-15 L30,10 Q0,35 -30,10 L-30,-15 Z" fill="#78350F" stroke="#FBBF24" stroke-width="2"/>
        <text x="0" y="0" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#FFFFFF">🛡️</text>
        <text x="0" y="32" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FEF3C7">Milestone Escrow</text>
      </g>

      <!-- Right Velocity Meter -->
      <g transform="translate(840, 275)">
        <rect x="-85" y="-55" width="170" height="110" rx="14" fill="#1C1917" stroke="#3B82F6" stroke-width="2" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.6))"/>
        <text x="-65" y="-30" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#60A5FA">SPRINT VELOCITY</text>
        <text x="-65" y="-5" font-family="system-ui, sans-serif" font-size="19" font-weight="900" fill="#93C5FD">2.4x Speed</text>
        <text x="-65" y="16" font-family="system-ui, sans-serif" font-size="9" font-weight="600" fill="#94A3B8">0 Scope Creep</text>
        <text x="-65" y="34" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#34D399">✓ On-Time Delivery</text>
      </g>
    `
  },

  // 5. Saarthi Xpress Sprint Delivery
  {
    fileName: 'saarthi-xpress-podcast-banner.jpg',
    badge: '⚡ FAST-TRACK SPRINT • SAARTHI XPRESS 1-24H',
    subBadge: 'Rapid Delivery Engine • Verified Deliverables',
    title: 'Sprint Engineering & Delivery',
    accentColor: '#FF6B35',
    accentSecondary: '#F59E0B',
    bgStart: '#1A0803',
    bgMid: '#2B1207',
    bgEnd: '#120401',
    centerArtwork: `
      <!-- Supersonic Saarthi Xpress Jet & Speed Dial -->
      <g transform="translate(600, 240)">
        <!-- Outer Speed Trails -->
        <line x1="-180" y1="-30" x2="-80" y2="-30" stroke="#FF6B35" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <line x1="-220" y1="0" x2="-60" y2="0" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/>
        <line x1="-190" y1="30" x2="-70" y2="30" stroke="#FF6B35" stroke-width="3" stroke-linecap="round" opacity="0.6"/>

        <!-- Supersonic Aerospace Jet Body -->
        <g transform="translate(20, 0)">
          <!-- Main Jet Delta Fuselage -->
          <polygon points="120,0 -40,-45 -20,0 -40,45" fill="#FF4500" stroke="#FDE047" stroke-width="3" filter="drop-shadow(0 0 35px rgba(255,69,0,0.8))"/>
          <!-- Inner Cockpit canopy -->
          <polygon points="60,0 0,-15 15,0 0,15" fill="#FFFFFF" opacity="0.9"/>
          <!-- Jet Afterburner Plasma Flame -->
          <polygon points="-40,0 -110,-12 -80,0 -110,12" fill="#FDE047" filter="drop-shadow(0 0 20px #FFD700)"/>
        </g>
      </g>

      <!-- Left 24H Delivery Timer -->
      <g transform="translate(360, 275)">
        <rect x="-85" y="-55" width="170" height="110" rx="14" fill="#1C0A04" stroke="#FF6B35" stroke-width="2" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.6))"/>
        <text x="-65" y="-30" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#F97316">DELIVERY ENGINE</text>
        <text x="-65" y="-5" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#FED7AA">1 - 24 Hours</text>
        <text x="-65" y="16" font-family="system-ui, sans-serif" font-size="9" font-weight="600" fill="#94A3B8">Emergency Fast-Track</text>
        <text x="-65" y="34" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FBBF24">⚡ Guaranteed SLA</text>
      </g>

      <!-- Right Specialist Verification Shield -->
      <g transform="translate(840, 275)">
        <rect x="-85" y="-55" width="170" height="110" rx="14" fill="#1C0A04" stroke="#F59E0B" stroke-width="2" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.6))"/>
        <text x="-65" y="-30" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FBBF24">SPECIALIST AUDIT</text>
        <text x="-65" y="-5" font-family="system-ui, sans-serif" font-size="18" font-weight="900" fill="#34D399">&lt; 2h Scoping</text>
        <text x="-65" y="16" font-family="system-ui, sans-serif" font-size="9" font-weight="600" fill="#94A3B8">Direct Expert Match</text>
        <text x="-65" y="34" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FED7AA">✓ 100% Client IP</text>
      </g>
    `
  }
];

async function generatePoster(art) {
  const width = 1200;
  const height = 675;

  const svg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Multi-Stop Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${art.bgStart}"/>
      <stop offset="50%" stop-color="${art.bgMid}"/>
      <stop offset="100%" stop-color="${art.bgEnd}"/>
    </linearGradient>

    <!-- Center Radial Glow -->
    <radialGradient id="centerGlow" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="${art.accentColor}" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="${art.accentSecondary}" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <!-- Top Border Ribbon -->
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

  <!-- 2. Tech Dot Matrix Grid (Restricted, elegant) -->
  <g opacity="0.10">
    ${Array.from({ length: 14 }).map((_, r) =>
      Array.from({ length: 24 }).map((_, c) =>
        `<circle cx="${65 + c * 46}" cy="${55 + r * 42}" r="1.5" fill="#FFFFFF"/>`
      ).join('')
    ).join('')}
  </g>

  <!-- Top Accent Color Bar -->
  <rect x="0" y="0" width="${width}" height="6" fill="url(#topRibbon)"/>

  <!-- 3. TOP-LEFT: Category Pill + SubBadge (Inside safe margin) -->
  <g transform="translate(65, 55)">
    <rect width="360" height="38" rx="19" fill="#0B1E38" stroke="${art.accentColor}" stroke-width="1.8" filter="drop-shadow(0 4px 14px rgba(0,0,0,0.5))"/>
    <text x="24" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="800" fill="#E2E8F0" letter-spacing="0.05em">${escapeXml(art.badge)}</text>
  </g>

  <g transform="translate(440, 55)">
    <rect width="260" height="38" rx="19" fill="#07192F" stroke="#334155" stroke-width="1.2"/>
    <circle cx="20" cy="19" r="4" fill="${art.accentSecondary}"/>
    <text x="32" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">${escapeXml(art.subBadge)}</text>
  </g>

  <!-- 4. TOP-RIGHT: Official Karya Saarthi Seal Container (Inside safe margin) -->
  <g>
    <!-- Outer Brand Aura Ring -->
    <circle cx="1065" cy="115" r="66" fill="none" stroke="${art.accentColor}" stroke-width="2.5" opacity="0.85"/>
    <!-- Clean Solid White Backdrop Disc -->
    <circle cx="1065" cy="115" r="61" fill="#FFFFFF" filter="drop-shadow(0 8px 24px rgba(0,0,0,0.75))"/>
    <!-- Official Logo Image clipped in circle -->
    <image href="${logoBase64}" x="1007" y="57" width="116" height="116" clip-path="url(#logoClip)" preserveAspectRatio="xMidYMid slice"/>
  </g>

  <!-- Brand watermark badge below logo -->
  <g transform="translate(1065, 192)">
    <text x="0" y="0" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#E2E8F0" letter-spacing="0.08em">KARYA SAARTHI</text>
    <text x="0" y="14" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="600" fill="#94A3B8" letter-spacing="0.04em">YOUR TRUSTED WORK COMPANION</text>
  </g>

  <!-- 5. CENTER THEMATIC ARTWORK (Tailored 3D Visual Centerpiece) -->
  ${art.centerArtwork}

  <!-- 6. BOTTOM SAFE EMBLEM: Compact, Focused, NEVER cut off -->
  <g transform="translate(600, 535)">
    <!-- Compact Pill Frame: only 680px wide (fits inside 100% of thumbnails!) -->
    <rect x="-340" y="-38" width="680" height="76" rx="22" fill="#07192F" fill-opacity="0.95" stroke="${art.accentColor}" stroke-width="2" filter="drop-shadow(0 15px 35px rgba(0,0,0,0.75))"/>

    <text x="0" y="8" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="900" fill="#FFFFFF" letter-spacing="-0.01em">
      ${escapeXml(art.title)}
    </text>
  </g>
</svg>
`;

  const targetPath = path.join(outDir, art.fileName);
  await sharp(Buffer.from(svg))
    .jpeg({ quality: 95, progressive: true })
    .toFile(targetPath);

  console.log(`Generated Poster: ${art.fileName}`);
}

async function run() {
  console.log('Generating 5 ultra-responsive, beautiful article posters with Karya Saarthi logo...');
  for (const art of POSTERS) {
    await generatePoster(art);
  }
  console.log('Done! All 5 article posters successfully updated in public/images/articles/');
}

run().catch(err => {
  console.error('Error generating posters:', err);
  process.exit(1);
});
