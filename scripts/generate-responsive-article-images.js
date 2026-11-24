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

const IMAGES = [
  // 1. Academic Research Paper Guide
  {
    fileName: 'academic-research-paper-guide.jpg',
    category: 'ACADEMIC RESEARCH EXCELLENCE',
    categoryIcon: '🎓',
    accentColor: '#10B981',
    accentSecondary: '#F59E0B',
    bgStart: '#051329',
    bgMid: '#062B3B',
    bgEnd: '#041B26',
    title: 'Research Methodology & Thesis Writing',
    subtitle: "Master's & Doctoral Dissertation Guide • Scopus & UGC Standards",
    badge1: 'Peer-Reviewed Methods',
    badge2: 'Viva Defense Mastery',
    renderCenterVisual: `
      <!-- 3D Mortarboard Graduation Cap -->
      <g transform="translate(600, 240)">
        <!-- Cap Diamond Top -->
        <polygon points="0,-65 140,-20 0,25 -140,-20" fill="#0B2545" stroke="#10B981" stroke-width="3" filter="drop-shadow(0 10px 20px rgba(0,0,0,0.6))"/>
        <!-- Cap Underside Skullcap -->
        <path d="M-65, -5 Q0,45 65,-5 L50,30 Q0,65 -50,30 Z" fill="#081A32" stroke="#0D9488" stroke-width="2"/>
        <!-- Gold Button & Tassel -->
        <circle cx="0" cy="-20" r="7" fill="#F59E0B" stroke="#FDE68A" stroke-width="2"/>
        <path d="M0,-20 Q70,0 85,45 Q90,75 88,95" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Tassel Fringe -->
        <polygon points="83,95 93,95 91,120 85,120" fill="#F59E0B"/>
      </g>

      <!-- Glowing Thesis Book / Manuscript -->
      <g transform="translate(420, 290)">
        <!-- Book Shadow -->
        <ellipse cx="0" cy="50" rx="90" ry="18" fill="rgba(0,0,0,0.4)"/>
        <!-- Left Page -->
        <path d="M-85,25 Q-40,15 0,25 L0,-45 Q-40,-55 -85,-45 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
        <!-- Right Page -->
        <path d="M0,25 Q40,15 85,25 L85,-45 Q40,-55 0,-45 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <!-- Manuscript Text Lines -->
        <line x1="-70" y1="-30" x2="-15" y2="-30" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-70" y1="-18" x2="-20" y2="-18" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-70" y1="-6" x2="-30" y2="-6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="-70" y1="6" x2="-15" y2="6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>

        <line x1="15" y1="-30" x2="70" y2="-30" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="15" y1="-18" x2="65" y2="-18" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="15" y1="-6" x2="55" y2="-6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="15" y1="6" x2="70" y2="6" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Golden Ribbon Bookmark -->
        <path d="M0,-45 Q-10,0 -8,45 L0,38 L8,45 Q-2,0 0,-45" fill="#F59E0B"/>
      </g>

      <!-- Scientific Atom Orbitals / Research Helix -->
      <g transform="translate(780, 280)">
        <!-- Center Nucleus -->
        <circle cx="0" cy="0" r="16" fill="#10B981" filter="drop-shadow(0 0 14px #10B981)"/>
        <!-- Orbit 1 -->
        <ellipse cx="0" cy="0" rx="75" ry="26" fill="none" stroke="#34D399" stroke-width="2" stroke-dasharray="6 4" transform="rotate(30)"/>
        <circle cx="55" cy="20" r="6" fill="#F59E0B" filter="drop-shadow(0 0 8px #F59E0B)"/>
        <!-- Orbit 2 -->
        <ellipse cx="0" cy="0" rx="75" ry="26" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="6 4" transform="rotate(-30)"/>
        <circle cx="-50" cy="25" r="5" fill="#38BDF8" filter="drop-shadow(0 0 8px #38BDF8)"/>
        <!-- Orbit 3 -->
        <ellipse cx="0" cy="0" rx="75" ry="26" fill="none" stroke="#A78BFA" stroke-width="1.5" stroke-dasharray="6 4" transform="rotate(90)"/>
        <circle cx="0" cy="-60" r="5" fill="#A78BFA"/>
      </g>

      <!-- Floating Data Analytics Chart Bar -->
      <g transform="translate(600, 340)">
        <rect x="-80" y="0" width="160" height="42" rx="10" fill="#0B1C33" stroke="#10B981" stroke-width="1.5" filter="drop-shadow(0 6px 14px rgba(0,0,0,0.5))"/>
        <text x="-65" y="26" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#A7F3D0">📈 CITATION INDEX</text>
        <text x="35" y="26" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#F59E0B">99.4%</text>
      </g>
    `
  },

  // 2. Modern Full-Stack Architecture (Next.js 16 + Supabase)
  {
    fileName: 'modern-fullstack-architecture.jpg',
    category: 'SOFTWARE ENGINEERING & CLOUD',
    categoryIcon: '💻',
    accentColor: '#0EA5E9',
    accentSecondary: '#14B8A6',
    bgStart: '#040C1A',
    bgMid: '#071F38',
    bgEnd: '#031424',
    title: 'Modern Full-Stack Architecture',
    subtitle: 'Next.js 16 • Supabase PostgreSQL • Row-Level Security & Edge Scaling',
    badge1: 'Server Components',
    badge2: 'Enterprise Cloud Edge',
    renderCenterVisual: `
      <!-- Central Cloud Server Stack -->
      <g transform="translate(600, 240)">
        <!-- Cloud Backdrop Glow -->
        <path d="M-110,10 C-140,10 -150,-25 -125,-45 C-130,-75 -95,-95 -65,-80 C-45,-115 15,-120 45,-90 C75,-110 115,-85 110,-55 C140,-45 145,-5 120,10 Z" fill="#0E7490" fill-opacity="0.25" stroke="#06B6D4" stroke-width="2" stroke-dasharray="4 4" filter="drop-shadow(0 0 20px rgba(6,182,212,0.4))"/>

        <!-- Server Blade 1 (Top) -->
        <g transform="translate(-100, -50)">
          <rect width="200" height="34" rx="8" fill="#0B2545" stroke="#38BDF8" stroke-width="2" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
          <circle cx="20" cy="17" r="4.5" fill="#10B981" filter="drop-shadow(0 0 6px #10B981)"/>
          <circle cx="36" cy="17" r="4.5" fill="#38BDF8"/>
          <circle cx="52" cy="17" r="4.5" fill="#38BDF8"/>
          <line x1="75" y1="17" x2="160" y2="17" stroke="#1E3A5F" stroke-width="4" stroke-linecap="round"/>
          <rect x="170" y="10" width="16" height="14" rx="2" fill="#0284C7"/>
        </g>

        <!-- Server Blade 2 (Middle) -->
        <g transform="translate(-100, -8)">
          <rect width="200" height="34" rx="8" fill="#0B2545" stroke="#0284C7" stroke-width="1.8" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
          <circle cx="20" cy="17" r="4.5" fill="#10B981" filter="drop-shadow(0 0 6px #10B981)"/>
          <circle cx="36" cy="17" r="4.5" fill="#06B6D4"/>
          <circle cx="52" cy="17" r="4.5" fill="#1E3A5F"/>
          <line x1="75" y1="17" x2="140" y2="17" stroke="#1E3A5F" stroke-width="4" stroke-linecap="round"/>
          <rect x="170" y="10" width="16" height="14" rx="2" fill="#10B981"/>
        </g>

        <!-- Server Blade 3 (Bottom) -->
        <g transform="translate(-100, 34)">
          <rect width="200" height="34" rx="8" fill="#0B2545" stroke="#0369A1" stroke-width="1.8" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
          <circle cx="20" cy="17" r="4.5" fill="#10B981" filter="drop-shadow(0 0 6px #10B981)"/>
          <circle cx="36" cy="17" r="4.5" fill="#38BDF8"/>
          <circle cx="52" cy="17" r="4.5" fill="#38BDF8"/>
          <line x1="75" y1="17" x2="150" y2="17" stroke="#1E3A5F" stroke-width="4" stroke-linecap="round"/>
          <rect x="170" y="10" width="16" height="14" rx="2" fill="#38BDF8"/>
        </g>
      </g>

      <!-- Left Floating Code Terminal Window -->
      <g transform="translate(370, 260)">
        <rect x="-85" y="-55" width="170" height="110" rx="12" fill="#020617" stroke="#1E293B" stroke-width="1.8" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.7))"/>
        <!-- Window Dots -->
        <circle cx="-65" cy="-38" r="4" fill="#EF4444"/>
        <circle cx="-52" cy="-38" r="4" fill="#F59E0B"/>
        <circle cx="-39" cy="-38" r="4" fill="#10B981"/>
        <!-- Code snippet lines -->
        <text x="-65" y="-14" font-family="'JetBrains Mono', Consolas, monospace" font-size="10" font-weight="700" fill="#38BDF8">&lt;NextServer /&gt;</text>
        <text x="-65" y="2" font-family="'JetBrains Mono', Consolas, monospace" font-size="9" fill="#94A3B8">export async</text>
        <text x="-65" y="18" font-family="'JetBrains Mono', Consolas, monospace" font-size="9" fill="#34D399">const db = sql()</text>
        <text x="-65" y="34" font-family="'JetBrains Mono', Consolas, monospace" font-size="9" fill="#FDE047">return cached;</text>
      </g>

      <!-- Right Floating Supabase Database Cylinders -->
      <g transform="translate(830, 260)">
        <!-- Cylinder 3 (Bottom) -->
        <g transform="translate(0, 30)">
          <path d="M-60,0 L-60,25 Q0,42 60,25 L60,0 Q0,18 -60,0 Z" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
          <ellipse cx="0" cy="0" rx="60" ry="16" fill="#0369A1" stroke="#38BDF8" stroke-width="1.5"/>
        </g>
        <!-- Cylinder 2 (Middle) -->
        <g transform="translate(0, 5)">
          <path d="M-60,0 L-60,22 Q0,38 60,22 L60,0 Q0,16 -60,0 Z" fill="#0C4A6E" stroke="#38BDF8" stroke-width="1.5"/>
          <ellipse cx="0" cy="0" rx="60" ry="16" fill="#0284C7" stroke="#38BDF8" stroke-width="1.5"/>
        </g>
        <!-- Cylinder 1 (Top) -->
        <g transform="translate(0, -20)">
          <path d="M-60,0 L-60,22 Q0,38 60,22 L60,0 Q0,16 -60,0 Z" fill="#0284C7" stroke="#38BDF8" stroke-width="1.5"/>
          <ellipse cx="0" cy="0" rx="60" ry="16" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2"/>
          <text x="0" y="5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#0B2545">SUPABASE RLS</text>
        </g>
      </g>
    `
  },

  // 3. International Technical SEO & Global Growth
  {
    fileName: 'international-technical-seo.jpg',
    category: 'DIGITAL GROWTH & ARCHITECTURE',
    categoryIcon: '🌐',
    accentColor: '#8B5CF6',
    accentSecondary: '#06B6D4',
    bgStart: '#060B1E',
    bgMid: '#16123D',
    bgEnd: '#05091C',
    title: 'International Technical SEO Strategy',
    subtitle: 'Global Organic Visibility • Hreflang Canonical Architecture • Core Web Vitals',
    badge1: 'Schema.org JSON-LD',
    badge2: '195 Countries Optimized',
    renderCenterVisual: `
      <!-- Central 3D Digital Hologram Globe -->
      <g transform="translate(600, 240)">
        <!-- Outer Glowing Aura -->
        <circle cx="0" cy="0" r="115" fill="none" stroke="#8B5CF6" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.6"/>
        <circle cx="0" cy="0" r="95" fill="none" stroke="#06B6D4" stroke-width="2" opacity="0.8"/>
        <!-- Globe Body -->
        <circle cx="0" cy="0" r="85" fill="#0B1333" stroke="#A78BFA" stroke-width="2.5" filter="drop-shadow(0 0 25px rgba(139,92,246,0.5))"/>

        <!-- Latitude / Longitude Meridian Lines -->
        <ellipse cx="0" cy="0" rx="85" ry="35" fill="none" stroke="#8B5CF6" stroke-width="1.2" opacity="0.6"/>
        <ellipse cx="0" cy="0" rx="85" ry="60" fill="none" stroke="#8B5CF6" stroke-width="1.2" opacity="0.6"/>
        <ellipse cx="0" cy="0" rx="35" ry="85" fill="none" stroke="#06B6D4" stroke-width="1.2" opacity="0.6"/>
        <ellipse cx="0" cy="0" rx="60" ry="85" fill="none" stroke="#06B6D4" stroke-width="1.2" opacity="0.6"/>

        <!-- Global Nodes across continents -->
        <!-- North America -->
        <circle cx="-42" cy="-28" r="5" fill="#38BDF8" filter="drop-shadow(0 0 8px #38BDF8)"/>
        <!-- Europe / UK -->
        <circle cx="15" cy="-35" r="5" fill="#10B981" filter="drop-shadow(0 0 8px #10B981)"/>
        <!-- India Hub (Prominent Gold Node) -->
        <circle cx="38" cy="5" r="7" fill="#F59E0B" filter="drop-shadow(0 0 12px #F59E0B)"/>
        <circle cx="38" cy="5" r="12" fill="none" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="3 3"/>
        <!-- East Asia -->
        <circle cx="62" cy="-15" r="4.5" fill="#06B6D4"/>
        <!-- UAE / Middle East -->
        <circle cx="20" cy="-5" r="4.5" fill="#A78BFA"/>
      </g>

      <!-- Left: Google Search Bar Widget -->
      <g transform="translate(370, 260)">
        <rect x="-85" y="-30" width="170" height="60" rx="14" fill="#0B1633" stroke="#8B5CF6" stroke-width="1.8" filter="drop-shadow(0 8px 20px rgba(0,0,0,0.6))"/>
        <!-- Magnifying Glass -->
        <circle cx="-62" cy="0" r="8" fill="none" stroke="#38BDF8" stroke-width="2"/>
        <line x1="-56" y1="6" x2="-50" y2="12" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
        <text x="-40" y="-3" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#E2E8F0">karyasaarthi.com</text>
        <text x="-40" y="12" font-family="system-ui, sans-serif" font-size="9" font-weight="600" fill="#10B981">Rank #1 • 100/100 Core</text>
      </g>

      <!-- Right: Traffic Growth Analytics Chart -->
      <g transform="translate(830, 260)">
        <rect x="-85" y="-45" width="170" height="90" rx="14" fill="#0B1633" stroke="#06B6D4" stroke-width="1.8" filter="drop-shadow(0 8px 20px rgba(0,0,0,0.6))"/>
        <text x="-70" y="-22" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#06B6D4">ORGANIC TRAFFIC</text>
        <!-- Ascending Line Chart with Gradient Fill -->
        <path d="M-65,25 L-35,10 L-5,16 L25,-8 L55,-28 L55,25 Z" fill="#06B6D4" fill-opacity="0.2"/>
        <path d="M-65,25 L-35,10 L-5,16 L25,-8 L55,-28" fill="none" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
        <!-- Growth Badge -->
        <circle cx="55" cy="-28" r="5" fill="#10B981" filter="drop-shadow(0 0 6px #10B981)"/>
        <text x="35" y="22" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#10B981">+340%</text>
      </g>
    `
  },

  // 4. Agile Project Scoping & Milestone Delivery
  {
    fileName: 'agile-project-scoping-milestones.jpg',
    category: 'PROJECT MANAGEMENT & OPERATIONS',
    categoryIcon: '📋',
    accentColor: '#F59E0B',
    accentSecondary: '#10B981',
    bgStart: '#06101E',
    bgMid: '#241D09',
    bgEnd: '#05121A',
    title: 'Agile Project Scoping & Delivery',
    subtitle: 'Work Breakdown Structure • Milestone Escrow Protection • 0% Scope Creep',
    badge1: '100% Escrow Verified',
    badge2: 'Guaranteed 24h Response',
    renderCenterVisual: `
      <!-- Central 3D Kanban Sprint Board -->
      <g transform="translate(600, 240)">
        <!-- Kanban Background Board -->
        <rect x="-130" y="-70" width="260" height="140" rx="14" fill="#0A1E38" stroke="#F59E0B" stroke-width="2" filter="drop-shadow(0 10px 25px rgba(0,0,0,0.7))"/>

        <!-- Column 1: Scoping -->
        <g transform="translate(-115, -55)">
          <rect width="68" height="110" rx="8" fill="#061224" stroke="#1E3A5F" stroke-width="1.2"/>
          <text x="34" y="16" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" fill="#94A3B8">1. SCOPE</text>
          <!-- Card 1 -->
          <rect x="6" y="24" width="56" height="22" rx="4" fill="#0F2848" stroke="#38BDF8" stroke-width="1"/>
          <line x1="12" y1="35" x2="48" y2="35" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
          <!-- Card 2 -->
          <rect x="6" y="52" width="56" height="22" rx="4" fill="#0F2848"/>
          <line x1="12" y1="63" x2="40" y2="63" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
        </g>

        <!-- Column 2: In Progress -->
        <g transform="translate(-34, -55)">
          <rect width="68" height="110" rx="8" fill="#061224" stroke="#F59E0B" stroke-width="1.5"/>
          <text x="34" y="16" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" fill="#FBBF24">2. SPRINT</text>
          <!-- Card Active -->
          <rect x="6" y="24" width="56" height="28" rx="4" fill="#2E2006" stroke="#F59E0B" stroke-width="1.5"/>
          <line x1="12" y1="35" x2="48" y2="35" stroke="#FDE68A" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="16" cy="44" r="3" fill="#10B981"/>
          <text x="24" y="46" font-family="system-ui, sans-serif" font-size="7" font-weight="700" fill="#10B981">85% DONE</text>
        </g>

        <!-- Column 3: Deployed -->
        <g transform="translate(47, -55)">
          <rect width="68" height="110" rx="8" fill="#061224" stroke="#10B981" stroke-width="1.2"/>
          <text x="34" y="16" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" fill="#34D399">3. VERIFIED</text>
          <rect x="6" y="24" width="56" height="24" rx="4" fill="#052E16" stroke="#10B981" stroke-width="1"/>
          <text x="34" y="38" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="800" fill="#A7F3D0">✓ DELIVERED</text>
        </g>
      </g>

      <!-- Left Escrow Shield Badge -->
      <g transform="translate(370, 260)">
        <polygon points="0,-45 42,-25 42,20 0,50 -42,20 -42,-25" fill="#0A223E" stroke="#10B981" stroke-width="2.5" filter="drop-shadow(0 6px 18px rgba(16,185,129,0.35))"/>
        <text x="0" y="5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22">🛡️</text>
        <text x="0" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="7.5" font-weight="800" fill="#A7F3D0">ESCROW</text>
      </g>

      <!-- Right Sprint Speedometer / Clock -->
      <g transform="translate(830, 260)">
        <circle cx="0" cy="0" r="42" fill="#0A1E38" stroke="#F59E0B" stroke-width="2.5" filter="drop-shadow(0 6px 18px rgba(245,158,11,0.35))"/>
        <circle cx="0" cy="0" r="3" fill="#FFFFFF"/>
        <!-- Clock hands showing speed -->
        <line x1="0" y1="0" x2="0" y2="-25" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="20" y2="5" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Speed label -->
        <text x="0" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="800" fill="#FDE68A">1-24h SPEED</text>
      </g>
    `
  },

  // 5. Sprint Engineering & Saarthi Xpress Audio Podcast
  {
    fileName: 'saarthi-xpress-podcast-banner.jpg',
    category: 'AUDIO PODCAST • SAARTHI XPRESS',
    categoryIcon: '🎙️',
    accentColor: '#F97316',
    accentSecondary: '#EAB308',
    bgStart: '#080816',
    bgMid: '#24101E',
    bgEnd: '#060614',
    title: 'Sprint Engineering & Rapid Delivery',
    subtitle: 'Inside the 24-Hour Execution Engine • Specialist Walkthroughs • Master Quality',
    badge1: '18 Min Listen • Episode 04',
    badge2: 'Audio Master Series',
    renderCenterVisual: `
      <!-- Studio Broadcast Condenser Microphone -->
      <g transform="translate(600, 235)">
        <!-- Microphone Stand & Ring -->
        <circle cx="0" cy="-20" r="52" fill="none" stroke="#F97316" stroke-width="3" stroke-dasharray="8 6" opacity="0.8"/>
        <!-- Pop Filter Shield Mesh -->
        <ellipse cx="0" cy="-20" rx="35" ry="50" fill="#0B132B" stroke="#FB923C" stroke-width="2.5" filter="drop-shadow(0 0 16px rgba(249,115,22,0.4))"/>

        <!-- Mic Grille Top Half -->
        <rect x="-24" y="-55" width="48" height="40" rx="16" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
        <line x1="-20" y1="-42" x2="20" y2="-42" stroke="#64748B" stroke-width="1.5"/>
        <line x1="-20" y1="-30" x2="20" y2="-30" stroke="#64748B" stroke-width="1.5"/>

        <!-- Mic Body Lower Half -->
        <rect x="-22" y="-15" width="44" height="42" rx="4" fill="#0F172A" stroke="#CBD5E1" stroke-width="2"/>
        <!-- Golden Audio Indicator -->
        <circle cx="0" cy="5" r="4" fill="#F59E0B" filter="drop-shadow(0 0 6px #F59E0B)"/>
        <!-- Mic Stem & Base -->
        <rect x="-6" y="28" width="12" height="35" fill="#334155"/>
        <ellipse cx="0" cy="63" rx="40" ry="10" fill="#0B132B" stroke="#475569" stroke-width="2"/>
      </g>

      <!-- Left Stereo Equalizer Soundwaves -->
      <g transform="translate(400, 235)">
        <rect x="-65" y="-35" width="130" height="70" rx="12" fill="#0B132B" stroke="#F97316" stroke-width="1.5" filter="drop-shadow(0 6px 16px rgba(0,0,0,0.6))"/>
        <!-- Equalizer Bars -->
        <g transform="translate(-45, 15)">
          <rect x="0" y="-12" width="6" height="12" rx="3" fill="#EAB308"/>
          <rect x="12" y="-28" width="6" height="28" rx="3" fill="#F97316"/>
          <rect x="24" y="-40" width="6" height="40" rx="3" fill="#FB923C"/>
          <rect x="36" y="-22" width="6" height="22" rx="3" fill="#F97316"/>
          <rect x="48" y="-34" width="6" height="34" rx="3" fill="#EAB308"/>
          <rect x="60" y="-46" width="6" height="46" rx="3" fill="#FB923C"/>
          <rect x="72" y="-18" width="6" height="18" rx="3" fill="#F97316"/>
        </g>
      </g>

      <!-- Right Studio Headphones & ON AIR Indicator -->
      <g transform="translate(800, 235)">
        <!-- ON AIR Box -->
        <rect x="-55" y="-45" width="110" height="32" rx="8" fill="#7F1D1D" stroke="#EF4444" stroke-width="2" filter="drop-shadow(0 0 12px rgba(239,68,68,0.5))"/>
        <circle cx="-35" cy="-29" r="4.5" fill="#EF4444" filter="drop-shadow(0 0 6px #EF4444)"/>
        <text x="-22" y="-25" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#FEE2E2" letter-spacing="0.1em">ON AIR</text>

        <!-- Audio Spec Pill -->
        <rect x="-65" y="5" width="130" height="34" rx="8" fill="#0B132B" stroke="#EAB308" stroke-width="1.5"/>
        <text x="0" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#FDE047">🎧 320 KBPS STEREO</text>
      </g>
    `
  }
];

async function generateResponsiveImage(art) {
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

    <!-- Ambient Center Light Aura -->
    <radialGradient id="centerGlow" cx="50%" cy="40%" r="55%">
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

  <!-- 2. Tech Dot Matrix Grid (Restricted inside, elegant opacity) -->
  <g opacity="0.10">
    ${Array.from({ length: 14 }).map((_, r) =>
      Array.from({ length: 24 }).map((_, c) =>
        `<circle cx="${65 + c * 46}" cy="${55 + r * 42}" r="1.5" fill="#FFFFFF"/>`
      ).join('')
    ).join('')}
  </g>

  <!-- Top Accent Color Bar -->
  <rect x="0" y="0" width="${width}" height="6" fill="url(#topRibbon)"/>

  <!-- 3. TOP-LEFT: Category Pill + Meta Badges (Inside safe margin) -->
  <g transform="translate(65, 55)">
    <rect width="280" height="38" rx="19" fill="#0B1E38" stroke="${art.accentColor}" stroke-width="1.8" filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"/>
    <text x="22" y="24" font-family="system-ui, sans-serif" font-size="14">${art.categoryIcon}</text>
    <text x="45" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#E2E8F0" letter-spacing="0.06em">${escapeXml(art.category)}</text>
  </g>

  <!-- Meta Badge Pill 1 -->
  <g transform="translate(360, 55)">
    <rect width="180" height="38" rx="19" fill="#07192F" stroke="#334155" stroke-width="1.2"/>
    <circle cx="20" cy="19" r="4" fill="${art.accentSecondary}"/>
    <text x="32" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">${escapeXml(art.badge1)}</text>
  </g>

  <!-- 4. TOP-RIGHT: Official Karya Saarthi Seal Container (Inside safe margin) -->
  <g>
    <!-- Outer Brand Aura Ring -->
    <circle cx="1065" cy="115" r="66" fill="none" stroke="${art.accentColor}" stroke-width="2" opacity="0.8"/>
    <!-- Clean Solid White Backdrop Disc so logo is 100% crisp & vivid -->
    <circle cx="1065" cy="115" r="61" fill="#FFFFFF" filter="drop-shadow(0 8px 20px rgba(0,0,0,0.7))"/>
    <!-- Official Logo Image clipped in circle -->
    <image href="${logoBase64}" x="1007" y="57" width="116" height="116" clip-path="url(#logoClip)" preserveAspectRatio="xMidYMid slice"/>
  </g>

  <!-- Brand watermark badge below logo -->
  <g transform="translate(1065, 192)">
    <text x="0" y="0" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#E2E8F0" letter-spacing="0.08em">KARYA SAARTHI</text>
    <text x="0" y="14" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="600" fill="#94A3B8" letter-spacing="0.04em">YOUR TRUSTED WORK COMPANION</text>
  </g>

  <!-- 5. CENTER THEMATIC ARTWORK (The Content itself!) -->
  ${art.renderCenterVisual}

  <!-- 6. BOTTOM SAFE TITLE PLATE (Centered, never cut off on any screen) -->
  <g transform="translate(600, 520)">
    <!-- Glassmorphism Card Frame -->
    <rect x="-480" y="-45" width="960" height="120" rx="20" fill="#07192F" fill-opacity="0.92" stroke="#1E3A5F" stroke-width="2" filter="drop-shadow(0 15px 35px rgba(0,0,0,0.7))"/>

    <!-- Left Accent Vertical Glow Bar -->
    <rect x="-480" y="-45" width="8" height="120" rx="4" fill="${art.accentColor}"/>

    <!-- Clean, High-Contrast Title (Comfortable Off-White, Never touching edges) -->
    <text x="-450" y="2" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#FFFFFF" letter-spacing="-0.02em">
      ${escapeXml(art.title)}
    </text>

    <!-- Subtitle / Methodology Description -->
    <text x="-450" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
      ${escapeXml(art.subtitle)}
    </text>

    <!-- Quality Guarantee Badge (Right edge inside plate) -->
    <g transform="translate(380, 5)">
      <rect x="-55" y="-20" width="110" height="34" rx="10" fill="#0B2545" stroke="${art.accentColor}" stroke-width="1.2"/>
      <text x="0" y="2" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="${art.accentColor}">✓ VERIFIED</text>
    </g>
  </g>
</svg>
`;

  const targetPath = path.join(outDir, art.fileName);
  await sharp(Buffer.from(svg))
    .jpeg({ quality: 95, progressive: true })
    .toFile(targetPath);

  console.log(`Generated: ${art.fileName}`);
}

async function run() {
  console.log('Generating 5 responsive, content-rich article images with Karya Saarthi logo...');
  for (const art of IMAGES) {
    await generateResponsiveImage(art);
  }
  console.log('Done! All 5 images created in /public/images/articles/');
}

run().catch(err => {
  console.error('Error generating images:', err);
  process.exit(1);
});
