const fs = require('fs');

const raw = fs.readFileSync('scratch/extracted_pdf_raw.txt', 'utf8');

const bfcharRegex = /beginbfchar([\s\S]*?)endbfchar/g;
let m;
const charMap = {};
while ((m = bfcharRegex.exec(raw)) !== null) {
  const lines = m[1].trim().split('\n');
  for (const line of lines) {
    const parts = line.trim().match(/<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>/);
    if (parts) {
      const src = parts[1].toUpperCase();
      const dstHex = parts[2];
      // Convert dstHex (UTF-16BE) to string
      let str = '';
      for (let i = 0; i < dstHex.length; i += 4) {
        const code = parseInt(dstHex.slice(i, i + 4), 16);
        str += String.fromCharCode(code);
      }
      charMap[src] = str;
    }
  }
}

const bfrangeRegex = /beginbfrange([\s\S]*?)endbfrange/g;
const rangeMap = [];
while ((m = bfrangeRegex.exec(raw)) !== null) {
  const lines = m[1].trim().split('\n');
  for (const line of lines) {
    const parts1 = line.trim().match(/<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>/);
    if (parts1) {
      const start = parseInt(parts1[1], 16);
      const end = parseInt(parts1[2], 16);
      const dstStart = parseInt(parts1[3], 16);
      rangeMap.push({ start, end, dstStart });
    }
    const parts2 = line.trim().match(/<([0-9A-Fa-f]+)>\s+<([0-9A-Fa-f]+)>\s+\[(.*?)\]/);
    if (parts2) {
      const start = parseInt(parts2[1], 16);
      const arrayVals = parts2[3].trim().split(/\s+/).map(h => h.replace(/[<>]/g, ''));
      rangeMap.push({ start, arrayVals });
    }
  }
}

console.log('charMap entries:', Object.keys(charMap).length);
console.log('rangeMap entries:', rangeMap.length);
console.log('charMap:', charMap);
console.log('rangeMap:', rangeMap);
