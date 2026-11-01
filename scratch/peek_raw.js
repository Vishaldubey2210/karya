const fs = require('fs');
const fd = fs.openSync('scratch/extracted_pdf_raw.txt', 'r');
const buf = Buffer.alloc(4000);
fs.readSync(fd, buf, 0, 4000, 0);
fs.closeSync(fd);
console.log(buf.toString('utf8'));
