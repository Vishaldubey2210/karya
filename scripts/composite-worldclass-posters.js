const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Paths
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

/**
 * Composite a raw 3D rendered background image with:
 * 1. Safe 16:9 crop and upscale to 1200x675
 * 2. Official Karya Saarthi circular logo inside high-contrast white circular seal on top-right
 * 3. Glassmorphic topic badge on top-left
 * 4. Subtle cinematic vignette and border glow
 */
async function compositePoster({
  inputImagePath,
  outputImagePath,
  badgeText,
  badgeIcon = '✨',
  accentColor = '#10B981',
  secondaryAccent = '#0EA5E9',
  categoryLabel = 'INSIGHTS'
}) {
  const width = 1200;
  const height = 675;

  let bgBuffer;
  if (inputImagePath && fs.existsSync(inputImagePath)) {
    // Resize & fit image to exactly 1200x675
    bgBuffer = await sharp(inputImagePath)
      .resize(width, height, { fit: 'cover', position: 'center' })
      .toBuffer();
  } else {
    console.warn(`Input image not found: ${inputImagePath}. Using fallback canvas.`);
    bgBuffer = await sharp({
      create: {
        width,
        height,
        channels: 4,
        background: { r: 11, g: 37, b: 69, alpha: 1 }
      }
    }).jpeg().toBuffer();
  }

  // Create SVG overlay for high-precision vector branding and badges
  const overlaySvg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Cinematic Vignette & Edge Glow -->
    <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
      <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="90%" stop-color="#051224" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#020813" stop-opacity="0.85"/>
    </radialGradient>

    <!-- Top Glow Ribbon -->
    <linearGradient id="topGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.9"/>
      <stop offset="50%" stop-color="${secondaryAccent}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#10B981" stop-opacity="0.9"/>
    </linearGradient>

    <!-- Circular clip path for official Karya Saarthi logo -->
    <clipPath id="logoClip">
      <circle cx="1080" cy="95" r="54"/>
    </clipPath>
  </defs>

  <!-- 1. Soft Cinematic Dark Vignette Overlay -->
  <rect width="${width}" height="${height}" fill="url(#vignette)"/>

  <!-- 2. Sleek Top Border Accent Bar -->
  <rect x="0" y="0" width="${width}" height="6" fill="url(#topGlow)"/>

  <!-- 3. TOP-LEFT: Premium Glassmorphic Badge -->
  <g transform="translate(48, 44)">
    <!-- Outer glow shadow -->
    <rect x="-2" y="-2" width="374" height="48" rx="24" fill="${accentColor}" fill-opacity="0.15" filter="drop-shadow(0 4px 16px rgba(0,0,0,0.6))"/>
    <!-- Glassmorphic container -->
    <rect width="370" height="44" rx="22" fill="#07192F" fill-opacity="0.92" stroke="${accentColor}" stroke-width="1.8"/>
    <!-- Icon circle -->
    <circle cx="24" cy="22" r="14" fill="#0B2545"/>
    <text x="24" y="27" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14">${escapeXml(badgeIcon)}</text>
    <!-- Badge text -->
    <text x="48" y="27" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#F8FAFC" letter-spacing="0.06em">
      ${escapeXml(badgeText)}
    </text>
  </g>

  <!-- 4. TOP-RIGHT: Official Karya Saarthi Stamp -->
  <g>
    <!-- Outer Golden/Teal Glow Halo -->
    <circle cx="1080" cy="95" r="62" fill="none" stroke="${accentColor}" stroke-width="2.5" opacity="0.85" filter="drop-shadow(0 0 10px ${accentColor})"/>
    <!-- Solid Pure White Backdrop Disc (Ensures 100% logo clarity and no background clash) -->
    <circle cx="1080" cy="95" r="58" fill="#FFFFFF" filter="drop-shadow(0 8px 24px rgba(0,0,0,0.8))"/>
    <!-- Official High-Res Karya Saarthi Logo inside disc -->
    <image href="${logoBase64}" x="1026" y="41" width="108" height="108" clip-path="url(#logoClip)" preserveAspectRatio="xMidYMid slice"/>
  </g>

  <!-- Brand Label underneath Logo -->
  <g transform="translate(1080, 172)">
    <!-- Frosted pill for brand typography -->
    <rect x="-105" y="-14" width="210" height="28" rx="14" fill="#07192F" fill-opacity="0.88" stroke="#334155" stroke-width="1"/>
    <text x="0" y="4" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="800" fill="#FFFFFF" letter-spacing="0.1em">
      KARYA SAARTHI
    </text>
  </g>

  <!-- 5. Subtle Bottom Corner Category Tag -->
  <g transform="translate(48, 615)">
    <rect width="180" height="30" rx="15" fill="#07192F" fill-opacity="0.85" stroke="#334155" stroke-width="1"/>
    <text x="90" y="20" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#94A3B8" letter-spacing="0.08em">
      ${escapeXml(categoryLabel)}
    </text>
  </g>
</svg>
`;

  const finalImage = await sharp(bgBuffer)
    .composite([
      {
        input: Buffer.from(overlaySvg),
        top: 0,
        left: 0
      }
    ])
    .jpeg({ quality: 95, progressive: true })
    .toFile(outputImagePath);

  console.log(`Successfully composited: ${path.basename(outputImagePath)} (${finalImage.width}x${finalImage.height})`);
}

module.exports = { compositePoster };
