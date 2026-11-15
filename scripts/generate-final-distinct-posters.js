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

function getServiceMetadata(svc) {
  const t = (svc.title || '').toLowerCase();
  const c = (svc.category || '').toLowerCase();

  let heroIcon = '📄';
  let categoryTag = (svc.category || 'EXPRESS SERVICE').toUpperCase();
  let tagPill = svc.title;
  let variant = 'synopsis_research';

  if (t.includes('plagiarism') || t.includes('turnitin') || t.includes('originality') || t.includes('detector') || t.includes('humanis') || t.includes('proofread') || t.includes('check')) {
    variant = 'plagiarism_audit';
    heroIcon = '🛡️';
    categoryTag = 'ORIGINALITY & AUDIT';
    tagPill = t.includes('turnitin') ? 'Turnitin Plagiarism Report' : (t.includes('humanis') ? 'Bypass AI Detectors' : '100% Originality & Clean Report');
  } else if (t.includes('presentation') || t.includes('ppt') || t.includes('slide') || t.includes('pitch') || t.includes('viva') || t.includes('handout') || t.includes('logo') || t.includes('flyer') || t.includes('poster') || t.includes('infographic') || t.includes('vector') || t.includes('retouch') || t.includes('card') || t.includes('banner')) {
    variant = 'presentation_ppt';
    heroIcon = '📊';
    categoryTag = 'DESIGN & PRESENTATION';
    tagPill = t.includes('viva') ? 'Viva Presentation (PPT)' : (t.includes('pitch') ? 'Investor Pitch Deck' : 'Corporate Presentation Deck');
  } else if (t.includes('resume') || t.includes('cv') || t.includes('ats') || t.includes('cover letter') || t.includes('interview') || t.includes('bio') || t.includes('lor') || t.includes('sop') || t.includes('job') || t.includes('salary') || t.includes('elevator')) {
    variant = 'career_resume';
    heroIcon = '💼';
    categoryTag = 'CAREER & PROFESSIONAL';
    tagPill = t.includes('ats') ? 'ATS-Optimized Resume' : (t.includes('linkedin') ? 'LinkedIn Makeover' : 'Executive Career Profile');
  } else if (t.includes('video') || t.includes('reel') || t.includes('short') || t.includes('motion') || t.includes('animation') || t.includes('audio') || t.includes('podcast') || t.includes('subtitl') || t.includes('caption')) {
    variant = 'video_creative';
    heroIcon = '🎬';
    categoryTag = 'VIDEO & MULTIMEDIA';
    tagPill = t.includes('motion') ? 'Motion Graphics 15s' : (t.includes('reel') ? 'Viral Reels & Shorts' : '4K Video & Subtitles');
  } else if (t.includes('wordpress') || t.includes('shopify') || t.includes('speed') || t.includes('domain') || t.includes('hosting') || t.includes('email setup') || t.includes('analytics') || t.includes('pixel') || t.includes('ssl') || t.includes('seo') || t.includes('malware') || t.includes('api') || t.includes('python') || t.includes('html') || t.includes('extension') || t.includes('figma') || t.includes('technical')) {
    variant = 'tech_code';
    heroIcon = '💻';
    categoryTag = 'TECH & WEB FIXES';
    tagPill = t.includes('python') ? 'Python Script Debugging' : (t.includes('api') ? 'Rapid API Integration' : 'Website Speed & Bug Fix');
  } else if (t.includes('business plan') || t.includes('swot') || t.includes('competitor') || t.includes('company profile') || t.includes('canvas') || t.includes('nda') || t.includes('policy') || t.includes('press release') || t.includes('launch') || t.includes('persona') || t.includes('sales script') || t.includes('sop') || t.includes('assistant')) {
    variant = 'business_growth';
    heroIcon = '📈';
    categoryTag = 'BUSINESS & STRATEGY';
    tagPill = t.includes('business plan') ? 'Executive Business Plan' : (t.includes('swot') ? 'SWOT & PESTLE Analysis' : 'Strategic Business Suite');
  } else if (t.includes('data') || t.includes('excel') || t.includes('transcription') || t.includes('pdf') || t.includes('ocr') || t.includes('blog') || t.includes('article') || t.includes('document')) {
    variant = 'data_excel';
    heroIcon = '📑';
    categoryTag = 'DATA & CONVERSION';
    tagPill = t.includes('excel') ? 'Excel Data & Formatting' : (t.includes('pdf') ? 'PDF to Word / Excel' : 'Accurate Document Setup');
  } else {
    variant = 'synopsis_research';
    heroIcon = '🎓';
    categoryTag = 'ACADEMIC & RESEARCH';
    tagPill = t.includes('thesis') ? 'Thesis & Academic Standard' : (t.includes('synopsis') ? 'Synopsis & Structure' : 'Academic Research Report');
  }

  if (tagPill.length > 32) tagPill = tagPill.slice(0, 30) + '...';

  return { heroIcon, categoryTag, tagPill, variant };
}

function render3dGraphic(variant) {
  switch (variant) {
    case 'plagiarism_audit':
      return `
      <!-- 1. PLAGIARISM & AUDIT 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />
        
        <!-- 3D Document Sheet -->
        <g transform="translate(30, 80) rotate(-6)" filter="url(#heroShadow)">
          <rect width="185" height="240" rx="16" fill="#FFFFFF" stroke="#00F0FF" stroke-width="3" />
          <rect x="22" y="28" width="95" height="14" rx="7" fill="#0B192C" />
          <rect x="22" y="58" width="140" height="8" rx="4" fill="#94A3B8" />
          <rect x="22" y="78" width="125" height="8" rx="4" fill="#94A3B8" />
          <rect x="22" y="98" width="140" height="8" rx="4" fill="#94A3B8" />
          <rect x="22" y="118" width="110" height="8" rx="4" fill="#94A3B8" />
          <rect x="22" y="138" width="130" height="8" rx="4" fill="#94A3B8" />
          
          <!-- Scan Laser Line -->
          <line x1="10" y1="105" x2="175" y2="105" stroke="#00F0FF" stroke-width="4" filter="url(#neonTeal)" />

          <!-- 0% Plagiarism Stamp -->
          <g transform="translate(30, 175)">
            <rect width="125" height="38" rx="19" fill="rgba(16, 185, 129, 0.15)" stroke="#10B981" stroke-width="2.5" />
            <text x="62" y="25" text-anchor="middle" fill="#059669" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">0% PLAGIARISM</text>
          </g>
        </g>

        <!-- 3D Verified Shield with Glowing Checkmark -->
        <g transform="translate(160, 170)" filter="url(#badgePopGlow)">
          <path d="M 50,0 C 88,15 104,36 104,78 C 104,130 50,170 50,170 C 50,170 0,130 0,78 C 0,36 16,15 50,0 Z" fill="url(#greenGrad)" stroke="#FFFFFF" stroke-width="4" />
          <circle cx="50" cy="76" r="32" fill="rgba(255,255,255,0.2)" />
          <text x="50" y="90" text-anchor="middle" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="900">✓</text>
        </g>

        <!-- Pass Badge -->
        <g transform="translate(10, 310)" filter="url(#heroShadow)">
          <rect width="140" height="46" rx="23" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="70" y="29" text-anchor="middle" fill="#0B192C" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">VERIFIED PASS</text>
        </g>
      </g>`;

    case 'presentation_ppt':
      return `
      <!-- 2. PRESENTATION & PPT 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

        <!-- Background Slide -->
        <g transform="translate(65, 45) rotate(10)" opacity="0.65">
          <rect width="215" height="150" rx="14" fill="#0B192C" stroke="#00F0FF" stroke-width="2.5" />
        </g>

        <!-- Main 3D Presentation Slide -->
        <g transform="translate(20, 75) rotate(-6)" filter="url(#heroShadow)">
          <rect width="245" height="170" rx="16" fill="#071220" stroke="#00F0FF" stroke-width="3" />
          <rect width="245" height="28" rx="16" fill="#0E223D" />
          <circle cx="18" cy="14" r="4.5" fill="#EF4444" />
          <circle cx="32" cy="14" r="4.5" fill="#F59E0B" />
          <circle cx="46" cy="14" r="4.5" fill="#10B981" />
          <text x="140" y="19" text-anchor="middle" fill="#00F0FF" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="800">PRESENTATION SLIDE</text>

          <!-- 3D Bar Chart -->
          <g transform="translate(30, 50)">
            <rect x="0" y="45" width="28" height="55" rx="6" fill="#00F0FF" />
            <rect x="40" y="25" width="28" height="75" rx="6" fill="#FFB800" />
            <rect x="80" y="5" width="28" height="95" rx="6" fill="#10B981" />
            <rect x="120" y="35" width="28" height="65" rx="6" fill="#FF3D00" />
            <line x1="-10" y1="102" x2="165" y2="102" stroke="#64748B" stroke-width="2" />
            <path d="M 10,40 Q 65,15 130,5" fill="none" stroke="#FFB800" stroke-width="3.5" stroke-linecap="round" />
            <polygon points="130,5 118,0 124,12" fill="#FFB800" />
          </g>
        </g>

        <!-- 3D Play Presentation Button -->
        <g transform="translate(195, 205)" filter="url(#badgePopGlow)">
          <circle cx="45" cy="45" r="42" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="3.5" />
          <polygon points="38,28 64,45 38,62" fill="#0B192C" />
        </g>

        <!-- High CTR Tag -->
        <g transform="translate(45, 275)" filter="url(#heroShadow)">
          <rect width="135" height="44" rx="22" fill="url(#expressGrad)" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="67" y="27" text-anchor="middle" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">HIGH CTR PPT</text>
        </g>
      </g>`;

    case 'career_resume':
      return `
      <!-- 3. CAREER & RESUME 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

        <!-- 3D Resume Sheet -->
        <g transform="translate(25, 65) rotate(-6)" filter="url(#heroShadow)">
          <rect width="185" height="240" rx="16" fill="#FFFFFF" stroke="#10B981" stroke-width="3" />
          <!-- Candidate Avatar -->
          <circle cx="48" cy="46" r="23" fill="#0B192C" />
          <text x="48" y="54" text-anchor="middle" fill="#FFFFFF" font-size="22">👤</text>
          <rect x="80" y="34" width="75" height="12" rx="6" fill="#0B192C" />
          <rect x="80" y="52" width="55" height="8" rx="4" fill="#10B981" />
          <!-- Resume Lines -->
          <rect x="25" y="88" width="135" height="6" rx="3" fill="#94A3B8" />
          <rect x="25" y="106" width="125" height="6" rx="3" fill="#94A3B8" />
          <rect x="25" y="124" width="135" height="6" rx="3" fill="#94A3B8" />
          <rect x="25" y="142" width="95" height="6" rx="3" fill="#94A3B8" />
          <rect x="25" y="160" width="130" height="6" rx="3" fill="#94A3B8" />
        </g>

        <!-- 3D ATS Score Meter Gauge -->
        <g transform="translate(155, 140)" filter="url(#badgePopGlow)">
          <circle cx="56" cy="56" r="54" fill="#071220" stroke="#10B981" stroke-width="4.5" />
          <circle cx="56" cy="56" r="42" fill="none" stroke="#10B981" stroke-width="8" stroke-dasharray="200 280" stroke-linecap="round" />
          <text x="56" y="48" text-anchor="middle" fill="#94A3B8" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="800">ATS SCORE</text>
          <text x="56" y="73" text-anchor="middle" fill="#34D399" font-family="'Segoe UI', Roboto, sans-serif" font-size="24" font-weight="900">98%</text>
        </g>

        <!-- Interview Ready Tag -->
        <g transform="translate(140, 275)" filter="url(#heroShadow)">
          <rect width="145" height="46" rx="23" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="72" y="28" text-anchor="middle" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">INTERVIEW READY</text>
        </g>
      </g>`;

    case 'tech_code':
      return `
      <!-- 4. TECH & CODE 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

        <!-- 3D Terminal Window -->
        <g transform="translate(20, 65) rotate(-4)" filter="url(#heroShadow)">
          <rect width="250" height="180" rx="16" fill="#071220" stroke="#00F0FF" stroke-width="3" />
          <rect width="250" height="28" rx="16" fill="#0E223D" />
          <circle cx="18" cy="14" r="4.5" fill="#EF4444" />
          <circle cx="32" cy="14" r="4.5" fill="#F59E0B" />
          <circle cx="46" cy="14" r="4.5" fill="#10B981" />
          <text x="145" y="19" text-anchor="middle" fill="#00F0FF" font-family="'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="800">TERMINAL DEBUG</text>

          <g transform="translate(20, 50)">
            <text x="0" y="18" fill="#F43F5E" font-family="monospace" font-size="13.5" font-weight="700">const</text>
            <text x="48" y="18" fill="#38BDF8" font-family="monospace" font-size="13.5">express =</text>
            <text x="120" y="18" fill="#FBBF24" font-family="monospace" font-size="13.5">fast();</text>
            <text x="0" y="44" fill="#10B981" font-family="monospace" font-size="13.5" font-weight="700">// 0 bugs detected</text>
            <text x="0" y="70" fill="#C084FC" font-family="monospace" font-size="13.5">status:</text>
            <text x="58" y="70" fill="#34D399" font-family="monospace" font-size="13.5" font-weight="700">200_OK_DEPLOYED</text>
            <line x1="0" y1="92" x2="205" y2="92" stroke="#1E293B" stroke-width="1.5" />
          </g>
        </g>

        <!-- 3D Bugfix Shield with Lightning -->
        <g transform="translate(190, 185)" filter="url(#badgePopGlow)">
          <circle cx="45" cy="45" r="44" fill="url(#expressGrad)" stroke="#FFFFFF" stroke-width="3.5" />
          <polygon points="45,18 32,45 42,45 36,68 58,40 46,40" fill="#FFFFFF" />
        </g>

        <!-- Rapid Bugfix Badge -->
        <g transform="translate(30, 275)" filter="url(#heroShadow)">
          <rect width="145" height="46" rx="23" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="72" y="28" text-anchor="middle" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">RAPID BUGFIX</text>
        </g>
      </g>`;

    case 'business_growth':
      return `
      <!-- 5. BUSINESS & STRATEGY 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

        <!-- 3D Board -->
        <g transform="translate(25, 75) rotate(-6)" filter="url(#heroShadow)">
          <rect width="235" height="170" rx="16" fill="#071220" stroke="#FFB800" stroke-width="3" />
          <rect width="235" height="28" rx="16" fill="#1C1917" />
          <text x="117" y="19" text-anchor="middle" fill="#FFB800" font-family="'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="900">GROWTH BLUEPRINT</text>

          <g transform="translate(35, 52)">
            <rect x="0" y="50" width="28" height="50" rx="6" fill="#0284C7" />
            <rect x="42" y="30" width="28" height="70" rx="6" fill="#0EA5E9" />
            <rect x="84" y="10" width="28" height="90" rx="6" fill="#FFB800" />
            <rect x="126" y="-10" width="28" height="110" rx="6" fill="#10B981" />
            <path d="M 12,45 Q 65,15 140,-15" fill="none" stroke="#FF4500" stroke-width="4" stroke-linecap="round" />
            <polygon points="140,-15 128,-18 135,-5" fill="#FF4500" />
          </g>
        </g>

        <!-- 3D Target Bullseye -->
        <g transform="translate(180, 180)" filter="url(#badgePopGlow)">
          <circle cx="45" cy="45" r="44" fill="#FF3D00" stroke="#FFFFFF" stroke-width="3.5" />
          <circle cx="45" cy="45" r="32" fill="#FFFFFF" />
          <circle cx="45" cy="45" r="19" fill="#FF3D00" />
          <circle cx="45" cy="45" r="9" fill="#FFB800" />
        </g>

        <g transform="translate(35, 275)" filter="url(#heroShadow)">
          <rect width="145" height="46" rx="23" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="72" y="28" text-anchor="middle" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">INVESTOR READY</text>
        </g>
      </g>`;

    case 'video_creative':
      return `
      <!-- 6. VIDEO & MULTIMEDIA 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

        <g transform="translate(25, 75) rotate(-6)" filter="url(#heroShadow)">
          <rect width="235" height="170" rx="16" fill="#071220" stroke="#EC4899" stroke-width="3" />
          <rect width="235" height="34" rx="16" fill="#1E1B4B" />
          <polygon points="20,0 45,0 35,34 10,34" fill="#FFFFFF" />
          <polygon points="70,0 95,0 85,34 60,34" fill="#FFFFFF" />
          <polygon points="120,0 145,0 135,34 110,34" fill="#FFFFFF" />
          <polygon points="170,0 195,0 185,34 160,34" fill="#FFFFFF" />

          <g transform="translate(25, 68)">
            <rect width="185" height="38" rx="8" fill="#1E293B" />
            <rect x="0" y="0" width="88" height="38" rx="8" fill="rgba(236, 72, 153, 0.3)" stroke="#EC4899" stroke-width="1.5" />
            <line x1="20" y1="28" x2="20" y2="10" stroke="#00F0FF" stroke-width="3" stroke-linecap="round" />
            <line x1="32" y1="32" x2="32" y2="6" stroke="#00F0FF" stroke-width="3" stroke-linecap="round" />
            <line x1="44" y1="29" x2="44" y2="9" stroke="#00F0FF" stroke-width="3" stroke-linecap="round" />
            <line x1="56" y1="33" x2="56" y2="5" stroke="#FFB800" stroke-width="3" stroke-linecap="round" />
            <line x1="68" y1="26" x2="68" y2="12" stroke="#FFB800" stroke-width="3" stroke-linecap="round" />
          </g>
        </g>

        <!-- 3D Play Button -->
        <g transform="translate(185, 175)" filter="url(#badgePopGlow)">
          <circle cx="45" cy="45" r="44" fill="url(#expressGrad)" stroke="#FFFFFF" stroke-width="3.5" />
          <polygon points="38,28 64,45 38,62" fill="#FFFFFF" />
        </g>

        <g transform="translate(35, 275)" filter="url(#heroShadow)">
          <rect width="145" height="46" rx="23" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="72" y="28" text-anchor="middle" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">4K HD EXPORT</text>
        </g>
      </g>`;

    case 'data_excel':
      return `
      <!-- 7. DATA & EXCEL 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

        <g transform="translate(25, 65) rotate(-6)" filter="url(#heroShadow)">
          <rect width="235" height="180" rx="16" fill="#FFFFFF" stroke="#0284C7" stroke-width="3" />
          <rect width="235" height="34" rx="16" fill="#0F766E" />
          <text x="22" y="22" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="12.5" font-weight="800">EXCEL DATA SHEET</text>

          <g transform="translate(16, 48)">
            <rect x="0" y="0" width="202" height="23" rx="4" fill="#F1F5F9" />
            <rect x="0" y="27" width="202" height="23" rx="4" fill="#FFFFFF" />
            <rect x="0" y="54" width="202" height="23" rx="4" fill="#F1F5F9" />
            <rect x="0" y="81" width="202" height="23" rx="4" fill="#FFFFFF" />
            <line x1="62" y1="0" x2="62" y2="105" stroke="#CBD5E1" stroke-width="1.5" />
            <line x1="135" y1="0" x2="135" y2="105" stroke="#CBD5E1" stroke-width="1.5" />
            <circle cx="170" cy="11" r="7.5" fill="#10B981" />
            <circle cx="170" cy="38" r="7.5" fill="#10B981" />
            <circle cx="170" cy="65" r="7.5" fill="#10B981" />
          </g>
        </g>

        <!-- 3D Bar Chart Badge -->
        <g transform="translate(180, 175)" filter="url(#badgePopGlow)">
          <circle cx="45" cy="45" r="44" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="3.5" />
          <text x="45" y="55" text-anchor="middle" font-size="34">📊</text>
        </g>

        <g transform="translate(30, 275)" filter="url(#heroShadow)">
          <rect width="150" height="46" rx="23" fill="url(#greenGrad)" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="75" y="28" text-anchor="middle" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="900">100% ACCURATE</text>
        </g>
      </g>`;

    case 'synopsis_research':
    default:
      return `
      <!-- 8. ACADEMIC SYNOPSIS & RESEARCH 3D GRAPHIC -->
      <g transform="translate(640, 230)" filter="url(#heroShadow)">
        <circle cx="170" cy="220" r="170" fill="url(#tealGlow)" opacity="0.65" />

        <!-- 3D Speed Rocket -->
        <g transform="translate(195, 30) rotate(-22)">
          <path d="M 0,-40 C 25,-10 25,30 0,60 C -25,30 -25,-10 0,-40 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2" />
          <polygon points="-8,-40 8,-40 0,-60" fill="#FF4500" />
          <circle cx="0" cy="5" r="12" fill="#00F0FF" stroke="#0E4D64" stroke-width="3" />
          <polygon points="-18,20 -38,50 -18,45" fill="#FFB800" />
          <polygon points="18,20 38,50 18,45" fill="#FFB800" />
          <path d="M -10,60 Q 0,110 10,60 Q 0,85 -10,60 Z" fill="url(#expressGrad)" filter="url(#badgePopGlow)" />
        </g>

        <!-- 3D Academic Report Book -->
        <g transform="translate(25, 90) rotate(-8)" filter="url(#heroShadow)">
          <rect width="185" height="220" rx="14" fill="#0A1D37" stroke="#00F0FF" stroke-width="3" />
          <rect x="0" y="0" width="22" height="220" rx="4" fill="#FFB800" />
          <rect x="42" y="35" width="105" height="12" rx="6" fill="#FFFFFF" />
          <rect x="42" y="58" width="75" height="8" rx="4" fill="#94A3B8" />
          <circle cx="100" cy="125" r="34" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2" />
          <text x="100" y="134" text-anchor="middle" font-size="30">🎓</text>
          <polygon points="140,0 152,0 152,85 146,74 140,85" fill="#FF3D00" />
        </g>

        <!-- 3D Diploma Scroll -->
        <g transform="translate(135, 250) rotate(12)" filter="url(#heroShadow)">
          <rect width="145" height="46" rx="23" fill="#FFFFFF" stroke="#FFB800" stroke-width="2.5" />
          <rect x="62" y="0" width="18" height="46" fill="#FF3D00" />
          <text x="40" y="30" font-size="20">📜</text>
          <text x="96" y="29" fill="#0B192C" font-family="'Segoe UI', Roboto, sans-serif" font-size="12.5" font-weight="900">VERIFIED</text>
        </g>
      </g>`;
  }
}

function generateDistinctPosterSvg(svc) {
  const meta = getServiceMetadata(svc);
  const [line1, line2] = formatTitleLines(svc.title);
  const deliveryHours = svc.delivery_hours || 4;
  const deliveryBadge = `⚡ ${deliveryHours}-HOUR EXPRESS DELIVERY`;
  
  const priceRange = svc.price_min && svc.price_max
    ? `₹${svc.price_min.toLocaleString('en-IN')} - ₹${svc.price_max.toLocaleString('en-IN')}`
    : (svc.price_min ? `Starts ₹${svc.price_min.toLocaleString('en-IN')}` : 'Best Price Guaranteed');

  let titleSize = line2 ? 46 : 50;
  const maxLen = Math.max(line1.length, line2 ? line2.length : 0);
  if (maxLen > 24) {
    titleSize = 36;
  } else if (maxLen > 20) {
    titleSize = 40;
  } else if (maxLen > 16) {
    titleSize = 44;
  }
  const right3dGraphic = render3dGraphic(meta.variant);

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
      <stop offset="0%" stop-color="#00F0FF" stop-opacity="0.38" />
      <stop offset="50%" stop-color="#0E4D64" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="orangeGlow" cx="25%" cy="85%" r="55%">
      <stop offset="0%" stop-color="#FF6B00" stop-opacity="0.3" />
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
    <line x1="300" y1="890" x2="980" y2="760" stroke-dasharray="25 35" stroke-width="2" />
  </g>

  <!-- 2. TOP-LEFT LOGO: Clean, Extra-Large & Prominent White Pill Badge -->
  <g transform="translate(48, 38)" filter="url(#heroShadow)">
    <rect width="510" height="126" rx="63" fill="#FFFFFF" stroke="#FFB800" stroke-width="3" />
    <circle cx="66" cy="63" r="54" fill="#F8FAFC" />
    <clipPath id="logoClip_${svc.id}">
      <circle cx="66" cy="63" r="53" />
    </clipPath>
    <image href="${logoBase64}" x="13" y="10" width="106" height="106" clip-path="url(#logoClip_${svc.id})" />

    <text x="132" y="59" fill="#0B192C" font-family="'Segoe UI', Roboto, sans-serif" font-size="29" font-weight="900" letter-spacing="0.6">KARYA SAARTHI</text>
    <text x="132" y="88" fill="#D97706" font-family="'Segoe UI', Roboto, sans-serif" font-size="14.5" font-weight="800" letter-spacing="2.2">YOUR TRUSTED WORK COMPANION</text>
  </g>

  <!-- Top-Right Category Pill -->
  <g transform="translate(680, 56)">
    <rect width="288" height="64" rx="32" fill="rgba(11, 25, 44, 0.75)" stroke="#00F0FF" stroke-width="2" filter="url(#heroShadow)" />
    <text x="144" y="40" text-anchor="middle" fill="#00F0FF" font-family="'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="900" letter-spacing="1.5">
      ${escapeXml(meta.categoryTag)}
    </text>
  </g>

  <!-- 3. POP-OUT "⚡ 4-HOUR EXPRESS DELIVERY" HERO BADGE -->
  <g transform="translate(48, 192)" filter="url(#badgePopGlow)">
    <rect width="540" height="78" rx="39" fill="url(#expressGrad)" stroke="#FFE885" stroke-width="3.5" />
    
    <circle cx="44" cy="39" r="25" fill="#FFFFFF" />
    <g transform="translate(32, 23)">
      <polygon points="14,2 4,18 13,18 9,32 24,14 15,14" fill="#FF7A00" stroke="#FF4500" stroke-width="1.2" />
    </g>

    <text x="86" y="49" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="25" font-weight="900" letter-spacing="1.2">
      ${escapeXml(deliveryBadge)}
    </text>
  </g>

  <!-- 4. LEFT-CENTER: BOLD, LARGE TYPOGRAPHY (>55% Hierarchy) -->
  <g transform="translate(48, 318)">
    <!-- Main Service Title Line 1 (Crisp White) -->
    <text x="0" y="55" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="${titleSize}" font-weight="900" letter-spacing="-0.5" filter="url(#heroShadow)">
      ${escapeXml(line1)}
    </text>

    <!-- Main Service Title Line 2 (Golden Yellow Accent) -->
    ${line2 ? `
    <text x="0" y="118" fill="#FFB800" font-family="'Segoe UI', Roboto, sans-serif" font-size="${titleSize}" font-weight="900" letter-spacing="-0.5" filter="url(#heroShadow)">
      ${escapeXml(line2)}
    </text>` : ''}

    <!-- Large Bright Yellow Tag Pill (Service Subtitle Badge) -->
    <g transform="translate(0, ${line2 ? 165 : 100})" filter="url(#heroShadow)">
      <rect width="${Math.min(540, Math.max(340, (meta.tagPill.length * 15) + 60))}" height="68" rx="22" fill="url(#goldGrad)" stroke="#FFFFFF" stroke-width="2.5" />
      <text x="24" y="44" font-size="26">${meta.heroIcon}</text>
      <text x="62" y="44" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="23" font-weight="900" letter-spacing="-0.2">
        ${escapeXml(meta.tagPill)}
      </text>
    </g>

    <!-- Key Benefit Line (Crisp White + Bright Green Check) -->
    <g transform="translate(0, ${line2 ? 270 : 205})">
      <circle cx="18" cy="20" r="15" fill="url(#greenGrad)" filter="url(#heroShadow)" />
      <text x="18" y="27" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">✓</text>
      <text x="44" y="27" fill="#FFFFFF" font-family="'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="800">
        100% Confidential • Verified Experts • Guaranteed
      </text>
    </g>

    <!-- Pricing Callout Badge -->
    <g transform="translate(0, ${line2 ? 335 : 270})">
      <rect width="350" height="60" rx="30" fill="rgba(0, 240, 255, 0.15)" stroke="#00F0FF" stroke-width="2.5" filter="url(#heroShadow)" />
      <circle cx="30" cy="30" r="17" fill="#00F0FF" />
      <text x="30" y="37" text-anchor="middle" fill="#071220" font-family="'Segoe UI', Roboto, sans-serif" font-size="17" font-weight="900">₹</text>
      <text x="60" y="39" fill="#00F0FF" font-family="'Segoe UI', Roboto, sans-serif" font-size="24" font-weight="900">
        ${escapeXml(priceRange)}
      </text>
    </g>
  </g>

  <!-- 5. RIGHT SIDE: DISTINCT 3D VISUAL GRAPHIC -->
  ${right3dGraphic}

  <!-- 6. SLEEK MODERN BRAND WATERMARK AT BOTTOM -->
  <g transform="translate(56, 960)">
    <text x="0" y="24" fill="#FFB800" font-family="'Segoe UI', Roboto, sans-serif" font-size="19" font-weight="900" letter-spacing="1">
      KARYA SAARTHI EXPRESS
    </text>
    <text x="260" y="24" fill="#94A3B8" font-family="'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700">
      •  FAST 1-24H DELIVERY  •  100% CONFIDENTIAL  •  VERIFIED QUALITY
    </text>
  </g>
</svg>
`;
}

async function renderAll() {
  const outDir = path.join(process.cwd(), 'public', 'images', 'saarthi-xpress');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  console.log(`Generating ${DEFAULT_EXPRESS_SERVICES.length} distinct 3D promotional banners...`);
  const startTime = Date.now();
  let done = 0;

  for (const svc of DEFAULT_EXPRESS_SERVICES) {
    const filename = `${svc.slug || `express-svc-${svc.id}`}.jpg`;
    const dest = path.join(outDir, filename);
    const svg = generateDistinctPosterSvg(svc);

    await sharp(Buffer.from(svg))
      .jpeg({ quality: 92 })
      .toFile(dest);

    done++;
    if (done % 20 === 0 || done === DEFAULT_EXPRESS_SERVICES.length) {
      console.log(`[${done}/${DEFAULT_EXPRESS_SERVICES.length}] Generated ${filename}`);
    }
  }

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\nSuccessfully rendered all ${done} distinct thumbnails in ${elapsed}s!`);
}

renderAll().catch(console.error);
