const fs = require('fs');
const readline = require('readline');

async function test() {
  const fileStream = fs.createReadStream('scratch/extracted_pdf_raw.txt');
  const rl = readline.createInterface({ input: fileStream });
  let printNext = 0;
  for await (const line of rl) {
    if (line.includes('Chatbot')) {
      printNext = 25;
      console.log('--- FOUND CHATBOT ---');
    }
    if (printNext > 0) {
      console.log(line);
      printNext--;
    }
  }
}
test();
