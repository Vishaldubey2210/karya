const fs = require('fs');
const path = require('path');

function searchIds(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory() && f.name !== 'node_modules' && f.name !== '.next') {
      searchIds(full);
    } else if (f.isFile() && (f.name.endsWith('.tsx') || f.name.endsWith('.ts'))) {
      const c = fs.readFileSync(full, 'utf8');
      const matches = c.match(/<(?:section|div)[^>]*id=["'][a-zA-Z0-9_-]+["'][^>]*>/g);
      if (matches) {
        matches.forEach(m => {
          if (!m.includes('desktop-sort') && !m.includes('mobile-') && !m.includes('faq-')) {
            console.log(full + ':\n  ' + m.slice(0, 120));
          }
        });
      }
    }
  }
}

searchIds('components');
searchIds('app');
