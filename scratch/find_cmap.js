const fs = require('fs');

const raw = fs.readFileSync('scratch/extracted_pdf_raw.txt', 'utf8');

// Find all ToUnicode blocks
const cmapRegex = /beginbfrange([\s\S]*?)endbfrange/g;
let m;
let cmapEntries = [];
while ((m = cmapRegex.exec(raw)) !== null) {
  console.log('--- BFRANGE ---');
  console.log(m[1].slice(0, 500));
}

const bfcharRegex = /beginbfchar([\s\S]*?)endbfchar/g;
while ((m = bfcharRegex.exec(raw)) !== null) {
  console.log('--- BFCHAR ---');
  console.log(m[1].slice(0, 500));
}
