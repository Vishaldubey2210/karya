const fs = require('fs');
const content = fs.readFileSync('lib/servicesData.ts', 'utf8');
const cats = content.match(/"category":\s*"([^"]+)"/g) || [];
const counts = {};
cats.forEach(c => {
  const k = c.replace(/"category":\s*"|"/g, '');
  counts[k] = (counts[k] || 0) + 1;
});
console.log('Category breakdown in 743 services:', counts);
