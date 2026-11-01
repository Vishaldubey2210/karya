const fs = require('fs');
const zlib = require('zlib');

const pdfPath = 'C:/Users/Damini Yadav/.gemini/antigravity/brain/f790d9f8-39fe-4e4d-828f-fdf146d69a4f/.user_uploaded/media_1793384714848_b06cdb93.pdf';
const buf = fs.readFileSync(pdfPath);

let streamRegex = /stream\r?\n([\s\S]*?)\r?\nendstream/g;
let match;
let streams = [];
while ((match = streamRegex.exec(buf.toString('binary'))) !== null) {
  const rawStream = Buffer.from(match[1], 'binary');
  try {
    const uncompressed = zlib.inflateSync(rawStream);
    streams.push(uncompressed.toString('utf8'));
  } catch (e) {
    streams.push(rawStream.toString('utf8'));
  }
}

console.log('Total uncompressed streams:', streams.length);

// Let's decode each stream and see which stream contains which page or S.No.
// We have the decodeLine function from before.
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

const pageDecoded = [];
streams.forEach((s, idx) => {
  const dec = decodeStream(s);
  if (dec.length > 5) {
    pageDecoded.push({ streamIndex: idx, lines: dec });
  }
});

console.log('Streams with decoded text:', pageDecoded.length);
pageDecoded.forEach((p, i) => {
  console.log(`Stream ${p.streamIndex} (page-like ${i}): ${p.lines.length} lines, first few:`, p.lines.slice(0, 3));
});
