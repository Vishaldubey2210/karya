const fs = require('fs');
const readline = require('readline');

async function test() {
  const fileStream = fs.createReadStream('scratch/extracted_pdf_raw.txt');
  const rl = readline.createInterface({ input: fileStream });
  let count = 0;
  let capturing = false;
  for await (const line of rl) {
    let text = '';
    const matches = line.match(/\((?:\\.|[^\\()])*\)/g);
    if (matches) {
      text = matches.map(m => m.slice(1, -1).replace(/\\([\\()])/g, '$1')).join('');
    }
    if (text.includes('Chatbot')) {
      capturing = true;
    }
    if (capturing) {
      if (line.includes('TJ') || line.includes('Tj')) {
        console.log('TJ:', line);
        count++;
        if (count > 15) break;
      }
    }
  }
}
test();
