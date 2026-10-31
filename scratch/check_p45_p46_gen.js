const fs = require('fs');
// Let's run inspect on page 44, 45, 46
const { execSync } = require('child_process');

const script = `
const fs = require('fs');
const zlib = require('zlib');
const buf = fs.readFileSync('C:/Users/Damini Yadav/.gemini/antigravity/brain/f790d9f8-39fe-4e4d-828f-fdf146d69a4f/.user_uploaded/media_1793384714848_b06cdb93.pdf');
let streamRegex = /stream\\r?\\n([\\s\\S]*?)\\r?\\nendstream/g;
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
  const lines = str.split('\\n');
  const decoded = [];
  for (const line of lines) {
    if (line.includes('TJ') || line.includes('Tj')) {
      const tokens = [];
      const tokenRegex = /\\((?:\\\\.|[^\\\\()])*\\)|<[0-9A-Fa-f]+>/g;
      let m;
      while ((m = tokenRegex.exec(line)) !== null) {
        const t = m[0];
        if (t.startsWith('(')) tokens.push(t.slice(1, -1).replace(/\\\\([\\\\()])/g, '$1'));
        else if (t.startsWith('<')) tokens.push(decodeHex(t.slice(1, -1)));
      }
      const s = tokens.join('').trim();
      if (s) decoded.push(s);
    }
  }
  return decoded;
}
const p44 = decodeStream(streams[44]);
const p45 = decodeStream(streams[45]);
const p46 = decodeStream(streams[46]);
console.log('--- Page 44 end ---');
console.log(p44.slice(-25));
console.log('--- Page 45 start ---');
console.log(p45.slice(0, 35));
console.log('--- Page 45 end ---');
console.log(p45.slice(-25));
console.log('--- Page 46 start ---');
console.log(p46.slice(0, 35));
`;
fs.writeFileSync('scratch/check_p45_p46.js', script);
