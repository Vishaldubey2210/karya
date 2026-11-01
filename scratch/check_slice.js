const fs = require('fs');

const lines = fs.readFileSync('scratch/all_pdf_text_lines.txt', 'utf8').split('\n');
console.log(lines.slice(20, 60));
