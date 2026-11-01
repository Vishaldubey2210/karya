const fs = require('fs');
const readline = require('readline');

async function test() {
  const fileStream = fs.createReadStream('scratch/extracted_pdf_raw.txt');
  const rl = readline.createInterface({ input: fileStream });
  let count = 0;
  for await (const line of rl) {
    if (line.includes('Chatbot')) {
      console.log('Chatbot line:', line);
    }
    if (count < 30 && (line.includes('TJ') || line.includes('Tj'))) {
      console.log('TJ line:', line);
      count++;
    }
  }
}
test();
