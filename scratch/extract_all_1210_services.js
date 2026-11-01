const fs = require('fs');
const path = require('path');

const lines = fs.readFileSync('scratch/decoded_pdf_lines.txt', 'utf8')
  .split('\n')
  .map(l => l.trim())
  .filter(l => l.length > 0);

// Helper to check if line is page noise
function isNoise(l) {
  if (l === 'Karya Saarthi') return true;
  if (l.startsWith('___')) return true;
  if (l.includes('Your Trusted Work Companion')) return true;
  if (l.includes('hr.karyasaarthi')) return true;
  if (l.includes('Email:')) return true;
  if (l.includes('WhatsApp:')) return true;
  if (l.includes('Phone:')) return true;
  if (l.includes('Website:')) return true;
  if (l.includes('www.karyasaarthi.com')) return true;
  if (l.includes('8595275753')) return true;
  if (l.includes('@gmail.com')) return true;
  if (l.includes('COMPLETE SERVICE PRICING')) return true;
  if (l.includes('S.No.')) return true;
  if (l.includes('Project / Service Name')) return true;
  if (l.includes('Price Range (INR)')) return true;
  if (/^SECTION\s+[A-Z0-9]+:/i.test(l)) return true;
  if (/^SECTION\s+[A-Z0-9]+\b/i.test(l)) return true;
  return false;
}

const cleanedLines = lines.filter(l => !isNoise(l));
console.log('Cleaned lines:', cleanedLines.length);

// Now parse services by sequential S.No (1 to 1210)
const services = [];
let targetSNo = 1;

let currentTitleTokens = [];
let currentPriceTokens = [];
let inService = false;

for (let i = 0; i < cleanedLines.length; i++) {
  const line = cleanedLines[i];
  // Check if line exactly matches targetSNo
  if (line === String(targetSNo)) {
    // If we were processing previous service, save it
    if (inService) {
      services.push({
        sNo: targetSNo - 1,
        titleTokens: currentTitleTokens,
        priceTokens: currentPriceTokens
      });
    }
    targetSNo++;
    currentTitleTokens = [];
    currentPriceTokens = [];
    inService = true;
    continue;
  }

  if (inService) {
    // Determine whether this token belongs to title or price
    // Price tokens typically contain ₹, numbers, commas, or hyphen after ₹
    if (line.includes('₹') || /^[0-9,]+$/.test(line) || (currentPriceTokens.length > 0 && line === '-')) {
      currentPriceTokens.push(line);
    } else {
      currentTitleTokens.push(line);
    }
  }
}

// Push last service
if (inService) {
  services.push({
    sNo: targetSNo - 1,
    titleTokens: currentTitleTokens,
    priceTokens: currentPriceTokens
  });
}

console.log('Total services parsed from PDF:', services.length);
console.log('Last S.No parsed:', services.length > 0 ? services[services.length - 1].sNo : 0);

// Helper to format title and price
function formatService(s) {
  // Join title tokens handling hyphens
  let title = '';
  for (let i = 0; i < s.titleTokens.length; i++) {
    const t = s.titleTokens[i];
    if (t === '-') {
      title += '-';
    } else {
      if (title.endsWith('-') || title === '') {
        title += t;
      } else {
        title += ' ' + t;
      }
    }
  }
  title = title.replace(/\s+/g, ' ').trim();

  // Price
  let priceStr = s.priceTokens.join(' ').replace(/\s+/g, ' ').trim();
  return { sNo: s.sNo, title, priceStr };
}

const formatted = services.map(formatService);
fs.writeFileSync('scratch/all_1210_pdf_services.json', JSON.stringify(formatted, null, 2));

// Check sample
console.log('First 5:', formatted.slice(0, 5));
console.log('Last 5:', formatted.slice(-5));
