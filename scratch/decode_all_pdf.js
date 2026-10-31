const fs = require('fs');
const readline = require('readline');

// Decode hex chunk
function decodeHex(hexStr) {
  let result = '';
  // Check if hexStr length is multiple of 4
  for (let i = 0; i < hexStr.length; i += 4) {
    const chunk = hexStr.slice(i, i + 4).toUpperCase();
    const code = parseInt(chunk, 16);
    if (chunk === '1C8F') {
      result += '₹';
    } else if (chunk === '0202') {
      result += ' - ';
    } else if (chunk === '01E1') {
      result += ',';
    } else if (chunk === '01E4') {
      result += '.';
    } else if (chunk === '0200') {
      result += '/';
    } else if (chunk === '03AA') {
      result += '+';
    } else if (chunk === '0003' || chunk === 'B4F7') {
      result += ' ';
    } else if (code >= 882 && code <= 891) {
      // 0372 to 037B -> 0 to 9
      result += String.fromCharCode(48 + (code - 882));
    } else if (code >= 133 && code <= 140) {
      result += String.fromCharCode(99 + (code - 133));
    } else if (code >= 142 && code <= 146) {
      result += String.fromCharCode(108 + (code - 142));
    } else if (code >= 148 && code <= 152) {
      result += String.fromCharCode(114 + (code - 148));
    } else if (code >= 32 && code <= 126) {
      result += String.fromCharCode(code);
    } else {
      // unknown
      // console.log('Unknown hex:', chunk);
    }
  }
  return result;
}

function decodeLine(line) {
  // Find all (text) or <hex>
  // PDF TJ array can contain (str), <hex>, and numbers (spacing)
  const tokens = [];
  const tokenRegex = /\((?:\\.|[^\\()])*\)|<[0-9A-Fa-f]+>/g;
  let m;
  while ((m = tokenRegex.exec(line)) !== null) {
    const t = m[0];
    if (t.startsWith('(')) {
      tokens.push(t.slice(1, -1).replace(/\\([\\()])/g, '$1'));
    } else if (t.startsWith('<')) {
      tokens.push(decodeHex(t.slice(1, -1)));
    }
  }
  return tokens.join('');
}

async function run() {
  const fileStream = fs.createReadStream('scratch/extracted_pdf_raw.txt');
  const rl = readline.createInterface({ input: fileStream });
  const decodedLines = [];

  for await (const line of rl) {
    if (line.includes('TJ') || line.includes('Tj')) {
      const decoded = decodeLine(line).trim();
      if (decoded) {
        decodedLines.push(decoded);
      }
    }
  }

  console.log('Decoded lines count:', decodedLines.length);
  fs.writeFileSync('scratch/decoded_pdf_lines.txt', decodedLines.join('\n'));

  // Inspect lines 20 to 50
  console.log(decodedLines.slice(20, 50));
}

run().catch(console.error);
