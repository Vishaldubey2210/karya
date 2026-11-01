const fs = require('fs');

const lines = fs.readFileSync('scratch/all_pdf_text_lines.txt', 'utf8')
  .split('\n')
  .map(l => l.trim())
  .filter(l => l.length > 0);

console.log('Total lines:', lines.length);

// Let's inspect where numbers appear
// S.No. is an integer 1 to 1210.
// Let's trace how S.No appears.
let currentSNo = 0;
let services = [];
let buffer = [];

// Skip headers and footers
const isHeaderFooter = (l) => {
  if (l.includes('Karya Saarthi')) return true;
  if (l.startsWith('___')) return true;
  if (l.includes('Your Trusted Work Companion')) return true;
  if (l.includes('Email:')) return true;
  if (l.includes('karyasaarthi')) return true;
  if (l.includes('WhatsApp:')) return true;
  if (l.includes('Phone:')) return true;
  if (l.includes('Website:')) return true;
  if (l.includes('COMPLETE SERVICE PRICING')) return true;
  if (l.includes('S.No.')) return true;
  if (l.includes('Project / Service Name')) return true;
  if (l.includes('Price Range (INR)')) return true;
  return false;
};

// Let's inspect the first 200 lines to see the exact pattern
for (let i = 0; i < 200; i++) {
  console.log(`${i}: [${lines[i]}]`);
}
