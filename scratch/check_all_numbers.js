const fs = require('fs');
const zlib = require('zlib');
const buf = fs.readFileSync('C:/Users/Damini Yadav/.gemini/antigravity/brain/f790d9f8-39fe-4e4d-828f-fdf146d69a4f/.user_uploaded/media_1793384714848_b06cdb93.pdf');
let streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
let match;
let streams = [];
while ((match = streamRegex.exec(buf.toString('binary'))) !== null) {
  const rawStream = Buffer.from(match[1], 'binary');
  try { streams.push(zlib.inflateSync(rawStream).toString('utf8')); }
  catch (e) { streams.push(rawStream.toString('utf8')); }
}
function decodeHex(hexStr) {
  let result = '';
  for (let i = 0; i < hexStr.length; i += 4) {
    const chunk = hexStr.slice(i, i + 4).toUpperCase();
    const code = parseInt(chunk, 16);
    if (chunk === '1C8F') result += '₹';
    else if (chunk === '0202') result += ' - ';
    else if (chunk === '01E1') result += ',';
    else if (chunk === '01E4') result += '.';
    else if (chunk === '0200') result += '/';
    else if (chunk === '03AA') result += '+';
    else if (chunk === '0003' || chunk === 'B4F7') result += ' ';
    else if (code >= 882 && code <= 891) result += String.fromCharCode(48 + (code - 882));
    else if (code >= 133 && code <= 140) result += String.fromCharCode(99 + (code - 133));
    else if (code >= 142 && code <= 146) result += String.fromCharCode(108 + (code - 142));
    else if (code >= 148 && code <= 152) result += String.fromCharCode(114 + (code - 148));
    else if (code >= 32 && code <= 126) result += String.fromCharCode(code);
  }
  return result;
}
function decodeStream(str) {
  const lines = str.split('\n');
  const decoded = [];
  for (const line of lines) {
    if (line.includes('TJ') || line.includes('Tj')) {
      const tokens = [];
      const tokenRegex = /\((?:\\.|[^\\()])*\)|<[0-9A-Fa-f]+>/g;
      let m;
      while ((m = tokenRegex.exec(line)) !== null) {
        const t = m[0];
        if (t.startsWith('(')) tokens.push(t.slice(1, -1).replace(/\\([\\()])/g, '$1'));
        else if (t.startsWith('<')) tokens.push(decodeHex(t.slice(1, -1)));
      }
      const s = tokens.join('').trim();
      if (s) decoded.push(s);
    }
  }
  return decoded;
}

// Collect all numbers in the document
const allNumbers = [];
for (let i = 0; i < 57; i++) {
  const dec = decodeStream(streams[i]);
  dec.forEach(line => {
    // Check if line is purely integer
    if (/^\d+$/.test(line)) {
      const num = parseInt(line, 10);
      if (num >= 1 && num <= 1300 && num !== 8595275753) {
        allNumbers.push({ page: i + 1, num });
      }
    }
  });
}

console.log('Total number tokens found:', allNumbers.length);
// Check for missing numbers between 1 and 1210
const numSet = new Set(allNumbers.map(x => x.num));
const missing = [];
for (let i = 1; i <= 1210; i++) {
  if (!numSet.has(i)) {
    missing.push(i);
  }
}
console.log('Missing numbers between 1 and 1210:', missing);
console.log('Count of present numbers in 1..1210:', numSet.size);
