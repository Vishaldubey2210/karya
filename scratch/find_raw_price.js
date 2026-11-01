const fs = require('fs');

const raw = fs.readFileSync('scratch/extracted_pdf_raw.txt', 'utf8');
let idx = 0;
for (let i = 0; i < 5; i++) {
  idx = raw.indexOf('25,000', idx + 1);
  if (idx !== -1) {
    console.log(`--- Match ${i} at ${idx} ---`);
    console.log(raw.slice(Math.max(0, idx - 150), idx + 250));
  }
}
