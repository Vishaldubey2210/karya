const fs = require('fs');
const raw = fs.readFileSync('scratch/extracted_pdf_raw.txt', 'utf8');

// TJ pattern: array of strings and offsets like [(K) 10 (arya) ...] TJ or (string) Tj
let textChunks = [];

// Match (string) Tj or ' or "
const tjRegex = /\(([^)]*)\)\s*(?:Tj|'|")/g;
let m;
while ((m = tjRegex.exec(raw)) !== null) {
  textChunks.push(m[1]);
}

// Also match [...] TJ
const tjArrayRegex = /\[([\s\S]*?)\]\s*TJ/g;
let mArr;
let arrayStrings = [];
while ((mArr = tjArrayRegex.exec(raw)) !== null) {
  const inner = mArr[1];
  const strMatches = inner.match(/\(([^)]*)\)/g);
  if (strMatches) {
    const combined = strMatches.map(s => s.slice(1, -1)).join('');
    arrayStrings.push(combined);
  }
}

console.log('Tj count:', textChunks.length);
console.log('TJ array count:', arrayStrings.length);
if (textChunks.length > 0) {
  console.log('Sample Tj:', textChunks.slice(0, 20));
}
if (arrayStrings.length > 0) {
  console.log('Sample TJ arrays:', arrayStrings.slice(0, 20));
}
