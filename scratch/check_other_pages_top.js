const fs = require('fs');

const pages = [
  'app/podcasts/page.tsx',
  'app/events/page.tsx',
  'app/saarthi-xpress/page.tsx',
  'app/privacy/page.tsx',
  'app/terms/page.tsx',
  'app/disclaimer/page.tsx',
  'app/services/[slug]/page.tsx'
];

pages.forEach(p => {
  if (fs.existsSync(p)) {
    const c = fs.readFileSync(p, 'utf8');
    // find opening of JSX return
    const returnIdx = c.indexOf('return (');
    if (returnIdx !== -1) {
      console.log('=== ' + p + ' ===');
      console.log(c.slice(returnIdx, returnIdx + 300));
    }
  }
});
