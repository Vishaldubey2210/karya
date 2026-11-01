const fs = require('fs');

const raw = fs.readFileSync('scratch/extracted_pdf_raw.txt', 'utf8');

// Let's find where 'AI Chatbot Development' occurs in raw and inspect the text around it
const idx = raw.indexOf('AI Chatbot Development');
if (idx !== -1) {
  console.log(raw.slice(idx - 200, idx + 800));
}
