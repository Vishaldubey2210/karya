const fs = require('fs');
const readline = require('readline');

async function parse() {
  const fileStream = fs.createReadStream('scratch/extracted_pdf_raw.txt');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const lines = [];
  let currentLine = '';

  for await (const line of rl) {
    if (line.includes('TJ') || line.includes('Tj')) {
      // Find all (text) in this line
      const matches = line.match(/\((?:\\.|[^\\()])*\)/g);
      if (matches) {
        const text = matches
          .map(m => m.slice(1, -1).replace(/\\([\\()])/g, '$1'))
          .join('');
        if (text.trim()) {
          lines.push(text);
        }
      }
    }
  }

  console.log('Total extracted text items:', lines.length);
  fs.writeFileSync('scratch/all_pdf_text_lines.txt', lines.join('\n'));
  console.log('Sample 40 lines:', lines.slice(0, 40));
}

parse().catch(console.error);
